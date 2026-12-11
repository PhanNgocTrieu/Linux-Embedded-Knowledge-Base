// Post-build step: SPA fallback for static hosting (GitHub Pages serves 404.html).
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib.mjs';

const dist = path.join(ROOT, 'dist');
fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, '404.html'));
if (!fs.existsSync(path.join(dist, 'pagefind/pagefind.js'))) {
    console.error('✗ Pagefind index missing from dist/');
    process.exit(1);
}
console.log('✓ dist/404.html created, Pagefind index present');
