import React from 'react';

const Footer = () => (
    <footer id="site-footer" className="band-ink border-t border-border py-4">
        <div className="mono mx-auto flex max-w-7xl flex-col items-center gap-1 px-4 text-xs text-fg-muted sm:flex-row sm:justify-between">
            <span>© {new Date().getFullYear()} · built by shushant</span>
            <a
                href="https://github.com/WizardIsHere/portfoliov2"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center px-2 hover:text-fg"
            >
                view source ↗
            </a>
        </div>
    </footer>
);

export default Footer;
