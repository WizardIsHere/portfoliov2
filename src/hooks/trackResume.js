import { track } from '@vercel/analytics';

// One place to record resume downloads so every entry point (hero, nav, contact,
// recruiter view, ⌘K palette, terminal) reports the same event, tagged by source.
// Shows up in Vercel Analytics → Events as "resume_download".
const trackResume = (source) => {
    try {
        track('resume_download', { source });
    } catch {
        // analytics must never break a download
    }
};

export default trackResume;
