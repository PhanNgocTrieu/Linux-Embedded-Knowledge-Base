import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconSearch } from '@/components/Common/Icons';
import { allTopics, getModule } from '@/lib/docs';

interface Result {
    url: string;
    title: string;
    module: string;
    excerpt: string;
}

interface PagefindApi {
    init: () => Promise<void>;
    options?: (o: Record<string, unknown>) => Promise<void>;
    debouncedSearch: (
        q: string,
        opts?: unknown,
        ms?: number,
    ) => Promise<{ results: { data: () => Promise<PagefindData> }[] } | null>;
}
interface PagefindData {
    url: string;
    excerpt: string;
    meta: { title?: string; module?: string };
}

let pagefindPromise: Promise<PagefindApi | null> | null = null;
function loadPagefind(): Promise<PagefindApi | null> {
    if (!pagefindPromise) {
        const url = `${import.meta.env.BASE_URL}pagefind/pagefind.js`;
        pagefindPromise = import(/* @vite-ignore */ url)
            .then(async (pf: PagefindApi) => {
                await pf.options?.({ excerptLength: 24 });
                await pf.init();
                return pf;
            })
            .catch(() => null);
    }
    return pagefindPromise;
}

/** Fallback when the Pagefind index is unavailable: match titles, descriptions and headings. */
function localSearch(q: string): Result[] {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return allTopics
        .map((t) => {
            const hay = `${t.title} ${t.description} ${t.headings.map((h) => h.text).join(' ')}`.toLowerCase();
            const score = terms.reduce(
                (s, term) => s + (t.title.toLowerCase().includes(term) ? 3 : hay.includes(term) ? 1 : -100),
                0,
            );
            return { t, score };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 12)
        .map(({ t }) => ({
            url: `/docs/${t.id}`,
            title: t.title,
            module: getModule(t.module)?.title ?? '',
            excerpt: t.description,
        }));
}

function stripBase(url: string): string {
    const base = import.meta.env.BASE_URL;
    return base !== '/' && url.startsWith(base) ? '/' + url.slice(base.length) : url;
}

export function Search() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Result[]>([]);
    const [active, setActive] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (
                (e.key === 'k' && (e.metaKey || e.ctrlKey)) ||
                (e.key === '/' && !/INPUT|TEXTAREA/.test((e.target as HTMLElement).tagName))
            ) {
                e.preventDefault();
                setOpen(true);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    useEffect(() => {
        if (open) {
            setTimeout(() => inputRef.current?.focus(), 0);
            void loadPagefind();
        }
    }, [open]);

    useEffect(() => {
        let cancelled = false;
        const q = query.trim();
        if (!q) {
            setResults([]);
            return;
        }
        (async () => {
            const pf = await loadPagefind();
            let found: Result[];
            if (pf) {
                const res = await pf.debouncedSearch(q, {}, 150);
                if (res === null || cancelled) return;
                const data = await Promise.all(res.results.slice(0, 12).map((r) => r.data()));
                found = data.map((d) => ({
                    url: stripBase(d.url),
                    title: d.meta.title ?? d.url,
                    module: d.meta.module ?? '',
                    excerpt: d.excerpt,
                }));
            } else {
                found = localSearch(q);
            }
            if (!cancelled) {
                setResults(found);
                setActive(0);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [query]);

    const go = (r: Result) => {
        setOpen(false);
        setQuery('');
        navigate(r.url);
    };

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="flex w-full max-w-xs items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-500 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400"
                aria-label="Search documentation"
            >
                <IconSearch />
                <span className="flex-1 text-left">Search docs…</span>
                <kbd className="hidden rounded border border-slate-300 px-1.5 text-xs sm:inline dark:border-slate-600">
                    ⌘K
                </kbd>
            </button>
            {open && (
                <div
                    className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 p-4 pt-[10vh]"
                    onClick={() => setOpen(false)}
                >
                    <div
                        className="w-full max-w-2xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-label="Search"
                    >
                        <div className="flex items-center gap-2 border-b border-slate-200 px-4 dark:border-slate-700">
                            <IconSearch className="text-slate-400" />
                            <input
                                ref={inputRef}
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Escape') setOpen(false);
                                    if (e.key === 'ArrowDown') {
                                        e.preventDefault();
                                        setActive((a) => Math.min(a + 1, results.length - 1));
                                    }
                                    if (e.key === 'ArrowUp') {
                                        e.preventDefault();
                                        setActive((a) => Math.max(a - 1, 0));
                                    }
                                    if (e.key === 'Enter' && results[active]) go(results[active]);
                                }}
                                placeholder="Search topics, APIs, commands… (e.g. usb_role_switch, epoll, devm_)"
                                className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
                            />
                            <kbd className="rounded border border-slate-300 px-1.5 text-xs text-slate-400 dark:border-slate-600">
                                Esc
                            </kbd>
                        </div>
                        <ul className="max-h-[60vh] overflow-y-auto p-2">
                            {query && results.length === 0 && (
                                <li className="px-3 py-6 text-center text-sm text-slate-500">
                                    No results for “{query}”
                                </li>
                            )}
                            {results.map((r, i) => (
                                <li key={r.url}>
                                    <button
                                        onMouseEnter={() => setActive(i)}
                                        onClick={() => go(r)}
                                        className={`block w-full rounded-md px-3 py-2 text-left ${i === active ? 'bg-sky-50 dark:bg-sky-950/60' : ''}`}
                                    >
                                        <div className="text-xs text-slate-500">{r.module}</div>
                                        <div className="font-medium text-slate-900 dark:text-slate-100">{r.title}</div>
                                        <div
                                            className="search-excerpt mt-0.5 line-clamp-2 text-sm text-slate-600 dark:text-slate-400"
                                            dangerouslySetInnerHTML={{ __html: r.excerpt }}
                                        />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </>
    );
}
