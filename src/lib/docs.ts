import type { ComponentType } from 'react';
import rawIndex from '@/generated/docs-index.json';
import type { Module, Topic } from './types';

export const modules = rawIndex as Module[];
export const allTopics: Topic[] = modules.flatMap((m) => m.topics);
const byId = new Map(allTopics.map((t) => [t.id, t]));

export const DOC_VERSION = '1.0.0';
export const KERNEL_BASELINE = 'Linux 6.12 LTS';

export function getModule(slug: string | undefined): Module | undefined {
    return modules.find((m) => m.slug === slug);
}

export function getTopic(id: string): Topic | undefined {
    return byId.get(id);
}

export function getNeighbours(id: string): { prev?: Topic; next?: Topic } {
    const i = allTopics.findIndex((t) => t.id === id);
    if (i < 0) return {};
    return { prev: allTopics[i - 1], next: allTopics[i + 1] };
}

export function topicPath(t: Pick<Topic, 'id'>): string {
    return `/docs/${t.id}`;
}

type MdxModule = { default: ComponentType<{ components?: Record<string, unknown> }> };
const loaders = import.meta.glob<MdxModule>('/docs/**/*.mdx');
const loaderById = new Map<string, () => Promise<MdxModule>>();
for (const [file, load] of Object.entries(loaders)) {
    const m = /^\/docs\/([^/]+)\/\d+-(.+)\.mdx$/.exec(file);
    if (m) loaderById.set(`${m[1]}/${m[2]}`, load);
}

export function loadTopicContent(id: string): Promise<MdxModule> | undefined {
    return loaderById.get(id)?.();
}
