import { Link } from 'react-router-dom';
import type { Topic } from '@/lib/types';
import { DOC_VERSION, KERNEL_BASELINE } from '@/lib/docs';
import { IconArrowLeft, IconArrowRight } from './Icons';

export function Footer({ prev, next, lastUpdated }: { prev?: Topic; next?: Topic; lastUpdated?: string | null }) {
    return (
        <footer className="border-t border-slate-200 dark:border-slate-800">
            {(prev || next) && (
                <div className="flex flex-wrap justify-between gap-2 px-4 pt-4 text-sm sm:px-8">
                    {prev ? (
                        <Link
                            to={`/docs/${prev.id}`}
                            className="flex items-center gap-1 text-slate-500 hover:text-sky-700 dark:hover:text-sky-400"
                        >
                            <IconArrowLeft /> {prev.title}
                        </Link>
                    ) : (
                        <span />
                    )}
                    {next && (
                        <Link
                            to={`/docs/${next.id}`}
                            className="flex items-center gap-1 text-slate-500 hover:text-sky-700 dark:hover:text-sky-400"
                        >
                            {next.title} <IconArrowRight />
                        </Link>
                    )}
                </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:px-8">
                <span>
                    Linux &amp; Embedded Systems Knowledge Base · Docs v{DOC_VERSION} · Kernel baseline:{' '}
                    {KERNEL_BASELINE}
                </span>
                {lastUpdated && <span>Last updated: {lastUpdated}</span>}
            </div>
        </footer>
    );
}
