import { Link } from 'react-router-dom';
import { allTopics, modules } from '@/lib/docs';
import { useProgress } from '@/hooks/useProgress';
import { ProgressBar } from '@/components/Common/ProgressBar';
import { IconCheck } from '@/components/Common/Icons';

export function ProgressPage() {
    const { completed, isCompleted, reset } = useProgress();
    const total = allTopics.length;
    const done = allTopics.filter((t) => completed[t.id]).length;
    const nextTopic = allTopics.find((t) => !completed[t.id]);
    const recent = Object.entries(completed)
        .sort((a, b) => b[1].localeCompare(a[1]))
        .slice(0, 8)
        .map(([id, at]) => ({ t: allTopics.find((x) => x.id === id), at }))
        .filter((r) => r.t);
    document.title = 'Learning Progress · Linux & Embedded KB';

    return (
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Learning progress</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
                Progress is stored in this browser (LocalStorage). It survives reloads but is not synced between
                devices.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                    <div className="text-sm text-slate-500">Completed</div>
                    <div className="mt-1 text-3xl font-bold">
                        {done}
                        <span className="text-lg text-slate-400">/{total}</span>
                    </div>
                    <ProgressBar value={done} total={total} className="mt-3" />
                </div>
                <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                    <div className="text-sm text-slate-500">Overall</div>
                    <div className="mt-1 text-3xl font-bold">{total ? Math.round((done / total) * 100) : 0}%</div>
                </div>
                <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                    <div className="text-sm text-slate-500">Up next</div>
                    {nextTopic ? (
                        <Link
                            to={`/docs/${nextTopic.id}`}
                            className="mt-1 block font-medium text-sky-700 hover:underline dark:text-sky-400"
                        >
                            {nextTopic.title}
                        </Link>
                    ) : (
                        <div className="mt-1 font-medium">All topics completed 🎉</div>
                    )}
                </div>
            </div>

            <h2 className="mt-10 text-xl font-semibold">By module</h2>
            <div className="mt-4 space-y-6">
                {modules.map((m) => {
                    const d = m.topics.filter((t) => isCompleted(t.id)).length;
                    return (
                        <section key={m.slug} className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                            <div className="flex items-center justify-between gap-4">
                                <Link
                                    to={`/docs/${m.slug}`}
                                    className="font-semibold hover:text-sky-700 dark:hover:text-sky-400"
                                >
                                    {m.number}. {m.title}
                                </Link>
                                <span className="text-sm text-slate-500">
                                    {d}/{m.topics.length}
                                </span>
                            </div>
                            <ProgressBar value={d} total={m.topics.length} className="mt-2" />
                            <div className="mt-3 flex flex-wrap gap-1.5">
                                {m.topics.map((t) => (
                                    <Link
                                        key={t.id}
                                        to={`/docs/${t.id}`}
                                        title={t.title}
                                        className={`flex items-center gap-1 rounded px-2 py-0.5 text-xs ${isCompleted(t.id) ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400'}`}
                                    >
                                        {isCompleted(t.id) && <IconCheck width={10} height={10} />}
                                        {t.title}
                                    </Link>
                                ))}
                            </div>
                        </section>
                    );
                })}
            </div>

            {recent.length > 0 && (
                <>
                    <h2 className="mt-10 text-xl font-semibold">Recently completed</h2>
                    <ul className="mt-3 space-y-1 text-sm">
                        {recent.map(({ t, at }) => (
                            <li key={t!.id} className="flex justify-between gap-4">
                                <Link to={`/docs/${t!.id}`} className="text-sky-700 hover:underline dark:text-sky-400">
                                    {t!.title}
                                </Link>
                                <span className="text-slate-500">{new Date(at).toLocaleString()}</span>
                            </li>
                        ))}
                    </ul>
                </>
            )}

            <button
                onClick={() => {
                    if (confirm('Reset all progress and bookmarks?')) reset();
                }}
                className="mt-10 rounded-md border border-red-300 px-3 py-1.5 text-sm text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/40"
            >
                Reset progress
            </button>
        </div>
    );
}
