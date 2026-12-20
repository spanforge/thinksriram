import rows from "./records.json";
import {
  catalog,
  sections,
  topics,
  hub,
  articles,
  type RecordData,
} from "./model";
export const live = () => catalog(rows as RecordData[]);
export const publicPaths = ["/", "/privacy", "/editorial-standards"];
export const pages: Record<string, [string, string]> = {
  "/": [
    "The world is worth understanding.",
    "Independent perspectives on AI, work and everyday decisions, in English and Tamil.",
  ],
  "/english": [
    "Think Sriram Official",
    "Explore the forces shaping your work and the decisions you make every day.",
  ],
  "/tamil": [
    "Think Sriram தமிழ்",
    "நாம் வாங்கும் பொருட்கள் முதல் நாம் செய்யும் வேலை வரை, அன்றாட வாழ்க்கையைப் புதிய கோணத்தில் பார்ப்போம்.",
  ],
  [hub]: [
    "Beyond the Visible",
    "Who benefits from AI, who pays for it, and how does it change the way we work? Explore the evidence through essays, conversations and short explainers.",
  ],
  "/subscribe": [
    "Get Beyond the Visible in your inbox.",
    "Read Sriram’s English newsletter on the economics of AI and the changing world of work.",
  ],
  "/about": [
    "About Think Sriram",
    "An independent educational publication founded by Sriram Srinivasan for curious minds.",
  ],
  "/privacy": [
    "Privacy",
    "How this site handles your preferences, visits and links to other services.",
  ],
  "/editorial-standards": [
    "Editorial standards",
    "How we research, review and correct our work in English and Tamil.",
  ],
  "/topics": [
    "Explore by topic",
    "Find a question that interests you across shows and articles.",
  ],
  "/search": [
    "Search",
    "Find a series, article or episode in English or தமிழ்.",
  ],
  ...Object.fromEntries(sections.map((s) => [s.path, [s.name, s.description]])),
  ...Object.fromEntries(
    Object.entries(topics).map(([id, t]) => [
      "/topics/" + id,
      [t, "Browse episodes and articles about " + t + "."],
    ]),
  ),
};
export const routes = () => [
  ...Object.keys(pages),
  ...live().map((x) => x.path),
];
export { articles };
