import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight, ArrowUpRight, Clock, Github } from 'lucide-react';
import { getServiceById, services } from '#content/services.js';
import useLenisStore from '#store/lenis.js';
import Nav from '#components/Nav.jsx';
import Footer from '#components/Footer.jsx';
import NotFound from './NotFound.jsx';

const STATUS = {
    operational: { dot: 'bg-accent', label: 'Live' },
    private: { dot: 'bg-warn', label: 'Private project' },
};

const INCIDENT_ROWS = [
    ['Detected via', 'detectedVia'],
    ['What would have happened', 'whatWouldHappen'],
    ['Root cause', 'rootCause'],
    ['The fix', 'fix'],
    ["Why it can't regress", 'prevention'],
];

// "NestJS — structured, testable API layer" -> a bold name and its reason, so a
// skimmer reads the names down the left edge. Lines with no separator stay plain.
const splitLine = (line) => {
    const i = line.indexOf(' — ');
    return i > 0 && i < 70 ? { name: line.slice(0, i), rest: line.slice(i + 3) } : { name: null, rest: line };
};

const wordCount = (cs) =>
    JSON.stringify([cs.summary, cs.problem, cs.architecture, cs.decisions, cs.stackWhy, cs.outcome, cs.incidentReport]).split(/\s+/).length;

const SectionTitle = ({ children }) => (
    <h2 className="display mb-6 text-[clamp(2.25rem,4.5vw,3.75rem)] text-fg">{children}</h2>
);

const LineList = ({ lines }) => (
    <ul className="grid gap-3">
        {lines.map((line, i) => {
            const { name, rest } = splitLine(line);
            return (
                <li key={i} className="rounded-2xl border border-border bg-surface p-5 leading-relaxed text-fg-muted">
                    {name && <span className="mb-1 block text-lg font-bold leading-tight text-fg">{name}</span>}
                    {rest}
                </li>
            );
        })}
    </ul>
);

// A postmortem for a bug that never shipped (services.js `incidentReport`). It is
// styled as its own amber document so it reads as an artifact, not another section.
const IncidentReport = ({ report }) => (
    <section id="incident" className="band-amber scroll-mt-28 rounded-3xl p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-fg text-bg">
                <AlertTriangle size={18} />
            </span>
            <h2 className="display text-[clamp(1.75rem,3vw,2.5rem)] text-fg">Incident review</h2>
            <span className="ml-auto rounded-full border border-border px-3 py-1 text-sm font-semibold text-fg">{report.severity}</span>
        </div>
        <dl className="divide-y divide-border/40">
            {INCIDENT_ROWS.map(([label, key]) => (
                <div key={key} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                    <dt className="text-sm font-bold text-fg">{label}</dt>
                    <dd className="leading-relaxed text-fg">{report[key]}</dd>
                </div>
            ))}
        </dl>
    </section>
);

