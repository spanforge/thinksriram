/*
  The three editorial pillars (Restructuring Spec V1.0, §4). They are display
  labels over the existing structure: no category, topic or URL was renamed.
  Each pillar points at a hub that already existed before the restructure.
  Safe for client components: no Node imports.
*/

export type EditorialPillarSlug = 'education-and-human-development' | 'business-and-innovation' | 'ai';

export type EditorialPillar = {
  slug: EditorialPillarSlug;
  label: string;
  short: string;
  description: string;
  /** The existing hub this pillar opens. */
  hub: { label: string; href: string };
  /** Existing hubs and sections that sit under this pillar. */
  links: { label: string; href: string }[];
};

export const editorialPillars: EditorialPillar[] = [
  {
    slug: 'education-and-human-development',
    label: 'Education & Human Development',
    short: 'Education',
    description: 'Careers, education, lifelong learning, critical thinking, judgment and human potential.',
    hub: { label: 'Life & Career topics', href: '/topics#area-life' },
    links: [
      { label: 'Future of Careers', href: '/topics/future-of-careers' },
      { label: 'Lifelong Learning', href: '/topics/lifelong-learning' },
      { label: 'Better Life & Decisions', href: '/topics/better-life-and-decisions' },
      { label: 'The Human Advantage Project', href: '/human-advantage' },
    ],
  },
  {
    slug: 'business-and-innovation',
    label: 'Business & Innovation',
    short: 'Business',
    description: 'Strategy, leadership, innovation, adoption, systems thinking and business models.',
    hub: { label: 'Innovation & Adoption', href: '/innovation-and-adoption' },
    links: [
      { label: 'From innovation to adoption', href: '/innovation-and-adoption' },
      { label: 'Work & Organizations', href: '/topics/work-and-organizations' },
      { label: 'AI Business Models', href: '/ai-economics/topics/business-models' },
    ],
  },
  {
    slug: 'ai',
    label: 'Artificial Intelligence',
    short: 'AI',
    description: 'AI economics, agents, governance, security, infrastructure and enterprise value.',
    hub: { label: 'AI', href: '/ai' },
    links: [
      { label: 'AI Economics', href: '/ai-economics' },
      { label: 'Agents', href: '/ai/agents' },
      { label: 'Security', href: '/ai/security' },
      { label: 'Governance', href: '/ai/governance' },
    ],
  },
];

export const editorialPillar = (slug: string) => editorialPillars.find(pillar => pillar.slug === slug);
export const isEditorialPillar = (slug: string): slug is EditorialPillarSlug => editorialPillars.some(pillar => pillar.slug === slug);
