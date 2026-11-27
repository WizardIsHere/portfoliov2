import React from 'react';
import dayjs from 'dayjs';
import { kpis } from '#content/profile.js';
import useGithub from '#hooks/useGithub.js';
import NumberTick from './NumberTick.jsx';

// Four numbers, set huge. Each carries its own one-line explanation so there is
// nothing to hover for: the detail is the point, not a tooltip.
const KpiStrip = () => {
    const { status, profile: githubProfile } = useGithub();

    return (
        <section aria-label="Key numbers">
            <div className="mx-auto grid max-w-7xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {kpis.map((kpi) => {
                    const liveErrored = kpi.live && status === 'error';
                    // public_repos is the account's real total; the repos array
                    // elsewhere is capped at per_page=6 and would undercount here.
                    const tickValue = kpi.live
                        ? status === 'ready'
                            ? githubProfile?.public_repos
                            : null
                        : kpi.since
                          ? Math.floor(dayjs().diff(dayjs(kpi.since), 'month') / 6) / 2
                          : kpi.to;

                    return (
                        <div
                            key={kpi.label}
                            className="flex flex-col gap-3 border-b border-border/60 px-5 py-10 sm:py-14 lg:border-b-0 lg:border-r lg:last:border-r-0"
                        >
                            <p className="display text-[clamp(4rem,9vw,8rem)] tabular-nums text-accent">
                                {!liveErrored && kpi.prefix}
                                {liveErrored ? '—' : <NumberTick value={tickValue} />}
                                {!liveErrored && tickValue != null && kpi.suffix}
                            </p>
                            <p className="text-lg font-semibold leading-tight text-fg">
                                {kpi.unit ? `${kpi.unit} · ` : ''}
                                {kpi.label}
                            </p>
                            <p className="max-w-xs text-sm leading-relaxed text-fg-muted">{kpi.detail}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default KpiStrip;
