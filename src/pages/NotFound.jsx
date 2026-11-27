import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound = () => (
    <main className="band-cobalt flex min-h-dvh flex-col justify-center px-5">
        <div className="mx-auto w-full max-w-7xl">
            <p className="text-sm font-semibold text-accent">Error 404</p>
            <h1 className="display mt-2 text-[clamp(6rem,28vw,22rem)] text-fg">404</h1>
            <p className="mt-6 max-w-xl text-[clamp(1.2rem,2vw,1.6rem)] leading-snug text-fg">
                This page doesn't exist. It may have moved, or the link has a typo.
            </p>
            <Link
                to="/"
                className="mt-8 flex min-h-12 w-fit items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-bg transition-colors hover:bg-fg"
            >
                <ArrowLeft size={16} />
                Back to the homepage
            </Link>
        </div>
    </main>
);

export default NotFound;
