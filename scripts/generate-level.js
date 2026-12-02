#!/usr/bin/env node
// Generates a level from a seed and writes it as JSON or XML.
//
//   npm run level -- abc123 xml             (seed, format, [out dir])
//   npm run level -- abc123 both levels     (JSON and XML into ./levels)
//   npm run level                           (random seed, JSON)
//   node scripts/generate-level.js --seed abc123 --format xml --out levels

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { generateLevel } from '../shared/levelGenerator.js';
import { LEVEL_FORMATS, serializeLevel } from '../shared/levelFormat.js';
import { randomSeed } from '../shared/rng.js';

const parsed = parseArgs({
  allowPositionals: true,
  options: {
    seed: { type: 'string' },
    format: { type: 'string' },
    out: { type: 'string' },
    width: { type: 'string' },
    height: { type: 'string' },
    help: { type: 'boolean', short: 'h' },
  },
});

// Positional form `[seed] [format] [out]` works in every shell. Windows
// PowerShell 5.1 drops the "--" in `npm run level -- --seed x`, so npm would
// swallow the flags; positionals pass through unharmed.
const [posSeed, posFormat, posOut] = parsed.positionals;
const values = {
  seed: parsed.values.seed ?? posSeed,
  format: parsed.values.format ?? posFormat ?? 'json',
  out: parsed.values.out ?? posOut ?? 'levels',
  width: parsed.values.width,
  height: parsed.values.height,
  help: parsed.values.help,
};

if (values.help) {
  console.log('Usage: npm run level -- [seed] [json|xml|both] [outDir]');
  console.log('   or: node scripts/generate-level.js [--seed s] [--format json|xml|both] [--out dir] [--width n] [--height n]');
  process.exit(0);
}

const formats = values.format === 'both' ? LEVEL_FORMATS : [values.format];
if (!formats.every((f) => LEVEL_FORMATS.includes(f))) {
  console.error(`Unknown format "${values.format}". Use json, xml or both.`);
  process.exit(1);
}

const options = {};
if (values.width) options.width = Number(values.width);
if (values.height) options.height = Number(values.height);

try {
  const level = generateLevel(values.seed ?? randomSeed(), options);
  mkdirSync(values.out, { recursive: true });
  for (const format of formats) {
    const file = join(values.out, `level-${level.seed}-v${level.generatorVersion}.${format}`);
    writeFileSync(file, serializeLevel(level, format));
    console.log(`Wrote ${file}`);
  }
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
