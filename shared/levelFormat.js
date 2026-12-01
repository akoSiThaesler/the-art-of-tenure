// Serialisation of generated levels to JSON and XML.

export const LEVEL_FORMATS = Object.freeze(['json', 'xml']);

export function levelToJSON(level) {
  return JSON.stringify(level, null, 2);
}

export function levelFromJSON(text) {
  const level = JSON.parse(text);
  if (!level || !Array.isArray(level.tiles) || typeof level.seed !== 'string') {
    throw new TypeError('Not a level document.');
  }
  return level;
}

export function levelToXML(level) {
  const lines = ['<?xml version="1.0" encoding="UTF-8"?>'];
  lines.push(
    `<level ${attrs({
      seed: level.seed,
      generatorVersion: level.generatorVersion,
      width: level.width,
      height: level.height,
    })}>`,
  );

  lines.push('  <legend>');
  for (const [char, type] of Object.entries(level.legend)) {
    lines.push(`    <tile ${attrs({ char, type })}/>`);
  }
  lines.push('  </legend>');

  lines.push('  <tiles>');
  level.tiles.forEach((row, y) => lines.push(`    <row y="${y}">${escapeXml(row)}</row>`));
  lines.push('  </tiles>');

  lines.push('  <rooms>');
  for (const room of level.rooms) lines.push(`    <room ${attrs(room)}/>`);
  lines.push('  </rooms>');

  lines.push('  <entities>');
  for (const entity of level.entities) lines.push(`    <entity ${attrs(entity)}/>`);
  lines.push('  </entities>');

  lines.push('</level>');
  return lines.join('\n') + '\n';
}

export function serializeLevel(level, format) {
  if (format === 'json') return levelToJSON(level);
  if (format === 'xml') return levelToXML(level);
  throw new RangeError(`Unknown level format "${format}". Use one of: ${LEVEL_FORMATS.join(', ')}.`);
}

export function contentTypeFor(format) {
  return format === 'xml' ? 'application/xml; charset=utf-8' : 'application/json; charset=utf-8';
}

function attrs(object) {
  return Object.entries(object)
    .map(([name, value]) => `${name}="${escapeXml(String(value))}"`)
    .join(' ');
}

function escapeXml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}
