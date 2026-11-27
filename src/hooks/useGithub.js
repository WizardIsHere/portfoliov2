import { useEffect, useState } from 'react';
import { profile } from '#content/profile.js';
import snapshot from '#content/github-snapshot.json';

// One shared GitHub data source for the whole site (live tile, KPI repo count,
// activity feed). It starts from a build-time snapshot (scripts/github-snapshot.mjs)
// so nothing is ever blank, then swaps in live data when GitHub answers. When the
// browser is rate-limited, the snapshot simply stays on screen.
const useGithub = () => {
    const [state, setState] = useState({
        status: 'ready',
        profile: snapshot.profile,
        repos: snapshot.repos,
        events: snapshot.events,
    });

    useEffect(() => {
        let cancelled = false;

        const load = async () => {
            try {
                const [profileRes, reposRes, eventsRes] = await Promise.all([
                    fetch(`https://api.github.com/users/${profile.githubUser}`),
                    fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=6`),
                    // per_page=100 (GitHub's max) — same single request, but enough
                    // history for the heatmap to cover a real ~90-day window instead
                    // of the default 30-event page.
                    fetch(`https://api.github.com/users/${profile.githubUser}/events/public?per_page=100`),
                ]);
                if (!profileRes.ok || !reposRes.ok || !eventsRes.ok) throw new Error('GitHub API error');

                const [profileData, reposData, eventsData] = await Promise.all([
                    profileRes.json(),
                    reposRes.json(),
                    eventsRes.json(),
                ]);
                if (cancelled) return;

                setState({
                    status: 'ready',
                    profile: profileData,
                    repos: Array.isArray(reposData) ? reposData : [],
                    events: Array.isArray(eventsData) ? eventsData : [],
                });
            } catch {
                // keep showing the snapshot; stale data beats an empty section
                if (!cancelled) setState((prev) => prev);
            }
        };

        load();
        return () => {
            cancelled = true;
        };
    }, []);

    return state;
};

export default useGithub;
