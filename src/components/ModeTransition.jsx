import React, { useEffect } from 'react';
import { Check } from 'lucide-react';
import useViewModeStore from '#store/viewMode.js';

const RECRUITER_PARTS = ['Summary', 'Impact', 'Projects', 'Skills'];

const DEV_LINES = [
    { text: '$ exit --recruiter-mode', tone: 'text-fg' },
    { text: '› restoring animations, terminal, easter eggs ... ok', tone: 'text-fg-muted' },
    { text: '› welcome back, developer', tone: 'text-accent', caret: true },
];

// Full-screen cover shown while the page switches modes (store/viewMode.js runs
// the timeline). Recruiters get a calm sheet of paper that sorts the page into
// the four things they skim for; developers get a terminal handing the site back.
const ModeTransition = () => {
    const transition = useViewModeStore((s) => s.transition);
    const phase = useViewModeStore((s) => s.phase);
    const finishSwitch = useViewModeStore((s) => s.finishSwitch);

    // Any key skips the rest of the animation.
    useEffect(() => {
        if (!transition) return undefined;
        const onKey = () => finishSwitch();
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [transition, finishSwitch]);

    if (!transition) return null;

    const toRecruiter = transition === 'to-recruiter';

    return (
        <div
            aria-live="polite"
            onClick={finishSwitch}
            className={`fixed inset-0 z-[110] flex cursor-pointer items-center ${toRecruiter ? 'band-paper' : 'band-ink'} ${
                phase === 'reveal'
                    ? toRecruiter
                        ? 'mode-out-up'
                        : 'mode-out-down'
                    : toRecruiter
                      ? 'mode-in-up'
                      : 'mode-in-down'
            }`}
        >
            {toRecruiter ? (
                <div className="mx-auto w-full max-w-4xl px-5">
                    <p className="mode-line text-sm font-semibold text-accent" style={{ animationDelay: '350ms' }}>
                        Recruiter mode
                    </p>
                    <p className="mode-line display mt-2 text-[clamp(3rem,9vw,7rem)] text-fg" style={{ animationDelay: '550ms' }}>
                        The 30-second version
                    </p>
                    <ul className="mt-8 flex flex-wrap gap-3">
                        {RECRUITER_PARTS.map((part, i) => (
                            <li
                                key={part}
                                className="mode-line flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-base font-semibold text-fg"
                                style={{ animationDelay: `${1000 + i * 250}ms` }}
                            >
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-bg">
                                    <Check size={13} strokeWidth={3} />
                                </span>
                                {part}
                            </li>
                        ))}
                    </ul>
                </div>
            ) : (
                <div className="mx-auto w-full max-w-3xl px-5 font-mono text-[clamp(0.95rem,1.6vw,1.25rem)] leading-loose">
                    {DEV_LINES.map((line, i) => (
                        <p key={line.text} className={`mode-type ${line.tone}`} style={{ animationDelay: `${400 + i * 750}ms` }}>
                            {line.text}
                            {line.caret && <span className="type-caret" aria-hidden="true" />}
                        </p>
                    ))}
                </div>
            )}
            <p className="absolute bottom-8 left-0 right-0 text-center text-sm font-semibold text-fg-muted">Click or press any key to skip</p>
        </div>
    );
};

export default ModeTransition;
