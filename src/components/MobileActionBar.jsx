import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Download, Mail } from 'lucide-react';
import { profile } from '#content/profile.js';
import trackResume from '#hooks/trackResume.js';

// Phones only: once the visitor scrolls past the first screen, a slim bar keeps
// the two things a recruiter acts on (the résumé and an email) within thumb
// reach. It steps aside where the page already offers both: the Contact
// section and the footer.
const MobileActionBar = () => {
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [covered, setCovered] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [location.pathname]);

    useEffect(() => {
        const targets = ['contact', 'site-footer'].map((id) => document.getElementById(id)).filter(Boolean);
        if (!targets.length) return undefined;
        const seen = new Map();
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => seen.set(e.target, e.isIntersecting));
            setCovered([...seen.values()].some(Boolean));
        });
        targets.forEach((t) => io.observe(t));
        return () => io.disconnect();
    }, [location.pathname]);

    const visible = scrolled && !covered;

    return (
        <div
            aria-hidden={!visible}
            className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 sm:hidden ${
                visible ? 'translate-y-0' : 'pointer-events-none translate-y-[140%]'
            }`}
        >
            <div className="band-ink flex gap-2 rounded-full p-1.5 shadow-xl">
                <a
                    href={profile.resumeUrl}
                    download="Shushant_M_Resume.pdf"
                    onClick={() => trackResume('mobile-bar')}
                    tabIndex={visible ? 0 : -1}
                    className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-bg"
                >
                    <Download size={16} />
                    Download résumé
                </a>
                <a
                    href={`mailto:${profile.email}`}
                    tabIndex={visible ? 0 : -1}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-fg"
                >
                    <Mail size={16} />
                    Email
                </a>
            </div>
        </div>
    );
};

export default MobileActionBar;
