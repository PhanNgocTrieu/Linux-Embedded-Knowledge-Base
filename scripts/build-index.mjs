// Generates src/generated/docs-index.json (navigation + metadata) and the
// Pagefind full-text index in public/pagefind from the MDX files in docs/.
import fs from 'node:fs';
import path from 'node:path';
import * as pagefind from 'pagefind';
import { ROOT, loadDocs, toPlainText } from './lib.mjs';

const modules = loadDocs();
const ids = new Set(modules.flatMap((m) => m.topics.map((t) => t.id)));
let problems = 0;

for (const mod of modules) {
    for (const t of mod.topics) {
        if (!t.title) {
            console.error(`✗ ${t.file}: missing title`);
            problems++;
        }
        for (const r of t.related) {
            if (!ids.has(r)) {
                console.error(`✗ ${t.file}: related topic "${r}" does not exist`);
                problems++;
            }
        }
        for (const m of t.body.matchAll(/\]\(\/docs\/([a-z0-9-]+\/[a-z0-9-]+)(#[^)]*)?\)/g)) {
            if (!ids.has(m[1])) {
                console.error(`✗ ${t.file}: broken link /docs/${m[1]}`);
                problems++;
            }
        }
    }
}

const index = modules.map(({ topics, ...mod }) => ({
    ...mod,
    topics: topics.map(({ body, file, ...t }) => t),
}));
const outDir = path.join(ROOT, 'src/generated');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'docs-index.json'), JSON.stringify(index, null, 2));

// ---- Pagefind full-text search index ----
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
const { index: pf } = await pagefind.createIndex({});
for (const mod of modules) {
    for (const t of mod.topics) {
        await pf.addCustomRecord({
            url: `${base}docs/${t.id}`,
            content: `${t.title}. ${t.description}. ${toPlainText(t.body)}`,
            language: 'en',
            meta: { title: t.title, module: mod.title },
            filters: { module: [mod.title] },
        });
    }
}
const pagefindDir = path.join(ROOT, 'public/pagefind');
fs.rmSync(pagefindDir, { recursive: true, force: true });
await pf.writeFiles({ outputPath: pagefindDir });
await pagefind.close();

const total = modules.reduce((n, m) => n + m.topics.length, 0);
console.log(`✓ Indexed ${total} topics in ${modules.length} modules`);
if (problems) {
    console.error(`✗ ${problems} content problem(s) found`);
    if (!process.env.ALLOW_MISSING) process.exit(1);
}
