export const CONTACT = {
  brand: 'DevScope',
  name: 'Aman Yadav',
  email: 'amanyadavcodes@gmail.com',
  whatsappDisplay: '+91 8808480324',
  whatsappUrl:
    "https://wa.me/918808480324?text=Hi%20Aman!%20I%20came%20across%20DevScope%20and%20I'm%20interested%20in%20your%20services.%20I'd%20love%20to%20discuss%20a%20project%20with%20you.%20Could%20we%20connect%3F",
  linkedinUrl: 'https://www.linkedin.com/in/aman-yadav-174029290/',
};

export const NAV_LINKS = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Stack', href: '#tech' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
];

export const ROLES = [
  'Digital Product Designer',
  'Full-Stack Developer',
  'AI Developer',
  'Agentic Systems Builder',
  'Business Automation Engineer',
  'SEO & Performance Optimization Specialist',
];

export const MARQUEE_DISCIPLINES = [
  'Digital Product Design',
  'Full-Stack Engineering',
  'AI Development',
  'Agentic Systems',
  'Business Automation',
  'Technical SEO',
  'Performance Optimization',
  'API Architecture',
];

export const PILLARS = [
  {
    index: '01',
    title: 'Product & Full-Stack',
    roles: 'Digital Product Designer · Full-Stack Developer',
    description:
      'End-to-end digital products—from clean, conversion-focused interfaces and responsive design systems to scalable backend APIs and databases.',
    linkLabel: 'What I can build',
    href: '#capabilities',
  },
  {
    index: '02',
    title: 'AI & Agentic Automation',
    roles: 'AI Developer · Agentic Systems Builder · Business Automation Engineer',
    description:
      'Intelligent AI assistants, multi-step agentic workflows, and automated operational pipelines that eliminate repetitive manual work.',
    linkLabel: 'Problems I solve',
    href: '#solutions',
  },
  {
    index: '03',
    title: 'SEO & Performance',
    roles: 'SEO & Performance Optimization Specialist',
    description:
      'Fast, technically sound web platforms engineered for search visibility, Core Web Vitals, clean semantic structure, and high conversion.',
    linkLabel: 'Explore tech stack',
    href: '#tech',
  },
];

export interface BuildCapability {
  id: string;
  index: string;
  title: string;
  category: 'Web & Product' | 'AI & Automation' | 'Systems & Backend';
  summary: string;
  deliverables: string[];
}

export const BUILD_CAPABILITIES: BuildCapability[] = [
  {
    id: 'business-websites',
    index: '01',
    title: 'Business websites and landing pages',
    category: 'Web & Product',
    summary:
      'High-converting brand sites and launch pages designed with sharp visual hierarchy, mobile responsiveness, and technical SEO foundations.',
    deliverables: ['Responsive UI', 'Conversion UX', 'Technical SEO'],
  },
  {
    id: 'custom-web-apps',
    index: '02',
    title: 'Custom web applications',
    category: 'Web & Product',
    summary:
      'Interactive, browser-based software tailored to your exact workflows, user roles, and real-time data requirements.',
    deliverables: ['React & TypeScript', 'Role-based Access', 'State & Sync'],
  },
  {
    id: 'saas-platforms',
    index: '03',
    title: 'SaaS platforms and dashboards',
    category: 'Web & Product',
    summary:
      'Multi-tenant SaaS architectures with subscription billing, analytics dashboards, and clean onboarding experiences.',
    deliverables: ['Multi-tenancy', 'Analytics UI', 'Auth & Billing'],
  },
  {
    id: 'ai-applications',
    index: '04',
    title: 'AI-powered applications',
    category: 'AI & Automation',
    summary:
      'Practical LLM integrations, RAG knowledge search, document processing, and smart assistants embedded directly into your product.',
    deliverables: ['LLM Integration', 'RAG Pipelines', 'Smart Search'],
  },
  {
    id: 'intelligent-agents',
    index: '05',
    title: 'Intelligent AI agents',
    category: 'AI & Automation',
    summary:
      'Autonomous and human-in-the-loop agentic systems capable of reasoning, calling tools, querying APIs, and completing multi-step tasks.',
    deliverables: ['Tool Calling', 'Multi-Agent Flows', 'Guardrails'],
  },
  {
    id: 'workflow-automation',
    index: '06',
    title: 'Business workflow automation',
    category: 'AI & Automation',
    summary:
      'Automated pipelines connecting CRMs, email, spreadsheets, webhooks, and internal tools to remove repetitive manual operations.',
    deliverables: ['Webhook Pipelines', 'CRM Sync', 'Scheduled Jobs'],
  },
  {
    id: 'management-systems',
    index: '07',
    title: 'Custom business management systems',
    category: 'Systems & Backend',
    summary:
      'Internal portals, inventory trackers, booking engines, and operations hubs built around how your business actually runs.',
    deliverables: ['Internal Portals', 'Data Modeling', 'Audit Trails'],
  },
  {
    id: 'api-backend',
    index: '08',
    title: 'API integrations and backend systems',
    category: 'Systems & Backend',
    summary:
      'Reliable REST and webhook services, third-party payment or SaaS integrations, and structured database architectures.',
    deliverables: ['REST / GraphQL', '3rd-Party APIs', 'Database Design'],
  },
  {
    id: 'seo-platforms',
    index: '09',
    title: 'SEO-optimized digital platforms',
    category: 'Web & Product',
    summary:
      'Performance-engineered sites built for fast load times, structured metadata, crawlability, and sustainable organic growth.',
    deliverables: ['Core Web Vitals', 'Schema Markup', 'Edge Caching'],
  },
];

