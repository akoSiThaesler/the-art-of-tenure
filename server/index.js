import { readFileSync } from 'node:fs';
import { createApp } from './app.js';
import { openDatabase } from './db.js';

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const port = Number(process.env.PORT ?? 3000);
const dbPath = process.env.DB_PATH ?? 'data/tenure.sqlite';

const db = openDatabase(dbPath);
const app = createApp({ db, version });

const server = app.listen(port, () => {
  console.log(`The Art of Tenure ${version} läuft auf http://localhost:${port} (DB: ${dbPath})`);
});

const shutdown = () => {
  server.close(() => {
    db.close();
    process.exit(0);
  });
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
