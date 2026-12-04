/*
  Frameworks catalogue (Restructuring Spec V1.0, §7.5).

  Every entry is taken from published Think Sriram work: the source is named on
  each entry, and the definitions, steps, examples and limitations paraphrase or
  quote that source. Nothing here adds methodology or validation the source does
  not contain. To add a framework, publish it first, then copy from the source.

  validation: 'conceptual' = a way of thinking, not a measurement;
              'applied' = a practical method, not empirically validated;
              'validated' = empirically validated (none yet; do not use without evidence).
*/

export type FrameworkValidation = 'conceptual' | 'applied' | 'validated';
export type FrameworkStep = { name: string; detail: string; formula?: string };
export type Framework = {
  slug: string;
  name: string;
  summary: string;
  problem: string;
  definition: string;
  principles: string[];
  methodology: { intro?: string; steps: FrameworkStep[]; ordered: boolean };
  example: { label: string; text: string[] };
  limitations: string[];
  validation: FrameworkValidation;
  validationNote: string;
  pillar: 'education-and-human-development' | 'business-and-innovation' | 'ai';
  author: string;
  version: string;
  source: { label: string; href: string };
  usageTerms: string;
  relatedResearch: { label: string; href: string }[];
  relatedBooks: { label: string; href: string }[];
  /** Human Advantage Project resources; each is linked only once it is released. */
  resources: string[];
  related: string[];
};

export const validationLabels: Record<FrameworkValidation, string> = {
  conceptual: 'Conceptual framework',
  applied: 'Applied methodology',
  validated: 'Empirically validated',
};

const author = 'Sriram Srinivasan';
const bookTerms = 'Copyright © 2026 Sriram Srinivasan. All rights reserved. Cite the book when you refer to this framework. Brief quotations for review are permitted; other reproduction needs written permission.';
const thinkBeyondAI = { label: 'Think Beyond AI', href: '/books/think-beyond-ai' };
const beforeYouReach = { label: 'Before You Reach a Conclusion', href: '/books/before-you-reach-a-conclusion' };

