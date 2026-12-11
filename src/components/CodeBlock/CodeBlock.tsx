import { useRef, useState, type ComponentPropsWithoutRef } from 'react';
import { IconCheck, IconCopy } from '@/components/Common/Icons';

const LANG_LABEL: Record<string, string> = {
    c: 'C',
    cpp: 'C++',
    bash: 'Bash',
    sh: 'Shell',
    shell: 'Shell',
    console: 'Console',
    makefile: 'Makefile',
    make: 'Makefile',
    dts: 'Device Tree',
    kconfig: 'Kconfig',
    ini: 'INI',
    systemd: 'systemd unit',
    yaml: 'YAML',
    json: 'JSON',
    diff: 'Diff',
    log: 'Log',
    python: 'Python',
    xml: 'XML',
    asm: 'Assembly',
    text: 'Text',
};

type PreProps = ComponentPropsWithoutRef<'pre'> & { 'data-language'?: string; 'data-title'?: string };

export function CodeBlock(props: PreProps) {
    const { 'data-language': lang, 'data-title': title, children, className, ...rest } = props;
    const ref = useRef<HTMLPreElement>(null);
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        const text = ref.current?.innerText ?? '';
        try {
            await navigator.clipboard.writeText(text.replace(/\n$/, ''));
        } catch {
            const ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    const label = title ?? (lang ? (LANG_LABEL[lang] ?? lang) : '');
    return (
        <div className="code-block not-prose group relative my-5 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                <span className="font-mono">{label}</span>
                <button
                    onClick={copy}
                    className="flex items-center gap-1 rounded px-1.5 py-0.5 hover:bg-slate-200 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                    aria-label="Copy code"
                >
                    {copied ? <IconCheck width={13} height={13} /> : <IconCopy width={13} height={13} />}
                    {copied ? 'Copied' : 'Copy'}
                </button>
            </div>
            <pre ref={ref} className={`${className ?? ''} overflow-x-auto p-4 text-[13px] leading-relaxed`} {...rest}>
                {children}
            </pre>
        </div>
    );
}
