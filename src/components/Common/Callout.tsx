import type { ReactNode } from 'react';

const styles = {
    note: { label: 'Note', cls: 'border-sky-500 bg-sky-50 dark:bg-sky-950/40' },
    tip: { label: 'Tip', cls: 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40' },
    warning: { label: 'Warning', cls: 'border-amber-500 bg-amber-50 dark:bg-amber-950/30' },
    danger: { label: 'Caution', cls: 'border-red-500 bg-red-50 dark:bg-red-950/30' },
    version: { label: 'Kernel version note', cls: 'border-violet-500 bg-violet-50 dark:bg-violet-950/30' },
    verify: { label: 'Needs verification', cls: 'border-orange-500 bg-orange-50 dark:bg-orange-950/30' },
} as const;

export function Callout({
    type = 'note',
    title,
    children,
}: {
    type?: keyof typeof styles;
    title?: string;
    children: ReactNode;
}) {
    const s = styles[type] ?? styles.note;
    return (
        <aside className={`callout my-5 rounded-r-md border-l-4 px-4 py-3 ${s.cls}`}>
            <p className="!mt-0 !mb-1 text-sm font-semibold">{title ?? s.label}</p>
            <div className="text-[0.95em] [&>*:last-child]:mb-0 [&>*:first-child]:mt-0">{children}</div>
        </aside>
    );
}