export interface TechCategory {
  id: string;
  label: string;
  summary: string;
  items: { name: string; detail: string }[];
}

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend & Product Design',
    summary: 'Interfaces engineered for clarity, responsiveness, and tactile motion.',
    items: [
      { name: 'React & Next.js', detail: 'Component architecture & SSR/SSG' },
      { name: 'TypeScript', detail: 'Type-safe frontend & shared contracts' },
      { name: 'Tailwind CSS', detail: 'Design systems & responsive layouts' },
      { name: 'Framer Motion', detail: 'Physics-driven micro-interactions' },
      { name: 'Figma & UI Systems', detail: 'Wireframes, prototypes & tokens' },
      { name: 'Accessibility (a11y)', detail: 'Semantic HTML & keyboard navigation' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend, APIs & Data',
    summary: 'Reliable server logic, clean data models, and seamless integrations.',
    items: [
      { name: 'Node.js & Express / Fastify', detail: 'High-throughput API servers' },
      { name: 'Python & FastAPI', detail: 'Backend services & AI orchestration' },
      { name: 'PostgreSQL & Prisma', detail: 'Relational schemas & migrations' },
      { name: 'MongoDB & Redis', detail: 'Document stores & fast caching' },
      { name: 'REST & Webhooks', detail: 'Payment, CRM & SaaS integrations' },
      { name: 'Auth & Security', detail: 'JWT, OAuth2 & role-based access' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Agentic Systems',
    summary: 'Applied AI systems built with structured outputs, memory, and tool use.',
    items: [
      { name: 'OpenAI / Anthropic / Gemini', detail: 'Multi-model LLM orchestration' },
      { name: 'Agentic Workflows', detail: 'Tool-calling & autonomous task loops' },
      { name: 'RAG & Vector Search', detail: 'Embeddings, chunking & retrieval' },
      { name: 'Prompt & Eval Systems', detail: 'Deterministic JSON & guardrails' },
      { name: 'Conversational Assistants', detail: 'Support, lead qualification & ops' },
      { name: 'Document Intelligence', detail: 'Extraction, summarization & routing' },
    ],
  },
  {
    id: 'automation',
    label: 'Automation & Performance',
    summary: 'Operational leverage, speed engineering, and search visibility.',
    items: [
      { name: 'Workflow Automation', detail: 'n8n, custom workers & event queues' },
      { name: 'Technical SEO', detail: 'Structured data, sitemaps & indexing' },
      { name: 'Core Web Vitals', detail: 'LCP, CLS, bundle splitting & caching' },
      { name: 'Docker & Cloud Deploy', detail: 'Vercel, Railway, Cloudflare & CI/CD' },
      { name: 'Analytics & Telemetry', detail: 'Conversion tracking & error monitoring' },
      { name: 'Edge Optimization', detail: 'CDN caching, image & asset pipelines' },
    ],
  },
];

export const ARCHITECTURE_NODES = [
  {
    step: '01',
    layer: 'Interface Layer',
    title: 'Product UX & SEO Frontend',
    detail: 'Responsive UI, semantic markup, fast initial paint',
  },
  {
    step: '02',
    layer: 'Logic Layer',
    title: 'APIs & Business Rules',
    detail: 'Type-safe endpoints, auth, webhooks, database state',
  },
  {
    step: '03',
    layer: 'Intelligence Layer',
    title: 'AI Agents & Automation',
    detail: 'LLM reasoning, tool execution, background workflows',
  },
  {
    step: '04',
    layer: 'Delivery Layer',
    title: 'Speed & Search Readiness',
    detail: 'Edge caching, Core Web Vitals, technical SEO',
  },
];

export interface ProblemSolution {
  index: string;
  problem: string;
  solution: string;
  focus: string;
}

export const PROBLEMS_SOLVED: ProblemSolution[] = [
  {
    index: '01',
    problem: 'Need more customers online?',
    solution:
      'I build professional websites with responsive design, SEO foundations, and optimized user experiences.',
    focus: 'Conversion & SEO',
  },
  {
    index: '02',
    problem: 'Spending too much time on repetitive tasks?',
    solution:
      'I develop automated workflows that reduce manual operations and improve efficiency.',
    focus: 'Workflow Automation',
  },
  {
    index: '03',
    problem: 'Want to integrate AI into your business?',
    solution:
      'I build AI-powered tools, intelligent assistants, and agentic workflows that make business processes smarter.',
    focus: 'AI & Agentic Systems',
  },
  {
    index: '04',
    problem: 'Need custom software for your operations?',
    solution:
      'I develop tailored applications, dashboards, APIs, and management systems around your requirements.',
    focus: 'Custom Engineering',
  },
  {
    index: '05',
    problem: 'Website slow or poorly optimized?',
    solution:
      'I focus on performance engineering, efficient architecture, and technical optimization.',
    focus: 'Speed & Architecture',
  },
];

export interface ApproachStep {
  step: string;
  title: string;
  detail: string;
}

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: '01',
    title: 'Understand the business and its challenges.',
    detail:
      'Map out operational bottlenecks, customer friction, and concrete goals before writing a single line of code.',
  },
  {
    step: '02',
    title: 'Identify the right technical solution.',
    detail:
      'Choose the leanest, most reliable stack—whether that is a fast web platform, a custom API, an automation pipeline, or an AI agent.',
  },
  {
    step: '03',
    title: 'Design the user experience and architecture.',
    detail:
      'Structure intuitive interfaces alongside clean data models, API contracts, and system boundaries.',
  },
  {
    step: '04',
    title: 'Develop, integrate, and optimize.',
    detail:
      'Build modular full-stack code, connect third-party tools or AI models, and tune performance and technical SEO.',
  },
  {
    step: '05',
    title: 'Test, deploy, and refine.',
    detail:
      'Verify reliability across devices and edge cases, ship cleanly to production, and iterate based on real-world usage.',
  },
];
