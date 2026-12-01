/*
  Site structure: Think Sriram is organised into subject areas. Safe for client
  components: no Node imports.
*/

export type AreaLink = { label: string; href: string; note?: string };
export type Area = { slug: string; label: string; promise: string; description: string; links: AreaLink[]; also: string[] };

export const areas: Area[] = [
  {
    slug: 'life-and-career',
    label: 'Life & Career',
    promise: 'Make better decisions about work, learning and life.',
    description: 'Careers, capabilities, learning and the choices that shape a life, alongside philosophy and reflective essays.',
    links: [
      { label: 'Future of Careers', href: '/topics/future-of-careers', note: 'How AI and economic change are reshaping work' },
      { label: 'Career Intelligence', href: '/topics/career-intelligence', note: 'Skills, employability and career moves' },
      { label: 'Lifelong Learning', href: '/topics/lifelong-learning', note: 'How people learn, adapt and keep growing' },
      { label: 'Better Life & Decisions', href: '/topics/better-life-and-decisions', note: 'Psychology, money and better choices' },
      { label: 'Ideas & Perspectives', href: '/topics/ideas-and-perspectives', note: 'Philosophy, history and the Bhaja Govindam series' },
      { label: 'The Human Advantage Project', href: '/human-advantage', note: 'The capabilities AI can’t replace' },
      { label: 'Understand the World', href: '/world', note: 'Lessons and tools on economics, money and technology' },
      { label: 'All writing', href: '/writing', note: 'Every essay, newest first' },
    ],
    also: ['/series', '/careers', '/classics', '/ideas', '/mental-models', '/stories'],
  },
  {
    slug: 'ai',
    label: 'AI',
    promise: 'Understand where AI is heading, and what it costs, risks and changes.',
    description: 'Independent research and analysis on the economics, security and governance of artificial intelligence, and the agents now being built on it.',
    links: [
      { label: 'Economics', href: '/ai-economics', note: 'Costs, infrastructure, markets and business models' },
      { label: 'Agents', href: '/ai/agents', note: 'AI that plans and acts, and what it changes' },
      { label: 'Security', href: '/ai/security', note: 'How AI systems are attacked, misused and defended' },
      { label: 'Governance', href: '/ai/governance', note: 'Accountability, regulation and trust' },
    ],
    also: ['/ai'],
  },
  {
    slug: 'innovation-and-adoption',
    label: 'Innovation & Adoption',
    promise: 'Turn new ideas into products people actually use.',
    description: 'How new products and technologies find their first customers, and why people adopt them or walk away.',
    links: [
      { label: 'From innovation to adoption', href: '/innovation-and-adoption', note: 'Ideas, customers and why adoption stalls' },
      { label: 'AI Business Models', href: '/ai-economics/topics/business-models', note: 'Where the AI economy leaves room for new businesses' },
    ],
    also: [],
  },
];

/** Separate organisations, linked only where relevant. A null url renders nothing. */
export const ventures = {
  adoptrivo: { name: 'Adoptrivo', url: 'https://www.adoptrivo.com', contactUrl: 'https://www.adoptrivo.com/contact', role: 'early-stage startup helping founders and small teams think through a product idea, who it is for and what helps people start using it' },
  ainternals: { name: 'AInternals', url: null as string | null, role: 'AI tools and calculators' },
};
