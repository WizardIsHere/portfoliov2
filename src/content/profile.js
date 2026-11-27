export const profile = {
    name: "Shushant M",
    role: "Full-stack engineer",
    tagline: "lending & verification systems · real-time analytics · observability",
    headline: "Full-stack engineer building loan origination and verification systems, real-time analytics and observability for fintech.",
    location: "Bangalore, India",
    openTo: "full-stack or backend-heavy roles",
    email: "mshushant236@gmail.com",
    phone: "+91 ••••••••78",
    github: "https://github.com/WizardIsHere",
    githubUser: "WizardIsHere",
    linkedin: "https://linkedin.com/in/m-shushant",
    website: "shushant.dev",
    resumeUrl: "/resume.pdf",
    resumeDocxUrl: "/Shushant_M_Resume.docx",
};

// Real, verifiable numbers only — never invent a metric (see plan §11).
// `to`/`suffix` (rather than a pre-formatted string) so NumberTick can count up
// to the actual numeric value instead of animating a string.
export const kpis = [
    {
        // Computed at render time from this date (see KpiStrip.jsx), not a
        // static number — so it never needs another manual correction.
        since: "2022-12-01",
        suffix: "+",
        unit: "yrs",
        label: "building fintech and enterprise products",
        detail: "API design to deployment, from a first production deploy in December 2022 to LEAP and OEM Insights today.",
    },
    {
        to: 1,
        suffix: "M+",
        unit: "rows",
        label: "records / API @ OEM Insights",
        detail: "NestJS APIs processing 1M+ records to power real-time OEM partner dashboards.",
    },
    {
        to: 6,
        suffix: "",
        unit: "",
        label: "services monitored daily",
        detail: "Grafana + ClickHouse dashboards covering API health, system usage, and DB performance.",
    },
    {
        to: 110,
        prefix: "<",
        suffix: "ms",
        unit: "",
        label: "to score an address's risk",
        detail: "Automated, auditable negative-area check that replaced manual address verification.",
    },
];
