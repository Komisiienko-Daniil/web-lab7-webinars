import { rm, mkdir, cp, readdir } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('src', 'dist', { recursive: true });

const files = await readdir('dist');
console.log(`Build ready: dist/ (${files.length} files: ${files.sort().join(', ')})`);
