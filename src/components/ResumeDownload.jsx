import React from 'react';
import { Download } from 'lucide-react';
import { profile } from '#content/profile.js';
import trackResume from '#hooks/trackResume.js';

// One download button for the résumé, in two formats: a big PDF button (what
// people reading in a browser want) with the Word version attached as a smaller
// segment (what many job portals and agency recruiters ask for). Each format is
// tracked separately in Analytics, tagged by where the click came from.
const ResumeDownload = ({ source, className = '', label = 'Download résumé (PDF)' }) => (
    <div className={`flex overflow-hidden rounded-full bg-accent text-bg ${className}`}>
        <a
            href={profile.resumeUrl}
            download="Shushant_M_Resume.pdf"
            onClick={() => trackResume(source)}
            className="group flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap px-5 text-sm font-semibold transition-colors hover:bg-fg"
        >
            <Download size={16} className="group-hover:liftoff-icon group-focus-visible:liftoff-icon" />
            {label}
        </a>
        <a
            href={profile.resumeDocxUrl}
            download="Shushant_M_Resume.docx"
            onClick={() => trackResume(`${source}-docx`)}
            aria-label="Download résumé as a Word document"
            className="flex min-h-12 items-center border-l border-bg/30 px-4 text-sm font-semibold transition-colors hover:bg-fg"
        >
            Word
        </a>
    </div>
);

export default ResumeDownload;
