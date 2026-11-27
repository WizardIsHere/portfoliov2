import React from 'react';
import { Link } from 'react-router-dom';
import dayjs from 'dayjs';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile, kpis } from '#content/profile.js';
import { changelog } from '#content/changelog.js';
import { services } from '#content/services.js';
import { stackGroups } from '#content/stack.js';
import useGithub from '#hooks/useGithub.js';
import ResumeDownload from './ResumeDownload.jsx';

// Pull the numbers out of a bullet so a skimmer's eye lands on them first
// (1M+, 50%+, 110ms…). Plain text stays plain; only the figures are emphasised.
const FIGURE = /(\d[\d,.]*(?:[KM]\+?|%\+?|ms|\+)?)/g;
const withFigures = (text) =>
    text.split(FIGURE).map((part, i) =>
        i % 2 === 1 ? (
            <strong key={i} className="font-bold text-accent">
                {part}
            </strong>
        ) : (
            part
        )
    );

const SectionTitle = ({ children }) => (
    <h2 className="display mb-6 text-[clamp(2rem,3.6vw,3rem)] text-fg">{children}</h2>
);

// Recruiter-friendly: no count-up, no hover tooltips. The numbers are just there.
const Numbers = () => {
    const { status, profile: githubProfile } = useGithub();
    return (
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {kpis.map((kpi) => {
                const value = kpi.live
                    ? status === 'ready'
                        ? githubProfile?.public_repos
                        : '—'
                    : kpi.since
                      ? Math.floor(dayjs().diff(dayjs(kpi.since), 'month') / 6) / 2
                      : kpi.to;
                return (
                    <div key={kpi.label} className="rounded-2xl border border-border bg-surface p-5">
                        <dd className="display text-[clamp(2.5rem,4vw,3.5rem)] tabular-nums text-accent">
                            {kpi.prefix}
                            {value ?? '…'}
                            {kpi.suffix}
                        </dd>
                        <dt className="mt-2 text-sm font-semibold leading-snug text-fg">{kpi.label}</dt>
                    </div>
                );
            })}
        </dl>
    );
};

const LINK_BTN =
    'flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-fg transition-colors hover:border-fg';

const Sidebar = () => (
    <aside className="band-cobalt rounded-3xl p-7 sm:p-8 lg:sticky lg:top-24 lg:self-start">
        <p className="text-sm font-semibold text-accent">Open to {profile.openTo}</p>
        <h1 className="display mt-3 text-[clamp(3.5rem,13vw,4rem)] text-fg">{profile.name}</h1>
        <p className="mt-3 text-lg font-medium leading-snug text-fg">{profile.role}</p>
        <p className="mt-4 flex items-center gap-1.5 text-sm text-fg-muted">
            <MapPin size={14} />
            {profile.location}
        </p>

        <div className="mt-7 flex flex-col gap-3">
            <ResumeDownload source="recruiter-summary" label="Résumé (PDF)" />
            <a href={`mailto:${profile.email}`} className={LINK_BTN}>
                <Mail size={16} />
                Email me
            </a>
            <div className="grid grid-cols-2 gap-3">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={LINK_BTN}>
                    <Linkedin size={16} />
                    LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className={LINK_BTN}>
                    <Github size={16} />
                    GitHub
                </a>
            </div>
        </div>

        <p className="mt-6 break-all text-sm text-fg-muted">{profile.email}</p>
    </aside>
);

