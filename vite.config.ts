import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@mdx-js/rollup';
import remarkGfm from 'remark-gfm';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import rehypeSlug from 'rehype-slug';
import rehypeShiki from '@shikijs/rehype';
import path from 'node:path';
import remarkMermaid from './plugins/remark-mermaid.mjs';
import { devicetree, kconfig } from './plugins/grammars.mjs';

const languages = [
    'c',
    'cpp',
    'bash',
    'shellscript',
    'console',
    'makefile',
    'ini',
    'systemd',
    'yaml',
    'json',
    'diff',
    'log',
    'python',
    'xml',
    'asm',
    'cmake',
];

export default defineConfig({
    base: process.env.BASE_PATH || '/',
    resolve: {
        alias: { '@': path.resolve(__dirname, 'src') },
    },
    plugins: [
        {
            enforce: 'pre',
            ...mdx({
                providerImportSource: '@mdx-js/react',
                remarkPlugins: [
                    remarkGfm,
                    remarkFrontmatter,
                    [remarkMdxFrontmatter, { name: 'frontmatter' }],
                    remarkMermaid,
                ],
                rehypePlugins: [
                    rehypeSlug,
                    [
                        rehypeShiki,
                        {
                            themes: { light: 'github-light', dark: 'github-dark' },
                            defaultColor: false,
                            langs: [...languages, devicetree, kconfig],
                            fallbackLanguage: 'text',
                            defaultLanguage: 'text',
                            transformers: [
                                {
                                    pre(node: any) {
                                        const meta: string = (this.options.meta as any)?.__raw ?? '';
                                        const title = /title="([^"]+)"/.exec(meta)?.[1];
                                        node.properties['data-language'] = this.options.lang;
                                        if (title) node.properties['data-title'] = title;
                                    },
                                },
                            ],
                        },
                    ],
                ],
            }),
        },
        react({ include: /\.(jsx|js|mdx|md|tsx|ts)$/ }),
        tailwindcss(),
    ],
    build: {
        chunkSizeWarningLimit: 2000,
    },
});
