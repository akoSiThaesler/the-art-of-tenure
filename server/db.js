// SQLite persistence via Node's built-in node:sqlite (no native build step).

import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS players (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    name         TEXT    NOT NULL UNIQUE COLLATE NOCASE,
    created_at   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    last_seen_at TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  );

  CREATE TABLE IF NOT EXISTS levels (
    seed              TEXT    NOT NULL,
    generator_version INTEGER NOT NULL,
    width             INTEGER NOT NULL,
    height            INTEGER NOT NULL,
    data              TEXT    NOT NULL, -- level as JSON
    created_at        TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    PRIMARY KEY (seed, generator_version)
  );
`;

export function openDatabase(path) {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  db.exec(SCHEMA);

  const stmt = {
    playerByName: db.prepare('SELECT id, name, created_at AS createdAt FROM players WHERE name = ?'),
    playerById: db.prepare('SELECT id, name, created_at AS createdAt FROM players WHERE id = ?'),
    insertPlayer: db.prepare('INSERT INTO players (name) VALUES (?)'),
    touchPlayer: db.prepare(
      "UPDATE players SET last_seen_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?",
    ),
    levelBySeed: db.prepare('SELECT data FROM levels WHERE seed = ? AND generator_version = ?'),
    insertLevel: db.prepare(
      'INSERT OR IGNORE INTO levels (seed, generator_version, width, height, data) VALUES (?, ?, ?, ?, ?)',
    ),
    listLevels: db.prepare(
      `SELECT seed, generator_version AS generatorVersion, width, height, created_at AS createdAt
       FROM levels ORDER BY created_at DESC LIMIT ?`,
    ),
  };

  return {
    /** Returns the existing player with this name (case-insensitive) or creates one. */
    findOrCreatePlayer(name) {
      const existing = stmt.playerByName.get(name);
      if (existing) {
        stmt.touchPlayer.run(existing.id);
        return { player: existing, created: false };
      }
      const { lastInsertRowid } = stmt.insertPlayer.run(name);
      return { player: stmt.playerById.get(Number(lastInsertRowid)), created: true };
    },

    getPlayer(id) {
      return stmt.playerById.get(id) ?? null;
    },

    getLevel(seed, generatorVersion) {
      const row = stmt.levelBySeed.get(seed, generatorVersion);
      return row ? JSON.parse(row.data) : null;
    },

    saveLevel(level) {
      stmt.insertLevel.run(
        level.seed,
        level.generatorVersion,
        level.width,
        level.height,
        JSON.stringify(level),
      );
    },

    listLevels(limit = 50) {
      return stmt.listLevels.all(limit);
    },

    close() {
      db.close();
    },
  };
}
