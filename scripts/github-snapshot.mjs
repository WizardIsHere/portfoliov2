// Runs before every build (npm "prebuild"). Saves a trimmed copy of the public
// GitHub data the Activity section shows, so the page still has real content
// when the browser can't reach GitHub's rate-limited, unauthenticated API.
// A failed fetch keeps the previous snapshot: this script never breaks a build.
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const USER = 'WizardIsHere';
const out = resolve(dirname(fileURLToPath(import.meta.url)), '../src/content/github-snapshot.json');
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-snapshot' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const get = async (path) => {
    const res = await fetch(`https://api.github.com${path}`, { headers });
    if (!res.ok) throw new Error(`${path} -> ${res.status}`);
    return res.json();
};

try {
    const [profile, repos, events] = await Promise.all([
        get(`/users/${USER}`),
        get(`/users/${USER}/repos?sort=updated&per_page=6`),
        get(`/users/${USER}/events/public?per_page=100`),
    ]);
    const snapshot = {
        fetchedAt: new Date().toISOString(),
        profile: { public_repos: profile.public_repos },
        repos: repos.map((r) => ({ id: r.id, name: r.name, html_url: r.html_url, stargazers_count: r.stargazers_count })),
        events: events.map((e) => ({
            id: e.id,
            type: e.type,
            created_at: e.created_at,
            repo: { name: e.repo?.name ?? '' },
            payload: { ref: e.payload?.ref ?? '', head: e.payload?.head ?? '' },
        })),
    };
    await writeFile(out, JSON.stringify(snapshot, null, 2) + '\n');
    console.log(`github snapshot: ${snapshot.repos.length} repos, ${snapshot.events.length} events`);
} catch (err) {
    const kept = await readFile(out, 'utf-8').then(() => 'kept the previous snapshot', () => 'no snapshot yet');
    console.warn(`github snapshot skipped (${err.message}); ${kept}`);
}
