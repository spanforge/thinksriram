export const base = "https://www.thinksriram.com";
export const hub = "/beyond-the-visible",
  root = "/english" + hub,
  articles = root + "/articles";
export const shows = [
  {
    path: root + "/podcast",
    name: "Beyond the Visible — Podcast",
    description:
      "Long conversations that trace a question back to the evidence behind it.",
    format: "Podcast",
    lang: "en",
  },
  {
    path: "/english/the-decision-room",
    name: "The Decision Room",
    description:
      "A choice, a trade-off and a practical way to test your judgment.",
    format: "Reel",
    lang: "en",
  },
  {
    path: root + "/ai-news",
    name: "Beyond the Visible — AI News Explained",
    description:
      "What changed in AI, who it affects and which claims deserve a closer look.",
    format: "Reel",
    lang: "en",
  },
  {
    path: "/tamil/veroru-konam",
    name: "வேறொரு கோணம்",
    description: "ஒரு துறையில் கற்ற பாடம் இன்னொரு துறையில் எப்படிப் பயன்படும்?",
    format: "Reel",
    lang: "ta",
    days: "திங்கள், வியாழன்",
  },
  {
    path: "/tamil/vaanga-vaikkum-vithai",
    name: "வாங்க வைக்கும் வித்தை",
    description:
      "விலை, சலுகை, விளம்பரம் ஆகியவை நம் வாங்கும் முடிவுகளை எப்படி மாற்றுகின்றன?",
    format: "Reel",
    lang: "ta",
    days: "செவ்வாய், வெள்ளி",
  },
  {
    path: "/tamil/maarum-velai-ulagam",
    name: "மாறும் வேலை உலகம்",
    description:
      "செயற்கை நுண்ணறிவால் வேலைகள் எப்படி மாறுகின்றன? எந்தத் திறன்களை வளர்த்துக்கொள்வது?",
    format: "Reel",
    lang: "ta",
    days: "புதன், சனி",
  },
];
export const sections = [
  ...shows,
  {
    path: articles,
    name: "Beyond the Visible — Articles",
    description:
      "Original writing on AI economics, careers and the changing world of work.",
    lang: "en",
    format: "Article",
  },
];
export const topics: Record<string, string> = {
  "artificial-intelligence": "Artificial intelligence · செயற்கை நுண்ணறிவு",
  economics: "Economics · பொருளாதாரம்",
  careers: "Careers · வேலைவாய்ப்பு",
  "decision-making": "Decision-making · முடிவெடுத்தல்",
  "consumer-behaviour": "Consumer behaviour · நுகர்வோர் நடத்தை",
  "cross-domain-thinking": "Cross-domain thinking · பல்துறைச் சிந்தனை",
};
export type RecordData = {
  id: string;
  slug: string;
  section: string;
  title: string;
  summary: string;
  body: string;
  tags: string[];
  published: string;
  number?: string;
  video?: string;
  instagram?: string;
  duration?: string;
  art: string;
  alt: string;
  credit: string;
  transcript?: string;
  sources: { title: string; url: string; publisher: string; date: string }[];
  opinion?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  featured?: boolean;
  corrections: { date: string; note: string }[];
  status: string;
  approvedBy?: string;
  approvedAt?: string;
};
export function instagramId(url = "") {
  try {
    const u = new URL(url);
    if (
      u.protocol !== "https:" ||
      u.username ||
      u.password ||
      u.port ||
      !["instagram.com", "www.instagram.com"].includes(u.hostname)
    )
      return;
    return u.pathname.match(/^\/reels?\/([\w-]{5,32})\/?$/)?.[1];
  } catch {
    return;
  }
}
export function videoId(url = "") {
  try {
    const u = new URL(url);
    if (
      u.protocol !== "https:" ||
      u.username ||
      u.password ||
      u.port ||
      !["youtu.be", "www.youtube.com", "youtube.com", "m.youtube.com"].includes(
        u.hostname,
      )
    )
      return;
    const id =
      u.hostname === "youtu.be"
        ? u.pathname.slice(1)
        : u.pathname === "/watch"
          ? u.searchParams.get("v")
          : u.pathname.match(/^\/(shorts|live)\/([^/]+)$/)?.[2];
    if (id && /^[\w-]{11}$/.test(id)) return id;
  } catch {}
}
export function check(r: RecordData) {
  if (r.instagram && !instagramId(r.instagram))
    throw Error("Invalid Instagram reel URL.");
  const s = sections.find((x) => x.path === r.section);
  const required = (...v: unknown[]) =>
    v.every((x) => typeof x === "string" && x.trim());
  const validDate = (d: string) =>
    /^\d{4}-\d\d-\d\d$/.test(d) &&
    Number.isFinite(Date.parse(d)) &&
    new Date(d).toISOString().startsWith(d);
  if (
    !s ||
    !required(r.title, r.summary, r.body, r.alt, r.credit, r.id, r.slug) ||
    ![r.slug, r.id].every((k) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(k))
  )
    throw Error(
      "Complete the editorial fields and use lowercase hyphenated identifiers.",
    );
  if (!/^\/media\/[a-z0-9-]+\.(jpg|png|webp)$/.test(r.art))
    throw Error("Supply original artwork under /media/.");
  if (
    !validDate(r.published.slice(0, 10)) ||
    !Number.isFinite(Date.parse(r.published)) ||
    !/(Z|[+-]\d\d:\d\d)$/.test(r.published)
  )
    throw Error("Include publication time and timezone.");
  if (
    s.format !== "Article" &&
    (!required(r.number) ||
      !/^([1-9]\d*|0+[1-9]\d*)$/.test(r.number || "") ||
      !videoId(r.video) ||
      !/^([1-9]\d*:)?[0-5]?\d:[0-5]\d$/.test(r.duration || "") ||
      !/[1-9]/.test(r.duration || ""))
  )
    throw Error(
      "Check episode number, YouTube URL and duration (mm:ss or h:mm:ss).",
    );
  if (
    !r.tags.length ||
    r.tags.some((k) => !Object.hasOwn(topics, k)) ||
    new Set(r.tags).size !== r.tags.length
  )
    throw Error("Select distinct topics.");
  if (
    (!r.sources.length && !r.opinion) ||
    r.sources.some(
      (x) =>
        !required(x.title, x.publisher) ||
        !validDate(x.date) ||
        !/^https:\/\//.test(x.url) ||
        !URL.canParse(x.url),
    )
  )
    throw Error(
      "Include source title, publisher, date and HTTPS URL for factual claims.",
    );
  if (r.corrections.some((c) => !validDate(c.date) || !required(c.note)))
    throw Error("Date and explain corrections.");
}
export function catalog(rows: RecordData[], now = Date.now()) {
  const seen = new Set<string>();
  return rows
    .filter(
      (r) =>
        ["published", "scheduled", "corrected"].includes(r.status) &&
        r.approvedBy?.trim() &&
        Number.isFinite(Date.parse(r.approvedAt || "")),
    )
    .map((r) => {
      check(r);
      const show = sections.find((x) => x.path === r.section)!;
      const path = r.section + "/" + r.slug;
      for (const key of [
        path,
        "id:" + r.id,
        ...(show.format === "Article"
          ? []
          : [r.section + "#" + Number(r.number), "video:" + videoId(r.video)]),
        ...(r.featured ? ["featured"] : []),
        ...(r.instagram ? ["instagram:" + instagramId(r.instagram)] : []),
      ]) {
        if (seen.has(key)) throw Error("Duplicate " + key);
        seen.add(key);
      }
      return { ...r, show, path };
    })
    .filter((x) => Date.parse(x.published) <= now)
    .sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
}
export type Item = ReturnType<typeof catalog>[number];
export function matches(q: string, ...fields: string[]) {
  return fields
    .join(" ")
    .normalize("NFC")
    .toLowerCase()
    .includes(q.trim().normalize("NFC").toLowerCase());
}
export function related(item: Item, all: Item[]) {
  const score = (x: Item) =>
    Number(x.show.lang === item.show.lang) * 10 +
    x.tags.filter((t) => item.tags.includes(t)).length;
  return all
    .filter(
      (x) =>
        x.id !== item.id &&
        (x.section === item.section ||
          x.tags.some((t) => item.tags.includes(t))),
    )
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3);
}
