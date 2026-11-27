import React, { useRef } from 'react';
import { changelog } from '#content/changelog.js';
import useReveal from '#hooks/useReveal.js';

const Changelog = () => {
    const ref = useRef(null);
    useReveal(ref, { stagger: 0.12 });

    return (
        <section id="changelog" ref={ref} className="border-b border-border/60 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-5">
                <h2 className="display mb-4 text-[clamp(2.75rem,7vw,6.5rem)] text-fg">Experience</h2>
                <p className="mb-8 max-w-xl text-fg-muted">No buzzwords, just diffs — every release shipped, newest first.</p>

                <div className="flex flex-col">
                    {changelog.map((entry, i) => {
                        const isLast = i === changelog.length - 1;
                        return (
                            <div key={entry.version} className="reveal flex gap-4">
                                {/* timeline rail */}
                                <div className="hidden flex-col items-center pt-1.5 sm:flex">
                                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
                                    {!isLast && <span className="w-px flex-1 bg-gradient-to-b from-accent-2/40 to-border" />}
                                </div>

                                <div className={`mono min-w-0 flex-1 rounded-2xl border border-border bg-surface p-5 sm:p-8 ${isLast ? 'mb-0' : 'mb-4'}`}>
                                    <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                                        <span className="rounded-full border border-accent px-3 py-1 text-sm font-semibold text-accent">
                                            v{entry.version}
                                        </span>
                                        <span className="text-sm text-fg-muted">{entry.range}</span>
                                    </div>
                                    <p className={`text-xl font-bold tracking-tight text-fg ${entry.entries.length > 0 ? 'mb-4' : ''}`}>
                                        {entry.role} <span className="font-normal text-fg-muted">— {entry.org}</span>
                                    </p>
                                    {entry.entries.length > 0 && (
                                    <ul className="space-y-2 text-base leading-relaxed text-fg-muted">
                                        {entry.entries.map((line, j) => (
                                            <li key={j} className="flex gap-2">
                                                <span className="text-accent">+</span>
                                                <span>{line}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Changelog;
