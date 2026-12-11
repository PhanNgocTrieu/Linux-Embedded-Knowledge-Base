import { useEffect, useRef, useState, type ComponentType } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { MDXProvider } from '@mdx-js/react';
import { getModule, getNeighbours, getTopic, loadTopicContent } from '@/lib/docs';
import { useProgress } from '@/hooks/useProgress';
import { mdxComponents } from '@/components/mdxComponents';
import { RightNavigation, type TocItem } from '@/components/RightNavigation/RightNavigation';
import { Footer } from '@/components/Common/Footer';
import { IconArrowLeft, IconArrowRight, IconBookmark, IconCheck, IconChevron } from '@/components/Common/Icons';
import { NotFound } from '@/pages/NotFound';
import { Linkify } from '@/components/Common/Linkify';
import type { Topic } from '@/lib/types';

type Content = ComponentType<{ components?: Record<string, unknown> }>;

export function TopicPage() {
    const { module: moduleSlug, topic: topicSlug } = useParams();
    const id = `${moduleSlug}/${topicSlug}`;
    const topic = getTopic(id);
    const mod = getModule(moduleSlug);
    const location = useLocation();
    const { isCompleted, toggleCompleted, isBookmarked, toggleBookmark, visit } = useProgress();
    const [Content, setContent] = useState<{ id: string; C: Content } | null>(null);
    const [toc, setToc] = useState<TocItem[]>([]);
    const articleRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let cancelled = false;
        setToc([]);
        loadTopicContent(id)?.then((m) => {
            if (!cancelled) setContent({ id, C: m.default });
        });
        if (topic) {
            visit(id);
            document.title = `${topic.title} · Linux & Embedded KB`;
        }
        return () => {
            cancelled = true;
        };
    }, [id, topic, visit]);

    useEffect(() => {
        if (!Content || Content.id !== id || !articleRef.current) return;
        const items = Array.from(articleRef.current.querySelectorAll<HTMLHeadingElement>('h2[id], h3[id]')).map(
            (h) => ({
                id: h.id,
                text: h.textContent ?? '',
                depth: h.tagName === 'H2' ? 2 : 3,
            }),
        );
        setToc(items);
        const hash = decodeURIComponent(location.hash.slice(1));
        if (hash) document.getElementById(hash)?.scrollIntoView();
        else window.scrollTo(0, 0);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [Content, id]);

    if (!topic || !mod) return <NotFound />;

    const { prev, next } = getNeighbours(id);
    const done = isCompleted(id);
    const marked = isBookmarked(id);
    const C = Content?.id === id ? Content.C : null;
    const related = topic.related.map(getTopic).filter((t): t is Topic => Boolean(t));

    return (
        <div className="flex">
            <div className="min-w-0 flex-1">
                <article className="mx-auto max-w-3xl px-4 py-8 sm:px-8">
                    <nav
                        aria-label="Breadcrumb"
                        className="mb-4 flex flex-wrap items-center gap-1 text-sm text-slate-500"
                    >
                        <Link to="/docs" className="hover:text-slate-900 dark:hover:text-slate-200">
                            Docs
                        </Link>
                        <IconChevron width={12} height={12} />
                        <Link to={`/docs/${mod.slug}`} className="hover:text-slate-900 dark:hover:text-slate-200">
                            {mod.number}. {mod.title}
                        </Link>
                        <IconChevron width={12} height={12} />
                        <span className="text-slate-700 dark:text-slate-300">{topic.title}</span>
                    </nav>

                    <header className="mb-6">
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                            {topic.title}
                        </h1>
                        {topic.description && (
                            <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">{topic.description}</p>
                        )}
                        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                {topic.difficulty}
                            </span>
                            {topic.kernelVersion && (
                                <span className="rounded-full bg-violet-100 px-2.5 py-1 text-violet-800 dark:bg-violet-950 dark:text-violet-300">
                                    Kernel: {topic.kernelVersion}
                                </span>
                            )}
                            <span className="flex-1" />
                            <button
                                onClick={() => toggleBookmark(id)}
                                className={`flex items-center gap-1 rounded-md border px-2.5 py-1 ${marked ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300' : 'border-slate-300 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900'}`}
                                aria-pressed={marked}
                            >
                                <IconBookmark width={13} height={13} /> {marked ? 'Bookmarked' : 'Bookmark'}
                            </button>
                            <button
                                onClick={() => toggleCompleted(id)}
                                className={`flex items-center gap-1 rounded-md border px-2.5 py-1 ${done ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300' : 'border-slate-300 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900'}`}
                                aria-pressed={done}
                            >
                                <IconCheck width={13} height={13} /> {done ? 'Completed' : 'Mark as completed'}
                            </button>
                        </div>
                    </header>

                    {topic.objectives.length > 0 && (
                        <section className="mb-8 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                            <h2 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">
                                Learning objectives
                            </h2>
                            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-300">
                                {topic.objectives.map((o) => (
                                    <li key={o}>{o}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                    <div
                        ref={articleRef}
                        className="doc-content prose prose-slate max-w-none dark:prose-invert"
                        data-pagefind-body
                    >
                        {C ? (
                            <>
                                <MDXProvider components={mdxComponents}>
                                    <C components={mdxComponents} />
                                </MDXProvider>
                                {related.length > 0 && (
                                    <>
                                        <h2 id="related-topics">Related topics</h2>
                                        <ul>
                                            {related.map((r) => (
                                                <li key={r.id}>
                                                    <Link to={`/docs/${r.id}`}>{r.title}</Link> —{' '}
                                                    <span className="text-slate-500">{r.description}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </>
                                )}
                                {topic.references.length > 0 && (
                                    <>
                                        <h2 id="references">References</h2>
                                        <ol>
                                            {topic.references.map((r) => (
                                                <li key={r}>
                                                    <Linkify text={r} />
                                                </li>
                                            ))}
                                        </ol>
                                    </>
                                )}
                            </>
                        ) : (
                            <div className="space-y-3" aria-label="Loading">
                                {Array.from({ length: 8 }).map((_, i) => (
                                    <div
                                        key={i}
                                        className="h-4 animate-pulse rounded bg-slate-100 dark:bg-slate-800"
                                        style={{ width: `${60 + ((i * 37) % 40)}%` }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="mt-12 flex items-center justify-center">
                        <button
                            onClick={() => toggleCompleted(id)}
                            className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium ${done ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-sky-600 text-white hover:bg-sky-700'}`}
                        >
                            <IconCheck /> {done ? 'Completed — click to undo' : 'Mark this topic as completed'}
                        </button>
                    </div>

                    <nav className="mt-10 grid gap-4 sm:grid-cols-2" aria-label="Previous and next topic">
                        {prev ? (
                            <Link
                                to={`/docs/${prev.id}`}
                                className="group rounded-lg border border-slate-200 p-4 hover:border-sky-500 dark:border-slate-800"
                            >
                                <div className="flex items-center gap-1 text-xs text-slate-500">
                                    <IconArrowLeft width={12} height={12} /> Previous
                                </div>
                                <div className="mt-1 font-medium text-slate-900 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
                                    {prev.title}
                                </div>
                            </Link>
                        ) : (
                            <span />
                        )}
                        {next && (
                            <Link
                                to={`/docs/${next.id}`}
                                className="group rounded-lg border border-slate-200 p-4 text-right hover:border-sky-500 dark:border-slate-800"
                            >
                                <div className="flex items-center justify-end gap-1 text-xs text-slate-500">
                                    Next <IconArrowRight width={12} height={12} />
                                </div>
                                <div className="mt-1 font-medium text-slate-900 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
                                    {next.title}
                                </div>
                            </Link>
                        )}
                    </nav>
                </article>
                <Footer prev={prev} next={next} lastUpdated={topic.lastUpdated} />
            </div>
            <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto px-4 py-8 xl:block">
                <RightNavigation topic={topic} toc={toc} />
            </aside>
        </div>
    );
}
