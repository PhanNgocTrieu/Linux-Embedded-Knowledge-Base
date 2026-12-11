import { Link } from 'react-router-dom';
import { allTopics, getModule } from '@/lib/docs';
import { useProgress } from '@/hooks/useProgress';
import { IconBookmark } from '@/components/Common/Icons';

export function BookmarksPage() {
    const { bookmarks, toggleBookmark } = useProgress();
    const items = Object.entries(bookmarks)
        .sort((a, b) => b[1].localeCompare(a[1]))
        .map(([id]) => allTopics.find((t) => t.id === id))
        .filter((t): t is NonNullable<typeof t> => Boolean(t));
    document.title = 'Bookmarks · Linux & Embedded KB';

    return (
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Bookmarks</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
                Topics you bookmarked with the “Bookmark” button at the top of each page.
            </p>
            {items.length === 0 ? (
                <div className="mt-10 rounded-lg border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700">
                    <IconBookmark className="mx-auto mb-2" width={24} height={24} />
                    No bookmarks yet.{' '}
                    <Link to="/docs" className="text-sky-700 hover:underline dark:text-sky-400">
                        Browse the documentation
                    </Link>
                    .
                </div>
            ) : (
                <ul className="mt-6 divide-y divide-slate-200 rounded-lg border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                    {items.map((t) => (
                        <li key={t.id} className="flex items-start gap-4 p-4">
                            <div className="flex-1">
                                <div className="text-xs text-slate-500">{getModule(t.module)?.title}</div>
                                <Link
                                    to={`/docs/${t.id}`}
                                    className="font-medium text-slate-900 hover:text-sky-700 dark:text-slate-100 dark:hover:text-sky-400"
                                >
                                    {t.title}
                                </Link>
                                <p className="text-sm text-slate-600 dark:text-slate-400">{t.description}</p>
                            </div>
                            <button
                                onClick={() => toggleBookmark(t.id)}
                                className="text-sm text-slate-500 hover:text-red-600"
                            >
                                Remove
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
