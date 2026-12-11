/** Renders plain reference text, turning bare URLs into external links. */
export function Linkify({ text }: { text: string }) {
    const parts = text.split(/(https?:\/\/[^\s)]+)/g);
    return (
        <>
            {parts.map((p, i) =>
                /^https?:\/\//.test(p) ? (
                    <a
                        key={i}
                        href={p}
                        target="_blank"
                        rel="noreferrer"
                        className="break-all text-sky-700 hover:underline dark:text-sky-400"
                    >
                        {p.replace(/^https?:\/\//, '')}
                    </a>
                ) : (
                    <span key={i}>{p}</span>
                ),
            )}
        </>
    );
}
