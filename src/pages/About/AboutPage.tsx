import { DOC_VERSION, KERNEL_BASELINE, allTopics, modules } from '@/lib/docs';

export function AboutPage() {
    document.title = 'About · Linux & Embedded KB';
    return (
        <div className="prose prose-slate max-w-3xl dark:prose-invert">
            <h1>About this knowledge base</h1>
            <p>
                The Linux &amp; Embedded Systems Knowledge Base is a self-study platform for embedded software
                engineers, Linux developers, kernel and device-driver developers and automotive embedded engineers. It
                currently contains <strong>{allTopics.length} topics</strong> in{' '}
                <strong>{modules.length} modules</strong>.
            </p>
            <h2>How the content is written</h2>
            <ul>
                <li>
                    Every topic is an independent MDX document in <code>docs/&lt;module&gt;/</code>, with metadata
                    (objectives, related topics, references) in its front matter.
                </li>
                <li>
                    Explanations are original. Books listed in references were used as study sources; no text is
                    reproduced from them.
                </li>
                <li>
                    Kernel code targets <strong>{KERNEL_BASELINE}</strong> unless a page states otherwise. API changes
                    between kernel versions are called out in “Kernel version note” boxes.
                </li>
                <li>
                    Statements that could not be confirmed against the kernel source or official documentation are
                    marked with “Needs verification”.
                </li>
            </ul>
            <h2>Primary references</h2>
            <ul>
                <li>
                    Brian Ward — <em>How Linux Works</em>, 3rd ed.
                </li>
                <li>
                    Michael Kerrisk — <em>The Linux Programming Interface</em>
                </li>
                <li>
                    W. Richard Stevens, Stephen Rago — <em>Advanced Programming in the UNIX Environment</em>, 3rd ed.
                </li>
                <li>
                    Robert Love — <em>Linux Kernel Development</em>, 3rd ed.
                </li>
                <li>
                    Wolfgang Mauerer — <em>Professional Linux Kernel Architecture</em>
                </li>
                <li>
                    Jonathan Corbet, Alessandro Rubini, Greg Kroah-Hartman — <em>Linux Device Drivers</em>, 3rd ed.
                </li>
                <li>
                    Sreekrishnan Venkateswaran — <em>Essential Linux Device Drivers</em>
                </li>
                <li>
                    John Madieu — <em>Linux Device Driver Development</em>, 2nd ed.
                </li>
                <li>
                    Frank Vasquez, Chris Simmonds — <em>Mastering Embedded Linux Programming</em>, 3rd ed.
                </li>
                <li>
                    Christopher Hallinan — <em>Embedded Linux Primer</em>, 2nd ed.
                </li>
                <li>The Linux kernel documentation (docs.kernel.org) and source tree (elixir.bootlin.com)</li>
                <li>
                    USB-IF specifications (USB 2.0, USB 3.2, USB Type-C, USB PD, CDC/NCM), Yocto Project and systemd
                    documentation
                </li>
            </ul>
            <p className="text-sm">Documentation version {DOC_VERSION}.</p>
        </div>
    );
}
