import { Link } from 'react-router-dom';
import { modules } from '@/lib/docs';
import { useProgress } from '@/hooks/useProgress';
import { ProgressBar } from '@/components/Common/ProgressBar';
import { Footer } from '@/components/Common/Footer';

export function DocsIndex() {
    const { isCompleted } = useProgress();
    return (
        <>
            <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8">
                <h1 className="text-3xl font-bold tracking-tight">Documentation</h1>
                <p className="mt-2 max-w-3xl text-slate-600 dark:text-slate-400">
                    Eight modules arranged as one learning path. Each module builds on the previous one: user-space
                    fundamentals first, then the kernel, then drivers, then real hardware (Embedded Linux and USB), and
                    finally the services and debugging tools you use every day.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    {modules.map((m) => {
                        const done = m.topics.filter((t) => isCompleted(t.id)).length;
                        return (
                            <Link
                                key={m.slug}
                                to={`/docs/${m.slug}`}
                                className="group rounded-lg border border-slate-200 p-5 hover:border-sky-500 dark:border-slate-800"
                            >
                                <div className="flex items-baseline justify-between">
                                    <span className="font-mono text-sm text-sky-700 dark:text-sky-400">
                                        Module {m.number}
                                    </span>
                                    <span className="text-xs text-slate-500">{m.level}</span>
                                </div>
                                <h2 className="mt-1 text-lg font-semibold group-hover:text-sky-700 dark:group-hover:text-sky-400">
                                    {m.title}
                                </h2>
                                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{m.description}</p>
                                <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
                                    <ProgressBar value={done} total={m.topics.length} />
                                    <span className="whitespace-nowrap">
                                        {done}/{m.topics.length} topics
                                    </span>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
            <Footer />
        </>
    );
}
