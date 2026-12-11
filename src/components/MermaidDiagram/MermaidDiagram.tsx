import { useEffect, useId, useState } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { IconExpand, IconX } from '@/components/Common/Icons';

let mermaidPromise: Promise<typeof import('mermaid').default> | null = null;
function loadMermaid() {
    mermaidPromise ??= import('mermaid').then((m) => m.default);
    return mermaidPromise;
}

let renderQueue: Promise<unknown> = Promise.resolve();

export function MermaidDiagram({ chart, title }: { chart: string; title?: string }) {
    const { theme } = useTheme();
    const rawId = useId();
    const id = `mmd-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;
    const [svg, setSvg] = useState('');
    const [error, setError] = useState('');
    const [zoom, setZoom] = useState(false);

    useEffect(() => {
        let cancelled = false;
        // Mermaid's renderer is not re-entrant: serialize renders.
        renderQueue = renderQueue.then(async () => {
            const mermaid = await loadMermaid();
            mermaid.initialize({
                startOnLoad: false,
                theme: theme === 'dark' ? 'dark' : 'neutral',
                securityLevel: 'strict',
                fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                flowchart: { htmlLabels: true, curve: 'basis' },
                sequence: { useMaxWidth: true },
            });
            try {
                const { svg } = await mermaid.render(`${id}-${theme}`, chart.trim());
                if (!cancelled) {
                    setSvg(svg);
                    setError('');
                }
            } catch (e) {
                if (!cancelled) setError(e instanceof Error ? e.message : String(e));
                document.getElementById(`d${id}-${theme}`)?.remove();
            }
        });
        return () => {
            cancelled = true;
        };
    }, [chart, theme, id]);

    return (
        <figure className="not-prose my-6">
            <div className="relative rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
                {svg && (
                    <button
                        onClick={() => setZoom(true)}
                        className="absolute right-2 top-2 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
                        aria-label="Enlarge diagram"
                    >
                        <IconExpand />
                    </button>
                )}
                {error ? (
                    <div className="text-sm text-red-600">
                        <p className="font-medium">Diagram failed to render</p>
                        <pre className="mt-2 whitespace-pre-wrap text-xs">{error}</pre>
                    </div>
                ) : svg ? (
                    <div
                        className="mermaid-svg flex justify-center overflow-x-auto"
                        dangerouslySetInnerHTML={{ __html: svg }}
                    />
                ) : (
                    <div
                        className="h-40 animate-pulse rounded bg-slate-100 dark:bg-slate-800"
                        aria-label="Loading diagram"
                    />
                )}
            </div>
            {title && <figcaption className="mt-2 text-center text-xs text-slate-500">{title}</figcaption>}
            {zoom && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-6"
                    onClick={() => setZoom(false)}
                >
                    <div
                        className="relative max-h-full max-w-[95vw] overflow-auto rounded-lg bg-white p-6 dark:bg-slate-900"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setZoom(false)}
                            className="absolute right-2 top-2 rounded p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                            aria-label="Close"
                        >
                            <IconX />
                        </button>
                        <div className="mermaid-svg mermaid-zoom" dangerouslySetInnerHTML={{ __html: svg }} />
                    </div>
                </div>
            )}
        </figure>
    );
}