export const frameworks: Framework[] = [
  {
    slug: 'verification-capacity-framework',
    name: 'Verification Capacity Framework',
    summary: 'Measures whether human review capacity, not AI generation, is what limits the value of AI-enabled work.',
    problem: 'An organisation can expand its capacity to produce work with AI without expanding its capacity to establish whether that work is reliable, appropriate and worth using. When production becomes cheaper but verification does not, extra output can consume scarce expert attention without increasing useful throughput.',
    definition: 'An applied management methodology for understanding how human verification capacity constrains the economic value of AI-enabled production. It draws on established principles of capacity planning, queueing theory, quality economics and risk management; its contribution is to integrate them into one practical assessment.',
    principles: [
      'Generation and verification follow different cost curves. Cheaper production does not remove the work of establishing that an output can be trusted.',
      'Measure accepted outcomes, not generated output.',
      'The scarce resource may be specialist attention rather than the number of professionals.',
      'The objective is appropriate assurance, not maximum verification.',
    ],
    methodology: {
      intro: 'Five economic measurements and a capacity frontier.',
      ordered: true,
      steps: [
        { name: 'Verification Load Ratio', formula: 'Required human review hours ÷ Available productive review hours', detail: 'A ratio above one means review demand exceeds capacity. Even a ratio below one does not guarantee timely completion, because variability in arrivals, complexity and availability can create queues.' },
        { name: 'Verification Capacity Frontier', formula: 'Maximum supported generation = H ÷ (p × t)', detail: 'H is available productive review hours, p the proportion of outputs requiring human review and t the average review hours per reviewed output. It is an average capacity boundary, not a guaranteed service level.' },
        { name: 'Risk-adjusted cost per accepted outcome', detail: 'Combines generation, verification, correction, delay and expected residual losses from undetected errors. Spending on rejected work is allocated to accepted outcomes, without double counting.' },
        { name: 'Verification productivity', detail: 'Accepted outcomes per productive expert review hour. Assess it alongside independent quality measures, because throughput can rise simply by weakening scrutiny.' },
        { name: 'Verification effectiveness', detail: 'How well review catches consequential defects without rejecting correct work: false acceptance, false rejection, detection effectiveness and the severity of escaped defects.' },
        { name: 'Marginal value of verification', detail: 'More verification creates value when the losses it prevents and the benefits it enables exceed its extra cost, including delay and the opportunity cost of specialist attention, within safety, professional and regulatory obligations.' },
      ],
    },
    example: {
      label: 'Worked example (hypothetical)',
      text: [
        'An organisation generates 1,000 analytical reports a day, each needing 15 minutes of expert review: 250 review hours. Ten specialists provide 80 productive review hours, so the Verification Load Ratio is about 3.13.',
        'Only 320 reports can be reviewed each day. Unless production is restricted, work is discarded or capacity improves, another 680 reports accumulate daily.',
      ],
    },
    limitations: [
      'It is a diagnostic methodology, not an empirically validated predictive model.',
      'The cost comparisons in the source research use illustrative figures, not observed industry averages.',
      'The frontier does not justify reducing review coverage. Any reduction needs reliable alternative controls and acceptable residual risk.',
      'Current research does not establish that verification spending is rising systematically across industries, or that there is an economy-wide shortage of verification capacity.',
    ],
    validation: 'applied',
    validationNote: 'Applied management methodology built on established capacity-planning, queueing, quality and risk principles. The framework itself has not been empirically validated.',
    pillar: 'ai',
    author,
    version: 'As published in the research, version 4.0 (December 2026)',
    source: { label: 'The Economics of AI Verification', href: '/ai-economics/research/the-economics-of-ai-verification' },
    usageTerms: 'Formal usage terms have not been published yet. Cite the source research when you refer to the framework, and ask before reproducing it or building a commercial tool on it.',
    relatedResearch: [{ label: 'The Economics of AI Verification: When Human Review Becomes the Bottleneck', href: '/ai-economics/research/the-economics-of-ai-verification' }],
    relatedBooks: [],
    resources: [],
    related: ['think-consult-challenge-verify-own'],
  },
  {
    slug: 'intellectual-capability-gap',
    name: 'Intellectual Capability Gap',
    summary: 'The distance between what you can produce with AI and what you can independently explain, evaluate or decide.',
    problem: 'AI makes it possible to produce sophisticated work with remarkably little understanding of the subject. The distinction between what we can produce and what we actually understand therefore matters more than it used to.',
    definition: 'The distance between what a person can produce with assistance and what they can independently explain, evaluate, transfer to a new situation or responsibly decide.',
    principles: [
      'It is a way of looking at work, not a score.',
      'There is nothing shameful about using tools. The gap matters when you are the one who must defend the work, adapt it when conditions change or take responsibility for what follows.',
      'The gap is not destiny. It can be narrowed from the other side, by deliberately developing independent capability.',
    ],
    methodology: {
      ordered: true,
      steps: [
        { name: 'Choose a task', detail: 'Pick a recent piece of AI-assisted work.' },
        { name: 'Explain it unaided', detail: 'Close the draft and explain the main conclusion in your own words, including the assumption it depends on most.' },
        { name: 'Find the part to practise', detail: 'Identify one part you could not explain or do on your own, and practise it with some of the time AI saves.' },
      ],
    },
    example: {
      label: 'Example',
      text: ['After using AI to compare suppliers, close the draft and explain which assumption most affects your recommendation. Then check whether changing that assumption would change your choice.'],
    },
    limitations: [
      'It is conceptual: there is no measurement scale, and the book’s diagram of the gap is illustrative.',
      'It builds on research into cognitive offloading. Offloading is often sensible; the framework is about the practice you still need, not about avoiding AI.',
    ],
    validation: 'conceptual',
    validationNote: 'A conceptual lens proposed in Think Beyond AI, drawing on research on cognitive offloading and metacognition.',
    pillar: 'education-and-human-development',
    author,
    version: 'As first published in Think Beyond AI (2026)',
    source: { label: 'Think Beyond AI, Introduction and Chapter 2', href: '/books/think-beyond-ai/introduction' },
    usageTerms: bookTerms,
    relatedResearch: [],
    relatedBooks: [thinkBeyondAI],
    resources: ['intellectual-capability-gap', 'capability-gap-explorer'],
    related: ['intellectual-dividend-of-ai', 'cognitive-reinvestment'],
  },
  {
    slug: 'intellectual-dividend-of-ai',
    name: 'Intellectual Dividend of AI',
    summary: 'The time and effort AI saves, treated as a return that can be spent, kept or reinvested.',
    problem: 'Many people now save some time and effort through AI, and most of it is spent, often without noticing, on more output.',
    definition: 'The net time and effort a person saves through AI. Like a financial dividend, it is a return on something already held, here the productivity AI provides, and it can be spent, kept or reinvested.',
    principles: [
      'Saved time becomes one of three dividends: more productive work, more rest or deliberate intellectual development. All three are legitimate.',
      'Plan around net savings, after prompting, checking and rework, not headline savings.',
      'Our sense of what we save can be wrong, so measure before believing in it.',
    ],
    methodology: {
      intro: 'A seven-day dividend log. For each task where you used AI, record:',
      ordered: true,
      steps: [
        { name: 'The task', detail: 'What you used AI for.' },
        { name: 'Time without AI', detail: 'Your estimate of how long it would have taken unaided.' },
        { name: 'Time with AI', detail: 'Time actually spent working with the tool.' },
        { name: 'Checking and rework', detail: 'Time spent verifying and correcting the output.' },
        { name: 'Net saving', detail: 'Time without AI, minus time with AI and time checking.' },
      ],
    },
    example: {
      label: 'Illustrative example',
      text: [
        'A draft that took ten minutes instead of sixty, plus thirty minutes of checking, saved twenty minutes, not fifty.',
        'Two professionals each save about five hours a week after checking: 240 hours over a 48-week year. One puts it all into more work. The other puts about 96 hours into more work and 144 into deliberate practice. The figures are illustrative.',
      ],
    },
    limitations: [
      'Not everyone controls their saved time. In many workplaces faster work simply means more work, so the dividend may be small or found only inside the work itself.',
      'There is no duty to reinvest every saved minute.',
    ],
    validation: 'conceptual',
    validationNote: 'A conceptual framing proposed in Think Beyond AI. Productivity evidence cited in the book comes from specific studies and does not generalise to all work.',
    pillar: 'education-and-human-development',
    author,
    version: 'As first published in Think Beyond AI (2026)',
    source: { label: 'Think Beyond AI, Chapter 2', href: '/books/think-beyond-ai/chapter-2' },
    usageTerms: bookTerms,
    relatedResearch: [],
    relatedBooks: [thinkBeyondAI],
    resources: ['three-intellectual-dividends', 'ai-time-dividend-calculator', 'intellectual-dividend-planner'],
    related: ['intellectual-capability-gap', 'cognitive-reinvestment'],
  },
  {
    slug: 'cognitive-reinvestment',
    name: 'Cognitive Reinvestment',
    summary: 'Deliberately converting part of the time AI saves into learning, reasoning and reflection.',
    problem: 'If none of the time AI saves is directed to development, a person’s growth depends on whatever their work and their evenings happen to teach them.',
    definition: 'The deliberate conversion of the intellectual dividend of AI into growth: regularly putting some of the time and effort AI saves into learning, reflection, reasoning and exploration.',
    principles: [
      'Judge the return by demonstration, not hours: can you now understand, explain or solve something that previously defeated you?',
      'Invest in effortful activity, such as retrieval, unaided reasoning and application, rather than passive reading.',
      'Using AI as a coach is part of reinvestment. Using it as a substitute for the effort learning requires is not.',
      'When there is no time to protect, take the dividend in small amounts inside the work.',
    ],
    methodology: {
      ordered: true,
      steps: [
        { name: 'Identify', detail: 'Identify your net savings honestly, after review and rework.' },
        { name: 'Allocate', detail: 'Allocate a realistic portion to learning. A small, protected block beats a large, imaginary one.' },
        { name: 'Invest', detail: 'Put it into effortful activity: study, unaided reasoning, reflection and application.' },
        { name: 'Demonstrate', detail: 'Use the learning on a real problem, so you can see whether it changed what you can do.' },
      ],
    },
    example: {
      label: 'Example (hypothetical)',
      text: ['A compliance analyst uses AI to draft routine documents in a fraction of the time. Suppose he kept back two hours a week to understand the regulations behind them: why a rule exists, how regulators interpret it and where it conflicts with others. In a year he would produce the same volume of work and also be the person the team turns to when a question has no template.'],
    },
    limitations: [
      'Effort does not guarantee improvement. What makes practice productive is its design: a clear target, effortful retrieval, feedback and application.',
      'The return can be hoped for but not promised, and depends on the conditions people work in.',
    ],
    validation: 'conceptual',
    validationNote: 'A proposed practice that draws on research on deliberate practice and effortful learning. The practice itself has not been tested as a programme.',
    pillar: 'education-and-human-development',
    author,
    version: 'As first published in Think Beyond AI (2026)',
    source: { label: 'Think Beyond AI, Chapter 2', href: '/books/think-beyond-ai/chapter-2' },
    usageTerms: bookTerms,
    relatedResearch: [],
    relatedBooks: [thinkBeyondAI],
    resources: ['30-day-challenge', '30-day-journey', 'weekly-intellectual-growth-journal'],
    related: ['intellectual-dividend-of-ai', 'intellectual-capability-gap', 'think-consult-challenge-verify-own'],
  },
  {
    slug: 'think-consult-challenge-verify-own',
    name: 'Think, Consult, Challenge, Verify, Own',
    summary: 'A five-stage critical thinking method for AI-assisted decisions with real consequences.',
    problem: 'An AI system answers the question its inputs imply. The person deciding has to make sure the decision answers the question the organisation actually faces.',
    definition: 'A five-stage method for keeping responsibility for AI-assisted work, applied in proportion to the stakes of the decision.',
    principles: [
      'Use it proportionately. Routine delegation needs light review; collaborative analysis needs active testing; accountable judgment needs the full method.',
      'The stages follow three levels of thinking: verifying protects knowledge, challenging tests understanding and owning the conclusion is an act of judgment.',
      'Used repeatedly, each stage is also practice, so the method builds capability as well as protecting decisions.',
    ],
    methodology: {
      ordered: true,
      steps: [
        { name: 'Think', detail: 'Define the problem and what a good outcome would look like before using AI.' },
        { name: 'Consult', detail: 'Ask AI for an analysis, several options and the trade-offs between them.' },
        { name: 'Challenge', detail: 'Question its assumptions and ask whose needs or evidence it might overlook.' },
        { name: 'Verify', detail: 'Check the claims that matter against reliable sources or original records.' },
        { name: 'Own', detail: 'Make the decision, explain your reasons and review the outcome.' },
      ],
    },
    example: {
      label: 'Example (hypothetical)',
      text: ['For an insurance service pilot, an AI report recommends extending automation to every query type because overall satisfaction held. Working through the stages, the team checks the criteria it set in advance, pulls repeat-contact rates from the source system and reads transcripts from older customers. It extends automation only where all criteria held and keeps people on query types where repeat contacts rose.'],
    },
    limitations: [
      'Applying all five stages to low-stakes work wastes the time AI saves.',
      'Some situations need more than personal review: seek expert input when a decision has legal, medical, financial or safety consequences beyond your expertise, or when a material claim cannot be verified.',
      'Research on AI and thinking is young. The method borrows from early studies of human–AI collaboration.',
    ],
    validation: 'applied',
    validationNote: 'A practical method drawn from studies of human–AI collaboration. It has not been tested as a method in its own right.',
    pillar: 'education-and-human-development',
    author,
    version: 'As first published in Think Beyond AI (2026)',
    source: { label: 'Think Beyond AI, Chapter 9', href: '/books/think-beyond-ai/chapter-9' },
    usageTerms: bookTerms,
    relatedResearch: [{ label: 'The Economics of AI Verification', href: '/ai-economics/research/the-economics-of-ai-verification' }],
    relatedBooks: [thinkBeyondAI],
    resources: ['five-stages-of-responsible-ai-use', 'before-you-trust-an-ai-answer'],
    related: ['claim-examination-framework', 'verification-capacity-framework'],
  },
  {
    slug: 'claim-examination-framework',
    name: 'Framework for Examining Important Claims',
    summary: 'Ten steps for examining a claim before you rely on it, repeat it or act on it.',
    problem: 'Claims arrive from news reports, colleagues, research summaries and AI systems, often detached from their evidence. Acting on, or passing on, a claim that has not been examined can be hard to correct later.',
    definition: 'A reusable framework for examining a claim before relying on it, repeating it or acting on it. It does not replace judgment. It organises it.',
    principles: [
      'Use the full framework only for claims that matter: those that will support a significant decision, be passed on to others or be hard to correct later.',
      'For everyday claims, three questions catch a large share of problems: Where did this come from, and can I reach the original? What else could explain this? Out of how many, and compared with what?',
      'Match the size of any commitment to the strength of the evidence, and pass on your confidence with the claim.',
    ],
    methodology: {
      ordered: true,
      steps: [
        { name: 'State the claim', detail: 'What exactly is being claimed, about whom, over what period?' },
        { name: 'Trace the provenance', detail: 'Where did this originate, and can I reach the original?' },
        { name: 'Separate observation from interpretation', detail: 'What was actually observed or measured, and what has been added?' },
        { name: 'Surface the assumptions', detail: 'What must be true for this claim to follow from the evidence?' },
        { name: 'Assess the source', detail: 'Is the source reliable on this specific question?' },
        { name: 'Consider alternatives', detail: 'What else could produce the same evidence?' },
        { name: 'Check the numbers', detail: 'Out of how many, compared with what, from what base rate?' },
        { name: 'Identify what is missing', detail: 'What would I want to know that is not here?' },
        { name: 'Set justified confidence', detail: 'How confident should I be, and what would change my mind?' },
        { name: 'Decide what follows', detail: 'What, if anything, should I do or say on the basis of this?' },
      ],
    },
    example: {
      label: 'Worked example (hypothetical; the study and figures are invented for illustration)',
      text: ['A post claims a study “proves” that three cups of green tea a day cut dementia risk by 40% and that everyone over 40 should start now. Tracing the source shows an observational study of adults over 60 that reports an association, not an effect. The 40% is relative: about 5% versus 3% over eight years. A fair conclusion is moderate confidence in an association in older adults and low confidence that tea causes the reduction.'],
    },
    limitations: [
      'It organises judgment but does not replace it; the conclusion still depends on the evidence available.',
      'Using every step on every claim is impractical. The book recommends the full framework only for claims that matter.',
    ],
    validation: 'applied',
    validationNote: 'A practical framework assembled from established principles of evidence evaluation and statistical reasoning. It has not been empirically validated as a method.',
    pillar: 'education-and-human-development',
    author,
    version: 'As published in Before You Reach a Conclusion, first release edition (November 2026), Appendix A',
    source: { label: 'Before You Reach a Conclusion, Appendix A', href: '/books/before-you-reach-a-conclusion/appendix-a' },
    usageTerms: 'Copyright © 2026 Sriram Srinivasan. All rights reserved. Cite the book when you refer to this framework, and ask before reproducing it.',
    relatedResearch: [],
    relatedBooks: [beforeYouReach],
    resources: ['before-you-trust-an-ai-answer'],
    related: ['think-consult-challenge-verify-own'],
  },
];

export const getFramework = (slug: string) => frameworks.find(framework => framework.slug === slug);
export const frameworkPath = (slug: string) => `/frameworks/${slug}`;
export const frameworksFor = (href: string) => frameworks.filter(framework =>
  framework.source.href === href || framework.relatedResearch.some(item => item.href === href) || framework.relatedBooks.some(item => item.href === href));
