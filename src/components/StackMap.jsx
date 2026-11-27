import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { stackGroups, iconSrc } from '#content/stack.js';
import NumberTick from './NumberTick.jsx';

const total = stackGroups.reduce((n, g) => n + g.items.length, 0);

// A logo pill. White pills keep every logo (including the dark ones) readable on
// the cobalt ground. Pills with a note show it on hover, focus or tap.
const TIP_W = 224; // tooltip width in px (w-56)
const ALIGN = { center: 'left-1/2 -translate-x-1/2', left: 'left-0', right: 'right-0' };

const LogoPill = ({ name, note }) => {
    const [show, setShow] = useState(false);
    const [align, setAlign] = useState('center');
    const itemRef = useRef(null);
    const src = iconSrc(name);

    // Keep the tooltip on screen: centred under the pill, unless that would run
    // past the left or right edge of the viewport, then hug that side instead.
    const open = () => {
        if (!note) return;
        const r = itemRef.current?.getBoundingClientRect();
        if (r) {
            const mid = r.left + r.width / 2;
            const margin = TIP_W / 2 + 12;
            setAlign(mid < margin ? 'left' : window.innerWidth - mid < margin ? 'right' : 'center');
        }
        setShow(true);
    };

    // Each pill carries a transform after its entrance animation, which makes it its own
    // stacking layer: without raising the active one, later pills paint over its tooltip.
    return (
        <li ref={itemRef} className={`stack-pill relative ${show ? 'z-40' : ''}`}>
            <button
                type="button"
                onClick={() => (show ? setShow(false) : open())}
                onMouseEnter={open}
                onMouseLeave={() => setShow(false)}
                onFocus={open}
                onBlur={() => setShow(false)}
                className={`flex min-h-10 items-center gap-2 rounded-full bg-white py-1.5 pl-2 pr-4 text-sm font-semibold text-[#0a1022] transition-transform duration-300 hover:-translate-y-0.5 ${note ? 'cursor-help' : 'cursor-default'}`}
            >
                {src ? (
                    <img src={src} alt="" width="22" height="22" loading="lazy" className="stack-logo h-[22px] w-[22px] shrink-0 object-contain" />
                ) : (
                    <span className="h-[22px] w-[22px] shrink-0 rounded-full bg-[#0a3cff]/15" aria-hidden="true" />
                )}
                {name}
            </button>
            {show && note && (
                <span
                    role="tooltip"
                    className={`tooltip-pop pointer-events-none absolute top-full z-30 mt-2 w-56 rounded-xl bg-[#0a1022] p-3 text-sm font-normal leading-snug text-white shadow-lg ${ALIGN[align]}`}
                >
                    <span className="mb-0.5 block font-bold text-[#ffc21a]">{name}</span>
                    {note}
                </span>
            )}
        </li>
    );
};

const StackMap = () => {
    const sectionRef = useRef(null);
    const [counted, setCounted] = useState(false);

    // One entrance when the section first scrolls into view: each group's title
    // slides in, then its pills pop in one after another, and the headline count
    // ticks up. Runs once; snaps to the final state under reduced motion.
    useGSAP(
        () => {
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (reduceMotion) {
                setCounted(true);
                return;
            }

            const groups = gsap.utils.toArray('.stack-group', sectionRef.current);
            const tl = gsap.timeline({
                scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true, onEnter: () => setCounted(true) },
            });
            groups.forEach((group, i) => {
                const title = group.querySelector('.stack-title');
                const pills = group.querySelectorAll('.stack-pill');
                const at = i * 0.12;
                tl.from(title, { opacity: 0, x: -18, duration: 0.45, ease: 'power3.out' }, at);
                tl.from(
                    pills,
                    { opacity: 0, y: 18, scale: 0.8, duration: 0.5, ease: 'back.out(1.8)', stagger: 0.035 },
                    at + 0.08
                );
            });

            // fonts can shift the section after ScrollTrigger measured it
            document.fonts?.ready?.then(() => ScrollTrigger.refresh());
        },
        { scope: sectionRef }
    );

    return (
        <section id="stack" ref={sectionRef} className="band-cobalt py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-5">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 className="display mb-4 text-[clamp(2.75rem,7vw,6.5rem)] text-fg">Stack</h2>
                        <p className="max-w-xl text-lg text-fg-muted">
                            What I build with, grouped by where it sits in a request. Hover a pill for the story.
                        </p>
                    </div>
                    <p className="text-lg font-semibold text-fg">
                        <span className="display mr-2 inline-block min-w-[2ch] text-5xl tabular-nums text-accent">
                            <NumberTick value={counted ? total : null} placeholder="0" duration={1100} />
                        </span>
                        technologies shipped
                    </p>
                </div>

                <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
                    {stackGroups.map((group) => (
                        <div key={group.id} className="stack-group">
                            <h3 className="stack-title mb-3 text-lg font-bold tracking-tight text-fg">
                                {group.title} <span className="ml-1 text-sm font-semibold text-fg-muted">{group.items.length}</span>
                            </h3>
                            <ul className="flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <LogoPill key={item.name} name={item.name} note={item.note} />
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StackMap;
