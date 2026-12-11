export function ProgressBar({ value, total, className = '' }: { value: number; total: number; className?: string }) {
    const pct = total ? Math.round((value / total) * 100) : 0;
    return (
        <div
            className={`h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 ${className}`}
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
        >
            <div
                className="h-full rounded-full bg-sky-600 transition-[width] dark:bg-sky-400"
                style={{ width: `${pct}%` }}
            />
        </div>
    );
}
