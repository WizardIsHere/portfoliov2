import React, { useRef, useState } from 'react';
import { Check, Copy, Github, Linkedin, Loader2, Mail, Send } from 'lucide-react';
import { profile } from '#content/profile.js';
import useReveal from '#hooks/useReveal.js';
import ResumeDownload from './ResumeDownload.jsx';

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;

const FIELD =
    'w-full rounded-xl border border-border bg-bg px-4 text-base text-fg placeholder:text-fg-muted/70 transition-colors focus-visible:border-fg focus-visible:outline-none';

const Label = ({ htmlFor, children }) => (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-fg">
        {children}
    </label>
);

// Idle -> sending -> ok | error. Falls back to a plain mailto link when no
// Formspree ID is configured, so the form never silently pretends to work.
const ContactForm = () => {
    const [state, setState] = useState('idle');

    if (!FORMSPREE_ID) {
        return (
            <a
                href={`mailto:${profile.email}`}
                className="flex min-h-14 items-center justify-center gap-2 rounded-3xl border border-dashed border-border px-4 text-sm text-fg-muted transition-colors hover:border-fg hover:text-fg"
            >
                <Mail size={16} />
                The form isn't set up yet, so email me directly
            </a>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setState('sending');
        const form = e.target;
        try {
            const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: new FormData(form),
            });
            if (!res.ok) throw new Error('request failed');
            setState('ok');
            form.reset();
        } catch {
            setState('error');
        }
    };

    if (state === 'ok') {
        return (
            <div className="flex h-full min-h-80 flex-col items-center justify-center gap-3 rounded-3xl bg-surface p-8 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-bg">
                    <Check size={22} strokeWidth={3} />
                </span>
                <p className="display text-4xl text-fg">Message sent</p>
                <p className="max-w-xs text-fg-muted">Thanks for reaching out. I'll reply by email.</p>
                <button
                    type="button"
                    onClick={() => setState('idle')}
                    className="mt-2 min-h-11 rounded-full border border-border px-5 text-sm font-semibold text-fg transition-colors hover:border-fg"
                >
                    Send another message
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="flex h-full flex-col gap-4 rounded-3xl bg-surface p-6 sm:p-8">
            {/* labels the email Formspree sends; _gotcha is a honeypot Formspree
                silently drops if a bot fills it (hidden from real users). */}
            <input type="hidden" name="_subject" value="New message from shushant.dev" />
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            <p className="display text-3xl text-fg">Send a message</p>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <Label htmlFor="contact-name">Name</Label>
                    <input id="contact-name" type="text" name="name" required autoComplete="name" placeholder="Your name" className={`${FIELD} min-h-12`} />
                </div>
                <div>
                    <Label htmlFor="contact-email">Email</Label>
                    <input id="contact-email" type="email" name="email" required autoComplete="email" placeholder="you@company.com" className={`${FIELD} min-h-12`} />
                </div>
            </div>

            <div className="flex flex-1 flex-col">
                <Label htmlFor="contact-message">Message</Label>
                <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="The role, the project, or just hello"
                    className={`${FIELD} min-h-36 flex-1 resize-none py-3`}
                />
            </div>

            {state === 'error' && (
                <p role="alert" className="text-sm font-semibold text-fg">
                    That didn't send. Please email me directly at {profile.email}.
                </p>
            )}

            <button
                type="submit"
                disabled={state === 'sending'}
                className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-bg transition-colors hover:bg-fg disabled:opacity-60"
            >
                {state === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                {state === 'sending' ? 'Sending…' : 'Send message'}
            </button>
        </form>
    );
};

// The address as the headline, with a one-click copy for people who'd rather
// paste it into their own mail client than open a mailto: link.
const EmailBlock = () => {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // clipboard can be blocked; the address is still on screen to select
        }
    };

    return (
        <div>
            <p className="text-sm font-semibold text-fg-muted">Email</p>
            <div className="mt-1 flex flex-wrap items-center gap-3">
                <a
                    href={`mailto:${profile.email}`}
                    className="break-all text-[clamp(1.4rem,2.8vw,2.25rem)] font-bold leading-tight tracking-tight text-fg underline decoration-border decoration-2 underline-offset-[6px] transition-colors hover:decoration-accent"
                >
                    {profile.email}
                </a>
                <button
                    type="button"
                    onClick={copy}
                    aria-live="polite"
                    className="flex min-h-10 items-center gap-1.5 rounded-full border border-border px-4 text-sm font-semibold text-fg transition-colors hover:border-fg"
                >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? 'Copied' : 'Copy'}
                </button>
            </div>
        </div>
    );
};

const PILL = 'flex min-h-12 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-fg transition-colors hover:border-fg';

const Contact = () => {
    const ref = useRef(null);
    useReveal(ref, { stagger: 0.15 });

    return (
        <section id="contact" ref={ref} className="py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-5">
                <h2 className="display mb-4 text-[clamp(2.75rem,7vw,6.5rem)] text-fg">Get in touch</h2>
                <p className="mb-12 max-w-xl text-lg text-fg-muted">
                    Hiring for a full-stack or backend-heavy role, or want to talk about a project? Email me or send a message here.
                </p>

                <div className="grid min-w-0 gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
                    <div className="reveal flex min-w-0 flex-col gap-8">
                        <EmailBlock />

                        <dl className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <dt className="text-sm font-semibold text-fg-muted">Based in</dt>
                                <dd className="mt-1 text-lg font-semibold text-fg">{profile.location}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-semibold text-fg-muted">Open to</dt>
                                <dd className="mt-1 text-lg font-semibold text-fg">{profile.openTo}</dd>
                            </div>
                        </dl>

                        <div className="flex flex-wrap gap-3">
                            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={PILL}>
                                <Github size={16} /> GitHub
                            </a>
                            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={PILL}>
                                <Linkedin size={16} /> LinkedIn
                            </a>
                        </div>

                        <ResumeDownload source="contact" className="w-full sm:w-fit" />
                    </div>

                    <div className="reveal h-full min-w-0">
                        <ContactForm />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
