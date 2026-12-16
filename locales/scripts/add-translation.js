import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [page, key, english, arabic] = process.argv.slice(2);

if (!page || !key || english === undefined || arabic === undefined) {
  console.error('Usage: yarn add-t <page> <key> <english> <arabic>');
  process.exit(1);
}

const root = join(dirname(fileURLToPath(import.meta.url)), '../translations');

function insert(source, value) {
  const line = `  ${key}: ${JSON.stringify(value)},`;
  if (source.includes(`\n  ${key}:`)) return source;
  return source.replace(/\n};/, `\n${line}\n};`);
}

const enPath = join(root, 'en', `${page}.ts`);
const arPath = join(root, 'ar', `${page}.ts`);
await writeFile(enPath, insert(await readFile(enPath, 'utf8'), english));
await writeFile(arPath, insert(await readFile(arPath, 'utf8'), arabic));
console.log(`Added ${page}.${key}. Register a new page file in locales/translations/loader.ts by hand.`);
