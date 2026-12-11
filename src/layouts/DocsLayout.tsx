import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '@/components/Header/Header';
import { Sidebar } from '@/components/Sidebar/Sidebar';
import { IconX } from '@/components/Common/Icons';

export function DocsLayout() {
    const [drawer, setDrawer] = useState(false);
    const location = useLocation();
    useEffect(() => setDrawer(false), [location.pathname]);

    return (
        <div className="min-h-screen">
            <Header onMenu={() => setDrawer(true)} />
            <div className="mx-auto flex max-w-[1600px]">
                <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-72 shrink-0 overflow-y-auto border-r border-slate-200 px-3 py-6 lg:block dark:border-slate-800">
                    <Sidebar />
                </aside>
                {drawer && (
                    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-label="Navigation">
                        <div className="absolute inset-0 bg-slate-950/50" onClick={() => setDrawer(false)} />
                        <aside className="absolute inset-y-0 left-0 w-80 max-w-[85vw] overflow-y-auto bg-white px-3 py-4 shadow-xl dark:bg-slate-950">
                            <div className="mb-3 flex items-center justify-between px-2">
                                <span className="font-semibold">Documentation</span>
                                <button
                                    onClick={() => setDrawer(false)}
                                    className="rounded p-1 hover:bg-slate-100 dark:hover:bg-slate-800"
                                    aria-label="Close navigation"
                                >
                                    <IconX />
                                </button>
                            </div>
                            <Sidebar onNavigate={() => setDrawer(false)} />
                        </aside>
                    </div>
                )}
                <div className="min-w-0 flex-1">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}
