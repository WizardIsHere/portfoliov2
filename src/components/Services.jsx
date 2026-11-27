import React, { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { services } from '#content/services.js';
import ServiceCard from './ServiceCard.jsx';

// The featured project spans the full row; the rest sit in a two-column grid.
// No scroll-triggered entrance: cards are simply there when you arrive.
const Services = () => {
    // Web fonts (loaded via @import in index.css) can swap after ScrollTrigger's
    // initial measurement and shift positions for other triggers on the page —
    // refresh once they settle.
    useEffect(() => {
        document.fonts?.ready?.then(() => ScrollTrigger.refresh());
    }, []);

    const featured = services.filter((s) => s.featured);
    const rest = services.filter((s) => !s.featured);

    return (
        <section id="services" className="py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-5">
                <h2 className="display mb-4 text-[clamp(2.75rem,7vw,6.5rem)] text-fg">Projects</h2>
                <p className="mb-12 max-w-xl text-lg text-fg-muted">
                    Each one links to a real write-up: the problem, the tradeoffs, what got cut.
                </p>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {featured.map((service) => (
                        <ServiceCard key={service.id} service={service} index={services.indexOf(service)} total={services.length} wide />
                    ))}
                    {rest.map((service) => (
                        <ServiceCard key={service.id} service={service} index={services.indexOf(service)} total={services.length} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
