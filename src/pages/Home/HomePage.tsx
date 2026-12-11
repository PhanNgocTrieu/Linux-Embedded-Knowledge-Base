import { Link } from 'react-router-dom';
import { allTopics, getTopic, modules } from '@/lib/docs';
import { useProgress } from '@/hooks/useProgress';
import { ProgressBar } from '@/components/Common/ProgressBar';
import { MermaidDiagram } from '@/components/MermaidDiagram/MermaidDiagram';

const roadmap = `flowchart LR
  A["01 Linux Fundamentals"] --> B["02 System Programming"]
  B --> C["03 Linux Kernel"]
  C --> D["04 Device Drivers"]
  D --> E["05 Embedded Linux"]
  D --> F["06 USB Development"]
  E --> F
  A --> G["07 System Services"]
  G --> F
  C --> H["08 Debugging"]
  D --> H
  F --> H`;

export function HomePage() {
    const { completed, lastVisited } = useProgress();
    const doneCount = allTopics.filter((t) => completed[t.id]).length;
    const resume = lastVisited ? getTopic(lastVisited) : undefined;
    document.title = 'Linux & Embedded Systems Knowledge Base';

    return (
        <div className="space-y-14">
            <section className="pt-4">
                <p className="font-mono text-sm text-sky-700 dark:text-sky-400">$ cat /docs/README</p>
                <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
                    Linux &amp; Embedded Systems Knowledge Base
                </h1>
                <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-400">
                    A structured path from the Linux command line to kernel internals, device drivers, Embedded Linux
                    bring-up and the complete Linux USB stack — with architecture diagrams, annotated kernel code and
                    the commands to test and debug every piece.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                        to={resume ? `/docs/${resume.id}` : `/docs/${allTopics[0]?.id}`}
                        className="rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
                    >
                        {resume ? `Continue: ${resume.title}` : 'Start learning'}
                    </Link>
                    <Link
                        to="/docs"
                        className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-900"
                    >
                        Browse all modules
                    </Link>
                </div>
                <div className="mt-6 flex max-w-md items-center gap-3 text-sm text-slate-500">
                    <ProgressBar value={doneCount} total={allTopics.length} />
                    <span className="whitespace-nowrap">
                        {doneCount}/{allTopics.length} topics completed
                    </span>
                </div>
            </section>

            <section>
                <h2 className="text-xl font-semibold">Learning roadmap</h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Arrows show prerequisites. USB development draws on drivers, Embedded Linux and system services
                    together.
                </p>
                <MermaidDiagram chart={roadmap} />
            </section>

            <section>
                <h2 className="text-xl font-semibold">Modules</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {modules.map((m) => {
                        const done = m.topics.filter((t) => completed[t.id]).length;
                        return (
                            <Link
                                key={m.slug}
                                to={`/docs/${m.slug}`}
                                className="group flex flex-col rounded-lg border border-slate-200 p-4 hover:border-sky-500 dark:border-slate-800"
                            >
                                <span className="font-mono text-xs text-slate-500">{m.number}</span>
                                <span className="mt-1 font-semibold group-hover:text-sky-700 dark:group-hover:text-sky-400">
                                    {m.title}
                                </span>
                                <span className="mt-1 flex-1 text-sm text-slate-600 dark:text-slate-400">
                                    {m.topics.length} topics · {m.level}
                                </span>
                                <ProgressBar value={done} total={m.topics.length} className="mt-3" />
                            </Link>
                        );
                    })}
                </div>
            </section>

            <section className="grid gap-6 md:grid-cols-3">
                {[
                    [
                        'Diagrams first',
                        'Every subsystem is explained with architecture, sequence and data-flow diagrams before diving into code.',
                    ],
                    [
                        'Modern kernel APIs',
                        'Examples target the 6.x LTS kernels. Where an API changed, the page shows both forms and the version boundary.',
                    ],
                    [
                        'Test & debug',
                        'Each topic ends with the commands to build, load, test and debug what you just learned.',
                    ],
                ].map(([t, d]) => (
                    <div key={t} className="rounded-lg bg-slate-50 p-5 dark:bg-slate-900/60">
                        <h3 className="font-semibold">{t}</h3>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{d}</p>
                    </div>
                ))}
            </section>
        </div>
    );
}
