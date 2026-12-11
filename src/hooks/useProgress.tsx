import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { readStore, writeStore } from '@/lib/storage';

type Stamp = Record<string, string>;

interface ProgressState {
    completed: Stamp;
    bookmarks: Stamp;
    lastVisited: string | null;
    isCompleted: (id: string) => boolean;
    toggleCompleted: (id: string) => void;
    isBookmarked: (id: string) => boolean;
    toggleBookmark: (id: string) => void;
    visit: (id: string) => void;
    reset: () => void;
}

const Ctx = createContext<ProgressState | null>(null);

function toggle(map: Stamp, id: string): Stamp {
    const next = { ...map };
    if (next[id]) delete next[id];
    else next[id] = new Date().toISOString();
    return next;
}

export function ProgressProvider({ children }: { children: ReactNode }) {
    const [completed, setCompleted] = useState<Stamp>(() => readStore('completed', {}));
    const [bookmarks, setBookmarks] = useState<Stamp>(() => readStore('bookmarks', {}));
    const [lastVisited, setLastVisited] = useState<string | null>(() => readStore('lastVisited', null));

    const toggleCompleted = useCallback((id: string) => {
        setCompleted((c) => {
            const n = toggle(c, id);
            writeStore('completed', n);
            return n;
        });
    }, []);

    const toggleBookmark = useCallback((id: string) => {
        setBookmarks((b) => {
            const n = toggle(b, id);
            writeStore('bookmarks', n);
            return n;
        });
    }, []);

    const visit = useCallback((id: string) => {
        setLastVisited(id);
        writeStore('lastVisited', id);
    }, []);

    const reset = useCallback(() => {
        setCompleted({});
        setBookmarks({});
        setLastVisited(null);
        writeStore('completed', {});
        writeStore('bookmarks', {});
        writeStore('lastVisited', null);
    }, []);

    const value = useMemo<ProgressState>(
        () => ({
            completed,
            bookmarks,
            lastVisited,
            isCompleted: (id) => Boolean(completed[id]),
            toggleCompleted,
            isBookmarked: (id) => Boolean(bookmarks[id]),
            toggleBookmark,
            visit,
            reset,
        }),
        [completed, bookmarks, lastVisited, toggleCompleted, toggleBookmark, visit, reset],
    );

    return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgress(): ProgressState {
    const v = useContext(Ctx);
    if (!v) throw new Error('useProgress must be used inside ProgressProvider');
    return v;
}
