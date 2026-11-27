import React, { lazy, Suspense, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Home from '#pages/Home.jsx';
import NotFound from '#pages/NotFound.jsx';
import Toast from '#components/Toast.jsx';
import SmoothScroll from '#components/SmoothScroll.jsx';
import CustomCursor from '#components/CustomCursor.jsx';
import SectionRail from '#components/SectionRail.jsx';
import BootSequence from '#components/BootSequence.jsx';
import ModeTransition from '#components/ModeTransition.jsx';
import MobileActionBar from '#components/MobileActionBar.jsx';
import { Analytics, track } from '@vercel/analytics/react';

gsap.registerPlugin(ScrollTrigger);

// Split off everything the first paint doesn't need: the case-study route and
// the on-demand overlays. They load right after the page is interactive.
const CaseStudy = lazy(() => import('#pages/CaseStudy.jsx'));
const CommandPalette = lazy(() => import('#components/CommandPalette.jsx'));
const Terminal = lazy(() => import('#components/Terminal.jsx'));
const MatrixRain = lazy(() => import('#components/MatrixRain.jsx'));

// Records clicks on links that leave the site (GitHub, LinkedIn, live demos…)
// as "outbound_click" events, tagged with the destination.
const useOutboundTracking = () => {
    useEffect(() => {
        const onClick = (e) => {
            const a = e.target.closest?.('a[href]');
            if (!a) return;
            let url;
            try {
                url = new URL(a.href, window.location.href);
            } catch {
                return;
            }
            if (url.origin === window.location.origin || !url.protocol.startsWith('http')) return;
            try {
                track('outbound_click', { to: `${url.hostname}${url.pathname}`.slice(0, 120) });
            } catch {
                // analytics must never block navigation
            }
        };
        document.addEventListener('click', onClick, true);
        return () => document.removeEventListener('click', onClick, true);
    }, []);
};

const App = () => {
    useOutboundTracking();
    return (
    <>
        {/* Mounted once, outside <Routes>, so ⌘K, the backtick terminal, and the
            easter-egg toast work identically on the home page and every case-study route. */}
        <SmoothScroll />
        <CustomCursor />
        <SectionRail />
        <BootSequence />
        <ModeTransition />
        <MobileActionBar />
        <Suspense fallback={null}>
            <CommandPalette />
            <Terminal />
            <MatrixRain />
        </Suspense>
        <Toast />
        <Suspense fallback={null}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services/:id" element={<CaseStudy />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
        <Analytics />
    </>
    );
};

export default App;
