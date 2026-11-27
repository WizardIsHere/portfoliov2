import React from 'react';
import Nav from '#components/Nav.jsx';
import Hero from '#components/Hero.jsx';
import KpiStrip from '#components/KpiStrip.jsx';
import Services from '#components/Services.jsx';
import StackMap from '#components/StackMap.jsx';
import Changelog from '#components/Changelog.jsx';
import LiveActivity from '#components/LiveActivity.jsx';
import Contact from '#components/Contact.jsx';
import Footer from '#components/Footer.jsx';
import RecruiterSummary from '#components/RecruiterSummary.jsx';
import useViewModeStore from '#store/viewMode.js';

const Home = () => {
    const recruiterMode = useViewModeStore((s) => s.recruiterMode);

    return (
        <>
            <Nav />
            <main>
                {recruiterMode ? (
                    <RecruiterSummary />
                ) : (
                    <>
                        <Hero />
                        <div className="band-ink"><KpiStrip /></div>
                        <div className="band-paper"><Services /></div>
                        <StackMap />
                        <div className="band-paper"><Changelog /></div>
                        <div className="band-ink"><LiveActivity /></div>
                        <div className="band-cobalt"><Contact /></div>
                    </>
                )}
            </main>
            <Footer />
        </>
    );
};

export default Home;
