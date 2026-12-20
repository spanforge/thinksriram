import { SiteLink } from "../site-link";
import { notFound, permanentRedirect } from "next/navigation";
import { live, pages, publicPaths } from "../../edition/site";
import {
  articles,
  base,
  hub,
  root,
  matches,
  related,
  shows,
  sections,
  topics,
  videoId,
  type Item,
} from "../../edition/model";
import { Globe, Cover } from "../art";
import { HomePage } from "../coming-soon";
import { Channels, Newsletter, SubscribeLink, contact } from "../shared";
import { Player, Artwork, Preference } from "../interactive";
export const dynamic = "force-dynamic";
type Props = {
  params: Promise<{ path?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
async function resolve(params: Props["params"]) {
  const parts = (await params).path || [];
  if (parts.some((x) => x.includes("/"))) notFound();
  const path = "/" + parts.join("/");
  if (path === root) permanentRedirect(hub);
  const all = live(),
    item = all.find((x) => x.path === path);
  if (!item && !Object.hasOwn(pages, path)) notFound();
  return {
    all,
    path,
    item,
    ta: path.startsWith("/tamil"),
    title: item?.title || pages[path][0],
    intro: item?.summary || pages[path][1],
  };
}
export async function generateMetadata({ params }: Props) {
  const p = await resolve(params),
    title = p.path === "/" ? "Think Sriram | Learn. Think. Grow." : p.item?.seoTitle || p.title,
    description = p.path === "/" ? "Explore human behaviour, technology, work, everyday decisions and timeless wisdom with Sriram Srinivasan. Essays and videos in English and Tamil." : p.item?.seoDescription || p.intro;
  return {
    title: p.path === "/" ? { absolute: title } : title,
    ...(!publicPaths.includes(p.path) && { robots: { index: false, follow: false } }),
    twitter: { card: "summary_large_image" as const, title, description, images: [p.item?.art || "/think-sriram-share.png"] },
    description,
    alternates: { canonical: p.path },
    openGraph: {
      title,
      description,
      siteName: "Think Sriram",
      url: p.path,
      locale: p.ta ? "ta_IN" : "en_IN",
      images: p.item ? [{ url: p.item.art, alt: p.item.alt }] : [
        { url: "/think-sriram-share.png", width: 1200, height: 630, alt: "Think Sriram — Learn. Think. Grow. English and தமிழ்" },
      ],
    },
  };
}
function Title({
  label,
  title,
  intro,
  home = false,
  subscribe = false,
}: {
  label: string;
  title: string;
  intro: string;
  home?: boolean;
  subscribe?: boolean;
}) {
  return (
    <div className={"intro " + (home ? "hero" : "")}>
      <div className="wrap row">
        <div>
          {!home && <div className="label">{label}</div>}
          <h1>
            {home ? (
              <>
                The world is worth <em>understanding.</em>
              </>
            ) : (
              title
            )}
          </h1>
          <p>{intro}</p>
          {subscribe && <div className="actions"><SubscribeLink /></div>}
          {home && (
            <div className="actions">
              <SiteLink href="/english">
                English →
              </SiteLink>
              <SiteLink href="/tamil" lang="ta">
                தமிழ் →
              </SiteLink>
            </div>
          )}
        </div>
        {home && <Globe />}
      </div>
    </div>
  );
}
function Programs({
  ta = false,
  hubOnly = false,
  items,
}: {
  ta?: boolean;
  hubOnly?: boolean;
  items: Item[];
}) {
  return (
    <section className="wrap section programs" lang={ta ? "ta" : "en"}>
      <div className="row">
        <h2>
          {hubOnly
            ? "Watch and listen"
            : ta
              ? "தமிழ்த் தொடர்கள்"
              : "English series"}
        </h2>
        {!hubOnly && (
          <SiteLink href={ta ? "/tamil" : "/english"}>
            {ta ? "அனைத்தும்" : "All in English"} →
          </SiteLink>
        )}
      </div>
      <div className="grid">
        {shows.map((s, i) => {
          if (
            s.lang !== (ta ? "ta" : "en") ||
            (hubOnly && !s.path.startsWith(root))
          )
            return null;
          const latest = items.find((x) => x.section === s.path);
          return (
            <div key={s.path}>
              <SiteLink className="card" href={s.path}>
                <Cover index={i} />
                <div className="label">{s.days || s.format}</div>
                <h3>{s.name} →</h3>
                <p>{s.description}</p>
              </SiteLink>
              {latest && (
                <p>
                  <SiteLink href={latest.path}>
                    #{latest.number} · {latest.title} ({latest.duration})
                  </SiteLink>
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
function date(x: Item) {
  return new Date(x.published).toLocaleDateString(
    x.show.lang === "ta" ? "ta-IN" : "en-IN",
    { dateStyle: "long", timeZone: "Asia/Kolkata" },
  );
}
function Feed({
  items,
  title,
  link,
  pick = false,
  ta = false,
  rel = false,
}: {
  items: Item[];
  title: string;
  link?: string;
  pick?: boolean;
  ta?: boolean;
  rel?: boolean;
}) {
  if (!items.length) return null;
  return (
    <section className="wrap section" lang={ta ? "ta" : "en"}>
      <div className="row">
        <h2>{title}</h2>
        {link && <SiteLink href={link}>{ta ? "அனைத்தும்" : "View all"} →</SiteLink>}
      </div>
        <div className={pick ? "feature" : "grid"}>
          {items.map((x) => (
            <SiteLink
              key={x.id}
              className="card"
              lang={x.show.lang}
              href={x.path}
              data-event={rel ? "related_content_click" : undefined}
            >
              <div className={"image " + x.show.format}>
                <Artwork src={x.art} alt={x.alt} />
              </div>
              <div>
                <div className="label">
                  {x.show.lang === "ta" ? "தமிழ்" : "English"} · {x.show.name}
                </div>
                <h3>{x.title}</h3>
                <small>
                  {x.number && (
                    <>
                      #{x.number} · {x.duration} ·{" "}
                    </>
                  )}
                  {date(x)}
                </small>
                <p>{x.summary}</p>
              </div>
            </SiteLink>
          ))}
        </div>
    </section>
  );
}
function Tags({ keys = Object.keys(topics) }: { keys?: string[] }) {
  return (
    <div className="actions">
      {keys.map((k) => (
        <SiteLink key={k} href={"/topics/" + k}>
          {topics[k].split(" · ")[0]} ·{" "}
          <span lang="ta">{topics[k].split(" · ")[1]}</span>
        </SiteLink>
      ))}
    </div>
  );
}
function Detail({ x, all }: { x: Item; all: Item[] }) {
  const ta = x.show.lang === "ta",
    video = videoId(x.video),
    duration = x.duration?.split(":").reverse();
  const schema = {
    "@context": "https://schema.org",
    "@type": video ? "VideoObject" : "Article",
    url: base + x.path,
    name: x.title,
    headline: x.title,
    description: x.summary,
    inLanguage: x.show.lang,
    author: { "@type": "Person", name: "Sriram Srinivasan" },
    ...(video
      ? {
          uploadDate: x.published,
          thumbnailUrl: base + x.art,
          embedUrl: "https://www.youtube-nocookie.com/embed/" + video,
          duration:
            "PT" +
            duration
              ?.map((n, i) => Number(n) + "SMH"[i])
              .reverse()
              .join(""),
        }
      : { datePublished: x.published, image: base + x.art }),
  };
  return (
    <>
      <article data-content={x.id} className="reading section">
        <SiteLink href={x.section}>{x.show.name}</SiteLink>
        <h1>{x.title}</h1>
        <p>
          {ta ? "தமிழ்" : "English"} ·{" "}
          {x.number && (
            <>
              #{x.number} · {x.duration} ·{" "}
            </>
          )}
          <time dateTime={x.published}>{date(x)}</time> · <SiteLink href="/about">Sriram Srinivasan</SiteLink>
          {x.show.format === "Article" && <> · {Math.max(1, Math.ceil(x.body.trim().split(/\s+/).length / 220))} min read</>}
        </p>
        <strong>{x.summary}</strong>
        <figure>
          <Artwork src={x.art} alt={x.alt} />
          <figcaption>{x.credit}</figcaption>
        </figure>
        {video && (
          <div className="actions">
            <Player id={video} title={x.title} />
            <SiteLink
              data-event="social_outbound_click"
              data-channel={x.show.lang + "-YouTube"}
              href={x.video}
            >
              {ta ? "YouTube தளத்தில் பார்க்க" : "Watch on YouTube"} ↗
            </SiteLink>
            {x.instagram && (
              <SiteLink
                href={x.instagram}
                data-event="social_outbound_click"
                data-channel={x.show.lang + "-Instagram"}
              >
                {ta ? "Instagram தளத்தில் பார்க்க" : "Watch on Instagram"} ↗
              </SiteLink>
            )}
          </div>
        )}
        {x.body.split(/\n\s*\n/).map((block, i) =>
          block.startsWith("## ") ? <h2 key={i}>{block.slice(3)}</h2> :
          block.startsWith("> ") ? <blockquote key={i}>{block.slice(2)}</blockquote> :
          <p className="copy" key={i}>{block}</p>
        )}
        {x.transcript && (
          <details>
            <summary>{ta ? "உரை வடிவம்" : "Transcript"}</summary>
            <p className="copy">{x.transcript}</p>
          </details>
        )}
        {!!x.sources.length && (
          <>
            <h2>{ta ? "ஆதாரங்கள்" : "Sources"}</h2>
            <ol>
              {x.sources.map((s, i) => (
                <li key={i}>
                  <SiteLink href={s.url}>{s.title}</SiteLink> · {s.publisher}, {s.date}
                </li>
              ))}
            </ol>
          </>
        )}
        {x.corrections.map((c, i) => (
          <p key={i}>
            {ta ? "திருத்தம்" : "Correction"} · {c.date} — {c.note}
          </p>
        ))}
        <Tags keys={x.tags} />
        <Channels lang={x.show.lang} />
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <Feed
        items={related(x, all)}
        title={ta ? "தொடர்புடைய பதிவுகள்" : "Related stories"}
        rel
        ta={ta}
      />
      {!ta && <Newsletter />}
    </>
  );
}
function Copy({ path }: { path: string }) {
  return (
    <article className="reading section">
      {path === "/about" ? (
        <>
          <h2>Why I started Think Sriram</h2>
          <p>
            I’m Sriram Srinivasan. I keep coming back to the moment between
            hearing an interesting claim and deciding what to do about it. A new
            AI tool promises to save hours. Whose hours? Who checks its work?
            And who decides how that time gets used?
          </p>
          <p>
            I founded Think Sriram to work through questions like these with
            readers, listeners and viewers. I write and host in English and
            Tamil. Each series starts with its own audience and its own
            questions.
          </p>
          <p><SiteLink href={hub}>Explore Beyond the Visible →</SiteLink></p>
          <h2>Who decides what we cover?</h2>
          <p>
            I take responsibility for editorial decisions. We look for original
            evidence, explain where our judgment comes in and publish dated
            corrections. Read our{" "}
            <SiteLink href="/editorial-standards">editorial standards</SiteLink>.
          </p>
        </>
      ) : path === "/privacy" ? (
        <>
          <h2>On your device</h2>
          <p>
            Choosing English or Tamil saves your preference in this browser.
            Clear site data to reset it. Search terms appear in the URL and may
            appear in browser history or hosting logs.
          </p>
          <h2>Measurement</h2>
          <p>
            Hosting infrastructure processes requests to deliver and secure the
            site. When optional measurement is enabled, we count page opens,
            engagement and outbound clicks in hosting logs. A browser flag and a
            tab session flag help estimate return visits. We respect Do Not
            Track for these events. We don’t send your search text or a visitor
            identifier in these events.
          </p>
          <h2>Other services</h2>
          <p>
            The newsletter form connects to Substack when the homepage loads.
            Loading the player connects to YouTube. Following external links
            takes you to services with their own privacy practices. Substack
            handles newsletter signups.
          </p>
        </>
      ) : (
        <>
          <h2>Start with evidence</h2>
          <p>
            We seek original documents, check numbers and link material claims
            to dated sources. We explain what’s observed, what we infer, what we
            expect and what could prove us wrong.
          </p>
          <h2>Make each piece useful</h2>
          <p>
            We credit others’ work and add our own explanation. Each piece
            should make sense on its own and show why the question matters. We
            review Tamil and English independently for accuracy and natural
            phrasing.
          </p>
          <h2>Protect editorial independence</h2>
          <p>
            We identify paid material and disclose sponsorships, affiliate links
            and relevant conflicts. The founder or an authorised editor checks
            the work and approves publication. A human remains accountable for
            any AI-assisted work.
          </p>
          <h2>Correct the record</h2>
          <p>
            Send the page address and supporting evidence. We review the claim,
            explain material changes with a date on the piece and update
            affected summaries and metadata.
          </p>
        </>
      )}
      <SiteLink href={contact}>Contact Sriram →</SiteLink>
    </article>
  );
}
export default async function Page({ params, searchParams }: Props) {
  const { all, path, item, title, intro, ta } = await resolve(params);
  if (path === "/") return <HomePage />;
  const home = path === "/",
    lang = ta ? "ta" : "en",
    landing = ["/english", "/tamil"].includes(path),
    show = sections.find((x) => x.path === path),
    btv = path === hub;
  const items = all.filter((x) =>
    landing ? x.show.lang === lang : show ? x.section === path : true,
  );
  const pick = all.filter((x) => x.featured).slice(0, 1);
  const latest = items.filter((x) => !home || x !== pick[0]);
  const articleItems = all.filter((x) => x.section === articles);
  const topic = path.startsWith("/topics/") ? path.slice(8) : "";
  const sp = await searchParams;
  const get = (k: string) => (typeof sp[k] === "string" ? sp[k] : "");
  const q = get("q"),
    language = get("lang"),
    format = get("format");
  const seriesTopics: Record<string, string[]> = {
    [root + "/podcast"]: ["artificial-intelligence", "economics", "careers"],
    [root + "/ai-news"]: ["artificial-intelligence", "economics"],
    [articles]: ["artificial-intelligence", "economics", "careers"],
    "/english/the-decision-room": ["decision-making"],
    "/tamil/veroru-konam": ["cross-domain-thinking"],
    "/tamil/vaanga-vaikkum-vithai": ["consumer-behaviour", "decision-making"],
    "/tamil/maarum-velai-ulagam": ["artificial-intelligence", "careers"],
  };
  const series = sections.filter(s => {
    const keys = seriesTopics[s.path] || [];
    return (!topic || keys.includes(topic)) &&
      (!language || s.lang === language) && (!format || s.format === format) &&
      matches(q, s.name, s.description, ...keys.map(k => topics[k]));
  });
  const tamilSearch = language === "ta";
  const results = all.filter(
    (x) =>
      (!topic || x.tags.includes(topic)) &&
      (!language || x.show.lang === language) &&
      (!format || x.show.format === format) &&
      matches(
        q,
        x.title,
        x.summary,
        x.show.name,
        ...x.tags.map((k) => topics[k]),
      ),
  );
  return (
    <div data-page={path} lang={lang}>
      {item ? (
        <Detail x={item} all={all} />
      ) : (
        <>
          <Title
            home={home}
            subscribe={path === "/subscribe"}
            title={tamilSearch && path === "/search" ? "தேடல்" : title}
            intro={tamilSearch && path === "/search" ? "தொடர்கள், கட்டுரைகள், காணொளிகளைத் தேடுங்கள்." : intro}
            label={
              path === "/subscribe"
                ? "English newsletter"
                : show
                  ? ta
                    ? "தமிழ் · குறும்படம்"
                    : show.format
                  : ta
                    ? "தமிழ்"
                    : "Think Sriram"
            }
          />
          {home && <Feed items={pick} title="Editor’s pick" pick />}
          {(home || landing) && (
            <Feed
              items={latest.slice(0, 6)}
              title={ta ? "சமீபத்திய வெளியீடுகள்" : "Latest releases"}
              link={"/search" + (landing ? "?lang=" + lang : "")}
              ta={ta}
            />
          )}
          {(home || (landing && !ta) || btv) && (
            <Programs items={all} hubOnly={btv} />
          )}
          {(home || (ta && landing)) && <Programs items={all} ta />}
          {(home || btv || path === "/english") && (
            <Feed
              title="Beyond the Visible articles"
              items={articleItems.slice(0, 3)}
              link={articles}
            />
          )}
          {btv && !articleItems.length && (
            <section className="wrap section">
              <h2><SiteLink href={articles}>Essays on AI and work →</SiteLink></h2>
              <p>{pages[articles][1]}</p>
            </section>
          )}
          {show && (
            <>
              <Feed
                ta={ta}
                items={items.slice(0, 1)}
                pick
                title={
                  ta
                    ? "புதிய காணொளி"
                    : path === articles
                      ? "Latest article"
                      : "Latest episode"
                }
              />
              {items.length > 1 && (
                <Feed
                  ta={ta}
                  items={items.slice(1)}
                  title={ta ? "முந்தைய பதிவுகள்" : "Archive"}
                />
              )}
              <div className="wrap section">
                {!items.length && <p>{ta ? "இந்தத் தொடரை YouTube அல்லது Instagram தளத்தில் பின்தொடருங்கள்." : path === articles ? "Get the next essay in your inbox through Beyond the Visible." : "Follow the series on YouTube or Instagram."}</p>}
                <SiteLink
                  href={
                    ta
                      ? "/tamil"
                      : show.path.startsWith(root)
                        ? hub
                        : "/english"
                  }
                >
                  {ta ? "மற்ற தொடர்கள்" : "Explore more series"} →
                </SiteLink>
              </div>
            </>
          )}
          {(landing || show || path === "/subscribe") && (
            <div className="wrap section">
              {ta && (
                <p>
                  {shows.find((x) => x.path === path)?.days || "தமிழ்த் தொடர்கள்"}
                </p>
              )}
              {path === "/subscribe" && <h2>Follow the shows</h2>}
              {ta && landing && (
                <div className="schedule">
                  {shows.filter(s => s.lang === "ta").map(s => (
                    <SiteLink href={s.path} key={s.path}><strong>{s.days}</strong> {s.name} →</SiteLink>
                  ))}
                </div>
              )}
              <Channels lang={lang} detail={path === "/subscribe"} />
              {path === "/subscribe" && <Channels lang="ta" detail />}
            </div>
          )}
          {(path === "/topics" || home) && (
            <div className="wrap section">
              {home && <h2>Explore by topic</h2>}
              <Tags />
            </div>
          )}
          {(topic || path === "/search") && (
            <>
              <div className="wrap section">
                <form className="actions">
                  <label>
                    {tamilSearch ? "தேடல்" : "Search"}
                    <input name="q" type="search" defaultValue={q} />
                  </label>
                  <label>
                    {tamilSearch ? "மொழி" : "Language"}
                    <select name="lang" defaultValue={language}>
                      <option value="">{tamilSearch ? "அனைத்து மொழிகளும்" : "All languages"}</option>
                      <option value="en">English</option>
                      <option value="ta">தமிழ்</option>
                    </select>
                  </label>
                  <label>
                    {tamilSearch ? "வகை" : "Format"}
                    <select name="format" defaultValue={format}>
                      <option value="">{tamilSearch ? "அனைத்து வகைகளும்" : "All formats"}</option>
                      <option value="Reel">{tamilSearch ? "குறும்படம்" : "Reel"}</option>
                      <option value="Podcast">{tamilSearch ? "ஒலிப்பதிவு" : "Podcast"}</option>
                      <option value="Article">{tamilSearch ? "கட்டுரை" : "Article"}</option>
                    </select>
                  </label>
                  <button className="button">{tamilSearch ? "தேடு" : "Search"}</button>
                  <SiteLink href={path}>{tamilSearch ? "வடிகட்டிகளை நீக்கு" : "Clear filters"}</SiteLink>
                </form>
                <Preference /> <SiteLink href="/topics">{tamilSearch ? "அனைத்துத் தலைப்புகளும்" : "Browse all topics"} →</SiteLink>
              </div>
              <Feed title={tamilSearch ? "பதிவுகள்" : "Releases"} items={results} ta={tamilSearch} />
              {series.length ? (
                <section className="wrap section" lang={tamilSearch ? "ta" : "en"}>
                  <h2>{tamilSearch ? "தொடர்கள்" : "Explore series"} ({series.length})</h2>
                  <div className="grid directory">
                    {series.map(s => (
                      <SiteLink className="card" key={s.path} href={s.path} lang={s.lang}>
                        <div className="label">{s.lang === "ta" ? "தமிழ் · குறும்படம்" : s.format}</div>
                        <h3>{s.name} →</h3><p>{s.description}</p>
                      </SiteLink>
                    ))}
                  </div>
                </section>
              ) : !results.length && (
                <p className="wrap section" role="status">
                  {tamilSearch ? "பொருத்தமான பதிவுகள் இல்லை. வேறு சொல்லைத் தேடுங்கள்." : "No matches. Try a broader search or clear the filters."}
                </p>
              )}
            </>
          )}
          {["/about", "/privacy", "/editorial-standards"].includes(path) && (
            <Copy path={path} />
          )}
          {(home ||
            btv ||
            path === articles ||
            path === "/english") && <Newsletter />}
        </>
      )}
    </div>
  );
}
