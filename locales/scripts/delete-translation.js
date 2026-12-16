import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [page, key] = process.argv.slice(2);

if (!page || !key) {
  console.error('Usage: yarn del-t <page> <key>');
  process.exit(1);
}

const root = join(dirname(fileURLToPath(import.meta.url)), '../translations');
const pattern = new RegExp(`\\n  ${key}: .*?,\\n`);

for (const locale of ['en', 'ar']) {
  const path = join(root, locale, `${page}.ts`);
  const source = await readFile(path, 'utf8');
  await writeFile(path, source.replace(pattern, '\n'));
}

console.log(`Removed ${page}.${key}`);