const CaseStudy = () => {
    const { id } = useParams();
    const service = getServiceById(id);
    const lenis = useLenisStore((s) => s.lenis);
    const [active, setActive] = useState('problem');

    const cs = service?.caseStudy;
    const toc = cs
        ? [
              { id: 'problem', label: 'The problem' },
              cs.incidentReport && { id: 'incident', label: 'Incident review' },
              { id: 'architecture', label: 'Architecture' },
              { id: 'decisions', label: 'Decisions' },
              { id: 'stack', label: 'Stack and why' },
              { id: 'outcome', label: 'Outcome' },
          ].filter(Boolean)
        : [];
    const tocKey = toc.map((t) => t.id).join(',');

    // Land at the top of each project, not wherever the previous page was scrolled.
    useEffect(() => {
        window.scrollTo(0, 0);
        lenis?.scrollTo(0, { immediate: true });
    }, [id, lenis]);

    // Highlight the section being read in the table of contents.
    useEffect(() => {
        const els = tocKey.split(',').map((tid) => document.getElementById(tid)).filter(Boolean);
        if (!els.length) return undefined;
        const io = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible[0]) setActive(visible[0].target.id);
            },
            { rootMargin: '-20% 0px -65% 0px' }
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [tocKey, id]);

    if (!service) return <NotFound />;

    const status = STATUS[service.status] || STATUS.operational;
    const minutes = Math.max(1, Math.round(wordCount(cs) / 200));
    const next = services[(services.findIndex((s) => s.id === service.id) + 1) % services.length];

    const jump = (e, target) => {
        e.preventDefault();
        if (lenis) lenis.scrollTo(`#${target}`, { offset: -96 });
        else document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <Nav />
            <main>
                {/* Hero */}
                <section className={`band-cobalt ${service.image ? 'pb-28 sm:pb-40' : 'pb-16 sm:pb-24'}`}>
                    <div className="mx-auto max-w-7xl px-5 pt-8">
                        <Link
                            to="/"
                            className="flex min-h-12 w-fit items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-bg transition-colors hover:bg-fg"
                        >
                            <ArrowLeft size={16} />
                            Back to homepage
                        </Link>

                        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-fg">
                            <span className="flex items-center gap-2">
                                <span className={`status-dot ${status.dot}`} />
                                {status.label}
                            </span>
                            <span className="flex items-center gap-1.5 text-fg-muted">
                                <Clock size={14} />
                                {minutes} min read
                            </span>
                        </div>

                        <h1 className="display mt-4 break-words text-[clamp(3rem,9vw,8rem)] text-fg">{service.name}</h1>
                        <p className="mt-6 max-w-3xl text-[clamp(1.2rem,2vw,1.65rem)] leading-snug text-fg">{cs.summary}</p>

                        <ul className="mt-8 flex flex-wrap gap-2">
                            {service.stack.map((s) => (
                                <li key={s} className="rounded-full border border-border px-3.5 py-1.5 text-sm font-semibold text-fg">
                                    {s}
                                </li>
                            ))}
                        </ul>

                        {(service.live || service.source) && (
                            <div className="mt-6 flex flex-wrap gap-3">
                                {service.live && (
                                    <a
                                        href={service.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-bg transition-colors hover:bg-fg"
                                    >
                                        Live site <ArrowUpRight size={16} />
                                    </a>
                                )}
                                {service.source && (
                                    <a
                                        href={service.source}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex min-h-12 items-center gap-2 rounded-full border border-border px-6 text-sm font-semibold text-fg transition-colors hover:border-fg"
                                    >
                                        <Github size={16} /> Source
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </section>

                {/* Screenshot straddling the hero and the page */}
                {service.image && (
                    <div className="mx-auto -mt-20 max-w-5xl px-5 sm:-mt-32">
                        <img
                            src={service.image}
                            alt={`${service.name} screenshot`}
                            width="1280"
                            height="800"
                            className="w-full rounded-2xl border border-border bg-surface object-cover object-top shadow-xl"
                        />
                    </div>
                )}

                {/* Body: sticky contents + the story */}
                <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[14rem_1fr] lg:gap-16">
                    <aside className="hidden lg:block">
                        <nav aria-label="On this page" className="sticky top-28">
                            <p className="mb-3 text-sm font-bold text-fg">On this page</p>
                            <ul className="flex flex-col gap-1 border-l-2 border-border">
                                {toc.map((t) => (
                                    <li key={t.id}>
                                        <a
                                            href={`#${t.id}`}
                                            onClick={(e) => jump(e, t.id)}
                                            aria-current={active === t.id ? 'location' : undefined}
                                            className={`-ml-0.5 block border-l-2 py-1.5 pl-4 text-sm font-semibold transition-colors ${
                                                active === t.id ? 'border-accent text-accent' : 'border-transparent text-fg-muted hover:text-fg'
                                            }`}
                                        >
                                            {t.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </aside>

                    <div className="flex min-w-0 max-w-4xl flex-col gap-16">
                        <section id="problem" className="scroll-mt-28">
                            <SectionTitle>The problem</SectionTitle>
                            <p className="text-[clamp(1.15rem,1.8vw,1.4rem)] leading-relaxed text-fg">{cs.problem}</p>
                        </section>

                        {cs.incidentReport && <IncidentReport report={cs.incidentReport} />}

                        <section id="architecture" className="scroll-mt-28">
                            <SectionTitle>Architecture</SectionTitle>
                            <LineList lines={cs.architecture} />
                        </section>

                        <section id="decisions" className="scroll-mt-28">
                            <SectionTitle>Decisions and tradeoffs</SectionTitle>
                            <div className={`grid gap-4 ${cs.decisions.length > 2 ? 'md:grid-cols-2' : ''}`}>
                                {cs.decisions.map((d) => (
                                    <article key={d.title} className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
                                        <h3 className="mb-2 text-xl font-bold leading-tight tracking-tight text-fg">{d.title}</h3>
                                        <p className="leading-relaxed text-fg-muted">{d.body}</p>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section id="stack" className="scroll-mt-28">
                            <SectionTitle>Stack and why</SectionTitle>
                            <LineList lines={cs.stackWhy} />
                        </section>
                    </div>
                </div>

                {/* Outcome */}
                <section id="outcome" className="band-ink scroll-mt-20 py-20 sm:py-28">
                    <div className="mx-auto max-w-7xl px-5">
                        <h2 className="mb-6 text-sm font-bold text-accent">Outcome</h2>
                        <p
                            className={`display max-w-5xl !leading-[1.05] text-fg ${
                                cs.outcome.length > 160 ? 'text-[clamp(1.6rem,3.2vw,2.75rem)]' : 'text-[clamp(2rem,5vw,4.25rem)]'
                            }`}
                        >
                            {cs.outcome}
                        </p>
                    </div>
                </section>

                {/* Next project, and the way home */}
                <section className="band-cobalt">
                    <div className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
                        <Link to={`/services/${next.id}`} className="group flex flex-col gap-4">
                            <span className="text-sm font-semibold text-fg-muted">Next project</span>
                            <span className="flex items-end justify-between gap-6">
                                <span className="display break-words text-[clamp(2.5rem,7vw,6rem)] text-fg">{next.name}</span>
                                <ArrowRight size={48} className="mb-2 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-2" />
                            </span>
                        </Link>
                        <div className="mt-10 flex flex-wrap gap-3 border-t border-border pt-8">
                            <Link
                                to="/"
                                className="flex min-h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-bg transition-colors hover:bg-fg"
                            >
                                <ArrowLeft size={16} />
                                Back to homepage
                            </Link>
                            <Link
                                to="/#services"
                                className="flex min-h-12 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-fg transition-colors hover:border-fg"
                            >
                                All projects
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
};

export default CaseStudy;