const ProjectRow = ({ service, index }) => (
    <Link
        to={`/services/${service.id}`}
        className="group grid gap-5 rounded-2xl border border-border bg-surface p-4 transition-transform duration-300 hover:-translate-y-0.5 sm:grid-cols-[13rem_1fr] sm:p-5"
    >
        <div className="aspect-[16/10] overflow-hidden rounded-xl bg-muted">
            {service.image ? (
                <img
                    src={service.image}
                    alt={`${service.name} screenshot`}
                    loading="lazy"
                    width="1280"
                    height="800"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
            ) : (
                <div className={`${index % 2 ? 'band-ink' : 'band-amber'} flex h-full items-end p-4`}>
                    <p aria-hidden="true" className="display break-words text-3xl text-fg">
                        {service.name}
                    </p>
                </div>
            )}
        </div>
        <div className="flex min-w-0 flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-bold leading-tight tracking-tight text-fg">{service.name}</h3>
                <ArrowUpRight size={18} className="mt-1 shrink-0 text-fg-muted transition-colors group-hover:text-accent" />
            </div>
            <p className="leading-relaxed text-fg-muted">{service.pitch}</p>
            <ul className="mt-auto flex flex-wrap gap-2 text-xs font-medium text-fg-muted">
                {service.stack.map((s) => (
                    <li key={s} className="rounded-full border border-border px-2.5 py-1">
                        {s}
                    </li>
                ))}
            </ul>
        </div>
    </Link>
);

// Same real facts as the full site, laid out the way a hiring manager reads a
// résumé: who, what they've done, with what, where. Toggled from Nav (store/viewMode.js).
const RecruiterSummary = () => {
    const current = changelog[0];
    const featured = services.filter((s) => s.featured);

    return (
        <div className="mx-auto grid max-w-7xl gap-8 px-5 pb-20 pt-10 lg:grid-cols-[22rem_1fr] lg:gap-12">
            <Sidebar />

            <div className="flex min-w-0 flex-col gap-14">
                <section aria-label="Summary">
                    <p className="text-[clamp(1.5rem,2.8vw,2.25rem)] font-medium leading-[1.2] tracking-[-0.01em] text-fg">{profile.headline}</p>
                    <div className="mt-8">
                        <Numbers />
                    </div>
                </section>

                <section aria-labelledby="impact">
                    <SectionTitle>
                        <span id="impact">What I've shipped</span>
                    </SectionTitle>
                    <p className="-mt-3 mb-5 text-fg-muted">
                        {current.role}, {current.org} · {current.range}
                    </p>
                    <ul className="grid gap-3 md:grid-cols-2">
                        {current.entries.map((line, i) => (
                            <li key={i} className="flex gap-3 rounded-2xl border border-border bg-surface p-4 text-base leading-relaxed text-fg">
                                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                                <span>{withFigures(line)}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                <section aria-labelledby="work">
                    <SectionTitle>
                        <span id="work">Selected projects</span>
                    </SectionTitle>
                    <div className="flex flex-col gap-4">
                        {featured.map((service, i) => (
                            <ProjectRow key={service.id} service={service} index={i} />
                        ))}
                    </div>
                </section>

                <section aria-labelledby="skills">
                    <SectionTitle>
                        <span id="skills">Skills</span>
                    </SectionTitle>
                    <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                        {stackGroups.map((group) => (
                            <div key={group.id}>
                                <h3 className="mb-2.5 text-base font-bold text-fg">{group.title}</h3>
                                <ul className="flex flex-wrap gap-2">
                                    {group.items.map((item) => (
                                        <li key={item.name} className="rounded-full bg-muted px-3 py-1.5 text-sm font-medium text-fg">
                                            {item.name}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                <section aria-labelledby="history">
                    <SectionTitle>
                        <span id="history">Experience</span>
                    </SectionTitle>
                    <ol className="border-l-2 border-border">
                        {changelog.map((entry) => (
                            <li key={entry.version} className="relative pb-6 pl-6 last:pb-0">
                                <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
                                <p className="text-lg font-bold leading-tight text-fg">{entry.role}</p>
                                <p className="text-fg-muted">{entry.org}</p>
                                <p className="text-sm font-semibold text-accent">{entry.range}</p>
                            </li>
                        ))}
                    </ol>
                </section>
            </div>
        </div>
    );
};

export default RecruiterSummary;
