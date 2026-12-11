// Content linter: compiles every MDX file and checks structure/metadata.
// Usage: npm run check            (all files)
//        node scripts/check-content.mjs docs/usb-development   (one folder)
import fs from 'node:fs';
import path from 'node:path';
import { compile } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMermaid from '../plugins/remark-mermaid.mjs';
import { ROOT, loadDocs } from './lib.mjs';

const filter = process.argv[2] ? path.resolve(process.argv[2]) : null;
let errors = 0;
let words = 0;
const modules = loadDocs();
for (const mod of modules) {
    for (const t of mod.topics) {
        const file = path.join(ROOT, t.file);
        if (filter && !file.startsWith(filter)) continue;
        const src = fs.readFileSync(file, 'utf8');
        try {
            await compile(src, { remarkPlugins: [remarkGfm, remarkFrontmatter, remarkMermaid] });
        } catch (e) {
            errors++;
            console.error(`✗ ${t.file}:${e.line ?? '?'}:${e.column ?? '?'} ${e.reason ?? e.message}`);
        }
        // GFM tables: every row must have the same number of cells as its header
        {
            let cols = 0;
            let inFence = false;
            t.body.split('\n').forEach((line, i) => {
                if (/^```/.test(line)) inFence = !inFence;
                if (inFence || !line.startsWith('|')) {
                    cols = 0;
                    return;
                }
                const n = line.replace(/\\\|/g, '').split('|').length;
                if (!cols) cols = n;
                else if (n !== cols) {
                    errors++;
                    console.error(`✗ ${t.file}: table row has wrong cell count (unescaped | ?): ${line.slice(0, 80)}`);
                }
            });
        }
        const w = t.body.split(/\s+/).length;
        words += w;
        const mermaid = (t.body.match(/```mermaid/g) || []).length;
        if (!t.objectives.length) console.warn(`! ${t.file}: no objectives`);
        if (!t.references.length) console.warn(`! ${t.file}: no references`);
        if (mermaid === 0) console.warn(`! ${t.file}: no diagram`);
        if (/\b(TODO|TBD|lorem ipsum|coming soon)\b/i.test(t.body)) {
            errors++;
            console.error(`✗ ${t.file}: placeholder text`);
        }
        if (w < 600) console.warn(`! ${t.file}: only ${w} words`);
    }
}
console.log(`Checked. ${words} words total. ${errors} error(s).`);
process.exit(errors ? 1 : 0);
