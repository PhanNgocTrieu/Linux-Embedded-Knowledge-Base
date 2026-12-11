import { Link, useParams } from 'react-router-dom';
import { getModule, modules } from '@/lib/docs';
import { useProgress } from '@/hooks/useProgress';
import { ProgressBar } from '@/components/Common/ProgressBar';
import { Footer } from '@/components/Common/Footer';
import { IconCheck, IconChevron } from '@/components/Common/Icons';
import { NotFound } from '@/pages/NotFound';

export function ModulePage() {
    const { module: slug } = useParams();
    const mod = getModule(slug);
    const { isCompleted } = useProgress();
    if (!mod) return <NotFound />;
    const done = mod.topics.filter((t) => isCompleted(t.id)).length;
    const idx = modules.indexOf(mod);
    const nextMod = modules[idx + 1];
    document.title = `${mod.title} · Linux & Embedded KB`;

    return (
        <>
            <div className="mx-auto max-w-4xl px-4 py-8 sm:px-8">
                <nav className="mb-4 flex items-center gap-1 text-sm text-slate-500" aria-label="Breadcrumb">
                    <Link to="/docs" className="hover:text-slate-900 dark:hover:text-slate-200">
                        Docs
                    </Link>
                    <IconChevron width={12} height={12} />
                    <span className="text-slate-700 dark:text-slate-300">{mod.title}</span>
                </nav>
                <p className="font-mono text-sm text-sky-700 dark:text-sky-400">
                    Module {mod.number} · {mod.level}
                </p>
                <h1 className="mt-1 text-3xl font-bold tracking-tight">{mod.title}</h1>
                <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">{mod.description}</p>
                <div className="mt-5 flex items-center gap-3 text-sm text-slate-500">
                    <ProgressBar value={done} total={mod.topics.length} />
                    <span className="whitespace-nowrap">
                        {done} of {mod.topics.length} completed
                    </span>
                </div>
                <ol className="mt-8 divide-y divide-slate-200 rounded-lg border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                    {mod.topics.map((t, i) => (
                        <li key={t.id}>
                            <Link
                                to={`/docs/${t.id}`}
                                className="flex items-start gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-900/60"
                            >
                                <span
                                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${isCompleted(t.id) ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}
                                >
                                    {isCompleted(t.id) ? <IconCheck width={12} height={12} /> : i + 1}
                                </span>
                                <span className="flex-1">
                                    <span className="font-medium text-slate-900 dark:text-slate-100">{t.title}</span>
                                    <span className="mt-0.5 block text-sm text-slate-600 dark:text-slate-400">
                                        {t.description}
                                    </span>
                                </span>
                                <span className="hidden shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600 sm:inline dark:bg-slate-800 dark:text-slate-400">
                                    {t.difficulty}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ol>
                {nextMod && (
                    <p className="mt-8 text-sm text-slate-600 dark:text-slate-400">
                        Next module:{' '}
                        <Link to={`/docs/${nextMod.slug}`} className="text-sky-700 hover:underline dark:text-sky-400">
                            {nextMod.number}. {nextMod.title}
                        </Link>
                    </p>
                )}
            </div>
            <Footer />
        </>
    );
}
