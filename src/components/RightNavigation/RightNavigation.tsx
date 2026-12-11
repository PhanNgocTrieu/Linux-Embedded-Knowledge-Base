import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Topic } from '@/lib/types';
import { getTopic } from '@/lib/docs';
import { Linkify } from '@/components/Common/Linkify';

export interface TocItem {
    id: string;
    text: string;
    depth: number;
}

export function RightNavigation({ topic, toc }: { topic: Topic; toc: TocItem[] }) {
    const [active, setActive] = useState<string>('');

    useEffect(() => {
        if (!toc.length) return;
        const els = toc.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible[0]) setActive(visible[0].target.id);
            },
            { rootMargin: '-72px 0px -70% 0px' },
        );
        els.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [toc]);

    const related = topic.related.map(getTopic).filter(Boolean) as Topic[];

    return (
        <div className="space-y-8 text-sm">
            {toc.length > 0 && (
                <section>
                    <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">On this page</h2>
                    <ul className="space-y-1 border-l border-slate-200 dark:border-slate-800">
                        {toc.map((t) => (
                            <li key={t.id}>
                                <a
                                    href={`#${t.id}`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        document
                                            .getElementById(t.id)
                                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                        history.replaceState(null, '', `#${t.id}`);
                                    }}
                                    className={`-ml-px block border-l py-0.5 ${t.depth === 3 ? 'pl-6' : 'pl-3'} ${active === t.id ? 'border-sky-600 text-sky-700 dark:border-sky-400 dark:text-sky-400' : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'}`}
                                >
                                    {t.text}
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
            {related.length > 0 && (
                <section>
                    <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Related topics
                    </h2>
                    <ul className="space-y-1">
                        {related.map((r) => (
                            <li key={r.id}>
                                <Link
                                    to={`/docs/${r.id}`}
                                    className="text-slate-600 hover:text-sky-700 dark:text-slate-400 dark:hover:text-sky-400"
                                >
                                    {r.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
            {topic.references.length > 0 && (
                <section>
                    <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">References</h2>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {topic.references.slice(0, 6).map((r) => (
                            <li key={r}>
                                <Linkify text={r} />
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </div>
    );
}
