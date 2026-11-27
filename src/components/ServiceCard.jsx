import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Github } from 'lucide-react';

const STATUS_STYLE = {
    operational: { dot: 'bg-accent', label: 'Live' },
    private: { dot: 'bg-warn', label: 'Private' },
};

// Projects with no public screenshot get a typographic poster instead of an
// empty "no preview" tile: the name itself is the picture. Grounds rotate so
// neighbours never match.
const POSTER_GROUNDS = ['band-cobalt', 'band-ink', 'band-amber'];

const Poster = ({ name, index }) => (
    <div className={`${POSTER_GROUNDS[index % POSTER_GROUNDS.length]} flex h-full w-full items-end p-6 sm:p-8`}>
        <p aria-hidden="true" className="display w-full break-words text-[clamp(2.75rem,6vw,5.5rem)] text-fg">{name}</p>
    </div>
);

const ServiceCard = ({ service, index, wide = false }) => {
    const statusStyle = STATUS_STYLE[service.status] || STATUS_STYLE.operational;

    return (
        <article
            className={`service-card group flex overflow-hidden rounded-2xl border border-border bg-surface transition-transform duration-300 hover:-translate-y-0.5 ${
                wide ? 'flex-col md:col-span-2 md:flex-row' : 'flex-col'
            }`}
        >
            <div className={`overflow-hidden bg-muted ${wide ? 'aspect-[2/1] sm:aspect-video md:aspect-auto md:w-[58%]' : 'aspect-[2/1] sm:aspect-video'}`}>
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
                    <Poster name={service.name} index={index} />
                )}
            </div>

            <div className={`flex flex-1 flex-col gap-3 p-5 sm:gap-4 sm:p-8 ${wide ? 'md:justify-center' : ''}`}>
                <p className="flex items-center gap-2 text-sm font-semibold text-fg-muted">
                    <span className={`status-dot ${statusStyle.dot}`} />
                    {statusStyle.label}
                </p>

                {/* on phones a poster card already shows the name huge: keep the heading for screen readers only */}
                <h3 className={`font-bold leading-tight tracking-tight text-fg ${wide ? 'text-4xl' : 'text-2xl'} ${service.image ? '' : 'max-sm:sr-only'}`}>{service.name}</h3>
                <p className="flex-1 text-base leading-relaxed text-fg-muted">{service.pitch}</p>

                <ul className="mono flex flex-wrap gap-2 text-xs text-fg-muted">
                    {service.stack.map((s) => (
                        <li key={s} className="rounded-full border border-border px-2.5 py-1">
                            {s}
                        </li>
                    ))}
                </ul>

                <div className="-mx-2 flex flex-wrap items-center gap-1 text-sm">
                    <Link
                        to={`/services/${service.id}`}
                        className="flex min-h-11 items-center rounded-full px-3 font-semibold text-accent underline-offset-4 hover:underline"
                    >
                        Read the case study
                    </Link>
                    {service.live && (
                        <a
                            href={service.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex min-h-11 items-center gap-1 rounded-full px-3 text-fg-muted hover:text-fg"
                        >
                            Live site <ArrowUpRight size={14} />
                        </a>
                    )}
                    {service.source && (
                        <a
                            href={service.source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex min-h-11 items-center gap-1 rounded-full px-3 text-fg-muted hover:text-fg"
                        >
                            <Github size={14} />
                            Source
                        </a>
                    )}
                    {!service.live && !service.source && (
                        <span className="flex min-h-11 items-center gap-1 px-3 text-fg-muted">
                            <FileText size={14} />
                            Write-up only
                        </span>
                    )}
                </div>
            </div>
        </article>
    );
};

export default ServiceCard;
