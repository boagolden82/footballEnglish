// Build: assemble the deploy output (dist/) from the static site and the
// server + service declaration it needs at run time.
import { mkdir, copyFile, rm } from 'node:fs/promises';
import { join } from 'node:path';

const files = ['index.html', 'styles.css', 'app.js', 'data.js', 'service.mjs', 'server.mjs'];

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of files) {
  await copyFile(file, join('dist', file));
}
console.log('built dist/:', files.join(', '));
