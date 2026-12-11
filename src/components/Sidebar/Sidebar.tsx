import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { modules } from '@/lib/docs';
import { useProgress } from '@/hooks/useProgress';
import { readStore, writeStore } from '@/lib/storage';
import { IconBookmark, IconCheck, IconChevron } from '@/components/Common/Icons';
import { ProgressBar } from '@/components/Common/ProgressBar';

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
    const location = useLocation();
    const currentModule = location.pathname.split('/')[2];
    const { isCompleted, isBookmarked } = useProgress();
    const [expanded, setExpanded] = useState<Record<string, boolean>>(() => readStore('expanded', {}));

    useEffect(() => {
        if (currentModule && !expanded[currentModule]) {
            setExpanded((e) => ({ ...e, [currentModule]: true }));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentModule]);

    useEffect(() => writeStore('expanded', expanded), [expanded]);

    useEffect(() => {
        document.querySelector('[data-sidebar-active="true"]')?.scrollIntoView({ block: 'nearest' });
    }, [location.pathname]);

    return (
        <nav aria-label="Documentation" className="space-y-1 pb-8 text-sm">
            {modules.map((m) => {
                const open = Boolean(expanded[m.slug]);
                const done = m.topics.filter((t) => isCompleted(t.id)).length;
                return (
                    <div key={m.slug}>
                        <button
                            onClick={() => setExpanded((e) => ({ ...e, [m.slug]: !open }))}
                            className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left font-medium hover:bg-slate-100 dark:hover:bg-slate-800/60 ${currentModule === m.slug ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}
                            aria-expanded={open}
                        >
                            <IconChevron
                                className={`shrink-0 text-slate-400 transition-transform ${open ? 'rotate-90' : ''}`}
                            />
                            <span className="font-mono text-xs text-slate-400">{m.number}</span>
                            <span className="flex-1">{m.title}</span>
                            <span className="text-xs font-normal text-slate-400">
                                {done}/{m.topics.length}
                            </span>
                        </button>
                        {open && (
                            <div className="mb-2 ml-4 border-l border-slate-200 pl-2 dark:border-slate-800">
                                <ProgressBar
                                    value={done}
                                    total={m.topics.length}
                                    className="mx-2 mb-1 mt-1 !w-[calc(100%-1rem)]"
                                />
                                <NavLink
                                    to={`/docs/${m.slug}`}
                                    end
                                    onClick={onNavigate}
                                    className={({ isActive }) =>
                                        `block rounded px-2 py-1 text-xs uppercase tracking-wide ${isActive ? 'text-sky-700 dark:text-sky-400' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`
                                    }
                                >
                                    Module overview
                                </NavLink>
                                <ul>
                                    {m.topics.map((t) => (
                                        <li key={t.id}>
                                            <NavLink
                                                to={`/docs/${t.id}`}
                                                onClick={onNavigate}
                                                className={({ isActive }) =>
                                                    `flex items-center gap-2 rounded px-2 py-1 ${isActive ? 'bg-sky-50 font-medium text-sky-800 dark:bg-sky-950/50 dark:text-sky-300' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100'}`
                                                }
                                                data-sidebar-active={
                                                    location.pathname === `/docs/${t.id}` ? 'true' : undefined
                                                }
                                            >
                                                <span className="flex-1">{t.title}</span>
                                                {isBookmarked(t.id) && (
                                                    <IconBookmark
                                                        className="shrink-0 text-amber-500"
                                                        width={12}
                                                        height={12}
                                                        aria-label="Bookmarked"
                                                    />
                                                )}
                                                {isCompleted(t.id) && (
                                                    <IconCheck
                                                        className="shrink-0 text-emerald-600 dark:text-emerald-400"
                                                        width={14}
                                                        height={14}
                                                        aria-label="Completed"
                                                    />
                                                )}
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                );
            })}
        </nav>
    );
}
