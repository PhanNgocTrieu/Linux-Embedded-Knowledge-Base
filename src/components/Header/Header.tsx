import { Link, NavLink } from 'react-router-dom';
import { Search } from '@/components/Search/Search';
import { IconMenu, IconMoon, IconSun, IconTerminal } from '@/components/Common/Icons';
import { useTheme } from '@/hooks/useTheme';

const nav = [
    { to: '/docs', label: 'Documentation' },
    { to: '/progress', label: 'Learning Progress' },
    { to: '/bookmarks', label: 'Bookmarks' },
    { to: '/about', label: 'About' },
];

export function Header({ onMenu }: { onMenu?: () => void }) {
    const { theme, toggle } = useTheme();
    return (
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
            <div className="mx-auto flex h-14 max-w-[1600px] items-center gap-4 px-4">
                {onMenu && (
                    <button
                        onClick={onMenu}
                        className="rounded p-1.5 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
                        aria-label="Open navigation"
                    >
                        <IconMenu width={20} height={20} />
                    </button>
                )}
                <Link to="/" className="flex shrink-0 items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 text-sky-400 dark:bg-sky-500 dark:text-slate-950">
                        <IconTerminal />
                    </span>
                    <span className="hidden sm:inline">Linux &amp; Embedded KB</span>
                </Link>
                <nav className="hidden items-center gap-1 md:flex">
                    {nav.map((n) => (
                        <NavLink
                            key={n.to}
                            to={n.to}
                            className={({ isActive }) =>
                                `rounded-md px-2.5 py-1.5 text-sm ${isActive ? 'font-medium text-sky-700 dark:text-sky-400' : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'}`
                            }
                        >
                            {n.label}
                        </NavLink>
                    ))}
                </nav>
                <div className="ml-auto flex flex-1 items-center justify-end gap-2">
                    <Search />
                    <button
                        onClick={toggle}
                        className="rounded-md p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                    >
                        {theme === 'dark' ? <IconSun /> : <IconMoon />}
                    </button>
                </div>
            </div>
            <nav className="flex gap-1 overflow-x-auto border-t border-slate-100 px-3 py-1 md:hidden dark:border-slate-900">
                {nav.map((n) => (
                    <NavLink
                        key={n.to}
                        to={n.to}
                        className={({ isActive }) =>
                            `whitespace-nowrap rounded px-2 py-1 text-xs ${isActive ? 'text-sky-700 dark:text-sky-400' : 'text-slate-600 dark:text-slate-400'}`
                        }
                    >
                        {n.label}
                    </NavLink>
                ))}
            </nav>
        </header>
    );
}
