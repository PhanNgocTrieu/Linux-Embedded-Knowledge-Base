import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
export const DOCS = path.join(ROOT, 'docs');

/** Read all modules and their topics from the docs/ folder. */
export function loadDocs() {
    const modules = JSON.parse(fs.readFileSync(path.join(DOCS, 'modules.json'), 'utf8'));
    for (const mod of modules) {
        const dir = path.join(DOCS, mod.slug);
        const files = fs.existsSync(dir)
            ? fs
                  .readdirSync(dir)
                  .filter((f) => f.endsWith('.mdx'))
                  .sort()
            : [];
        mod.topics = files.map((file) => {
            const raw = fs.readFileSync(path.join(dir, file), 'utf8');
            const { data, content } = matter(raw);
            const slug = file.replace(/^\d+-/, '').replace(/\.mdx$/, '');
            return {
                id: `${mod.slug}/${slug}`,
                slug,
                module: mod.slug,
                file: `/docs/${mod.slug}/${file}`,
                title: data.title,
                description: data.description ?? '',
                difficulty: data.difficulty ?? 'Intermediate',
                kernelVersion: data.kernelVersion ?? null,
                lastUpdated: data.lastUpdated
                    ? String(
                          data.lastUpdated instanceof Date
                              ? data.lastUpdated.toISOString().slice(0, 10)
                              : data.lastUpdated,
                      )
                    : null,
                objectives: data.objectives ?? [],
                related: data.related ?? [],
                references: data.references ?? [],
                headings: extractHeadings(content),
                body: content,
            };
        });
    }
    return modules;
}

function extractHeadings(content) {
    const out = [];
    let inFence = false;
    for (const line of content.split('\n')) {
        if (/^```/.test(line)) inFence = !inFence;
        if (inFence) continue;
        const m = /^(##|###) (.+)$/.exec(line);
        if (m) out.push({ depth: m[1].length, text: m[2].replace(/`/g, '').trim() });
    }
    return out;
}

/** Convert MDX body into plain searchable text. */
export function toPlainText(body) {
    return body
        .replace(/```mermaid[\s\S]*?```/g, ' ')
        .replace(/```[^\n]*\n([\s\S]*?)```/g, ' $1 ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/[#>*_`|]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}
