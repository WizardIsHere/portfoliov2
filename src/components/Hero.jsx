import React, { useEffect, useRef, useState } from 'react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Github, Linkedin, MapPin, TerminalSquare } from 'lucide-react';
import { profile } from '#content/profile.js';
import useGithub from '#hooks/useGithub.js';
import useStatusStore from '#store/status.js';
import NumberTick from './NumberTick.jsx';
import TextScramble from './TextScramble.jsx';
import Magnetic from './Magnetic.jsx';
import ResumeDownload from './ResumeDownload.jsx';

dayjs.extend(relativeTime);

const openTerminal = () => window.dispatchEvent(new Event('open-terminal'));

const useUptime = () => {
    const [seconds, setSeconds] = useState(0);
    useEffect(() => {
        const start = performance.now();
        const id = setInterval(() => setSeconds(Math.floor((performance.now() - start) / 1000)), 1000);
        return () => clearInterval(id);
    }, []);
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${String(s).padStart(2, '0')}s`;
};

// The status board along the hero's bottom edge. Only rows that have real data
// are shown: a board full of zeros and dashes reads as broken, not honest.
const StatusBoard = () => {
    const { status, events, profile: githubProfile } = useGithub();
    const uptime = useUptime();

    const lastPush = events.find((e) => e.type === 'PushEvent');
    const thirtyDaysAgo = dayjs().subtract(30, 'day');
    // GitHub's events API no longer includes a commits array on PushEvent
    // payloads, so an accurate commit count isn't derivable from this feed —
    // counting pushes themselves is the honest number available here.
    const pushes30d = events.filter((e) => e.type === 'PushEvent' && dayjs(e.created_at).isAfter(thirtyDaysAgo)).length;

    const items = [
        { label: 'on this page', value: uptime },
        lastPush && { label: 'last push', value: dayjs(lastPush.created_at).fromNow() },
        status === 'ready' && pushes30d > 0 && { label: 'pushes, 30 days', value: <NumberTick value={pushes30d} /> },
        status === 'ready' &&
            githubProfile?.public_repos > 0 && { label: 'public repos', value: <NumberTick value={githubProfile.public_repos} /> },
    ].filter(Boolean);

    return (
        <div className="hero-reveal border-t border-border">
            <dl className="mx-auto flex max-w-7xl flex-wrap gap-x-12 gap-y-3 px-5 py-5">
                {items.map((item) => (
                    <div key={item.label} className="flex items-baseline gap-3">
                        <dt className="text-sm text-fg-muted">{item.label}</dt>
                        <dd className="mono text-lg font-semibold tabular-nums text-fg">{item.value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
};

// Click the status dot 5 times within 2s of each other to trigger the same
// incident/hired easter egg as typing `sudo` — a physical, discoverable
// alternative to the hidden command for anyone who never opens the terminal.
const useSecretClicks = (onTrigger, threshold = 5, windowMs = 2000) => {
    const clicksRef = useRef([]);
    return () => {
        const now = Date.now();
        clicksRef.current = [...clicksRef.current, now].filter((t) => now - t < windowMs);
        if (clicksRef.current.length >= threshold) {
            clicksRef.current = [];
            onTrigger();
        }
    };
};

const PILL = 'mono flex min-h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors';

const Hero = () => {
    const status = useStatusStore((s) => s.status);
    const triggerEasterEgg = useStatusStore((s) => s.triggerEasterEgg);
    const degraded = status === 'degraded';
    const contentRef = useRef(null);
    const handleStatusClick = useSecretClicks(triggerEasterEgg);

    // One orchestrated entrance on load: the name lands first, then the line,
    // then the actions and the board. Snaps to the final state under reduced motion.
    useGSAP(
        () => {
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const items = contentRef.current?.querySelectorAll('.hero-reveal');
            if (!items?.length) return;

            if (reduceMotion) {
                gsap.set(items, { opacity: 1, y: 0 });
                return;
            }

            gsap.set(items, { opacity: 0, y: 28 });
            gsap.to(items, { opacity: 1, y: 0, duration: 0.8, stagger: 0.14, ease: 'power3.out', delay: 0.1 });
        },
        { scope: contentRef }
    );

    return (
        <section id="home" className="band-cobalt relative overflow-hidden">
            <div ref={contentRef} className="flex min-h-dvh flex-col">
                <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pb-10 pt-28">
                    <div className="hero-reveal flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                        <button
                            type="button"
                            onClick={handleStatusClick}
                            aria-label="System status"
                            className="mono flex min-h-11 items-center gap-2.5 text-left text-sm font-semibold text-accent"
                        >
                            <span className="status-dot relative bg-accent">
                                <span className="status-pulse absolute inset-0" aria-hidden="true" />
                            </span>
                            {degraded ? 'Degraded' : `Open to ${profile.openTo}`}
                        </button>
                        <span className="flex items-center gap-1.5 text-sm text-fg-muted">
                            <MapPin size={14} />
                            {profile.location}
                        </span>
                    </div>

                    <div className="flex flex-1 items-center py-10">
                        <h1 className="hero-reveal display w-full text-[clamp(4rem,21vw,20rem)] text-fg">
                            <TextScramble text={profile.name} />
                        </h1>
                    </div>

                    <div className="grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
                        <p className="hero-reveal max-w-3xl text-[clamp(1.4rem,2.5vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.01em] text-fg">
                            {profile.headline}
                        </p>

                        <div className="hero-reveal flex flex-wrap items-center gap-3 md:justify-end">
                            <Magnetic>
                                <ResumeDownload source="hero" />
                            </Magnetic>
                            <Magnetic>
                                <a
                                    href={profile.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${PILL} border border-border text-fg hover:border-fg`}
                                >
                                    <Github size={16} />
                                    GitHub
                                </a>
                            </Magnetic>
                            <Magnetic>
                                <a
                                    href={profile.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${PILL} border border-border text-fg hover:border-fg`}
                                >
                                    <Linkedin size={16} />
                                    LinkedIn
                                </a>
                            </Magnetic>
                            <Magnetic>
                                <button
                                    type="button"
                                    onClick={openTerminal}
                                    className={`${PILL} border border-dashed border-border text-fg-muted hover:border-fg hover:text-fg`}
                                >
                                    <TerminalSquare size={16} />
                                    Terminal
                                    <kbd className="hidden rounded border border-border px-1 text-xs sm:inline">`</kbd>
                                </button>
                            </Magnetic>
                        </div>
                    </div>
                </div>

                <StatusBoard />
            </div>
        </section>
    );
};

export default Hero;
