// Mirrors how the systems I build are actually layered — a request's real path
// from browser to datastore, then the rails that wrap around it. Every entry is
// a technology I've shipped with, pulled straight from the resume.
export const stackLayers = [
    {
        id: "edge",
        label: "frontend / edge",
        items: [
            { name: "React.js", note: "Primary UI library everywhere here. Has strong opinions about keys." },
            { name: "Next.js", note: "App Router, SSR/SSG where it earns its keep. Not every page needs a server." },
            { name: "TypeScript", note: "Strict mode on anything shipped. Red squiggles build character." },
            { name: "D3.js", note: "Custom data viz beyond stock charts. Where a bar chart gets a personality." },
            { name: "Tailwind CSS", note: "Utility-first styling, this site included. Yes, the class names are long." },
            { name: "Vite", note: "Dev server so fast it makes waiting feel rude." },
            { name: "HTML / CSS", note: "The foundation. Centering a div: solved, eventually." },
        ],
    },
    {
        id: "api",
        label: "API layer",
        items: [
            { name: "Node.js", note: "Runtime behind every backend here. Single-threaded, fully caffeinated." },
            { name: "NestJS", note: "Structured APIs at OEM Insights scale. Decorators all the way down." },
            { name: "Express.js", note: "Thin HTTP layer where NestJS is overkill. Three lines and it's listening." },
            { name: "GraphQL", note: "Typed queries for client-shaped data. Ask for exactly what you need." },
        ],
    },
    {
        id: "data",
        label: "data stores",
        items: [
            { name: "MongoDB", note: "Document store for flexible schemas. Schemas are more of a suggestion." },
            { name: "MySQL", note: "Relational system of record. The grown-up in the room." },
            { name: "PostgreSQL", note: "Relational plus geospatial work. Knows where everything is. Literally." },
            { name: "DynamoDB", note: "Serverless key-value on AWS. Choose your partition key wisely." },
            { name: "ClickHouse", note: "Columnar store for analytics at volume. Makes slow dashboards feel personal." },
        ],
    },
];

export const railGroups = [
    {
        id: "cloud",
        label: "cloud & devops",
        items: ["AWS S3", "AWS Lambda", "IAM", "CloudWatch", "Docker", "Jenkins"],
    },
    {
        id: "observability",
        label: "observability",
        items: ["Grafana", "ClickHouse", "Elasticsearch"],
    },
    {
        id: "languages",
        label: "languages",
        items: ["JavaScript", "TypeScript", "Python"],
    },
    {
        id: "tools",
        label: "tools & practices",
        items: ["Git", "GitHub", "JIRA"],
    },
];

// Flattened, display-ready groups for the Stack section variants: the three
// request-path layers first, then the supporting rails.
const TITLES = {
    edge: "Frontend",
    api: "Backend & APIs",
    data: "Data stores",
    cloud: "Cloud & DevOps",
    observability: "Observability",
    languages: "Languages",
    tools: "Tools & practices",
};


// Notes for the supporting tools (the three request-path layers carry theirs inline).
// Keyed by technology name; a repeat (TypeScript) gets its own line per list.
const railNotes = {
    "AWS S3": "Where files go to live forever. Cheaply, mostly.",
    "AWS Lambda": "Code that only wakes up when called. Relatable.",
    IAM: "Who can do what. The answer is usually \"less than they asked for\".",
    CloudWatch: "Logs and alarms. Gets loud so you don't have to.",
    Docker: "Ships my machine to yours. Works on both now.",
    Jenkins: "CI/CD butler. Occasionally needs a pep talk.",
    Grafana: "Dashboards I check more often than my phone.",
    ClickHouse: "Fast queries over a lot of rows. Slow dashboards fear it.",
    Elasticsearch: "Search and logs. Finds the needle in a haystack of needles.",
    JavaScript: "Where it all started. [] + {} is still a mystery.",
    TypeScript: "JavaScript, but it reads the instructions.",
    Python: "Scripts and LLM tinkering. Indentation is load-bearing.",
    Git: "Time travel, with commit messages.",
    GitHub: "Where the code lives and the pull requests wait.",
    JIRA: "Tickets. So many tickets.",
};

export const stackGroups = [
    ...stackLayers.map((l) => ({ id: l.id, title: TITLES[l.id], items: l.items })),
    ...railGroups.map((g) => ({ id: g.id, title: TITLES[g.id], items: g.items.map((name) => ({ name, note: railNotes[name] ?? "" })) })),
];

// Technology name -> logo file in /public/stack-icons (devicon + simple-icons).
// Entries with no real logo (IAM, CloudWatch…) get a plain tile.
export const stackIcons = {
    "React.js": "react",
    "Next.js": "nextjs",
    TypeScript: "typescript",
    "D3.js": "d3js",
    "Tailwind CSS": "tailwindcss",
    Vite: "vitejs",
    "HTML / CSS": "html5",
    "Node.js": "nodejs",
    NestJS: "nestjs",
    "Express.js": "express",
    GraphQL: "graphql",
    MongoDB: "mongodb",
    MySQL: "mysql",
    PostgreSQL: "postgresql",
    DynamoDB: "dynamodb",
    ClickHouse: "clickhouse",
    "AWS S3": "aws",
    "AWS Lambda": "aws",
    Docker: "docker",
    Jenkins: "jenkins",
    Grafana: "grafana",
    Elasticsearch: "elasticsearch",
    JavaScript: "javascript",
    Python: "python",
    Git: "git",
    GitHub: "github",
    JIRA: "jira",
};

export const iconSrc = (name) => (stackIcons[name] ? `/stack-icons/${stackIcons[name]}.svg` : null);
