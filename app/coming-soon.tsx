import { SiteLink } from "./site-link";
import links from "../edition/channels.json";
import { Brand } from "./shared";
import Image from "next/image";
import logo from "./launch-logo-editorial.png";
import notebook from "./notebook.png";

const picks = [
  {
    art: "value",
    format: "Essay · Substack",
    title: "AI Is Making Work Faster. But Where Is the Economic Value?",
    summary: "Follow the gap between saving a few minutes on a task and seeing a return on an investment.",
    href: "https://thinksriram.substack.com/p/ai-is-making-work-faster-but-where",
    channel: "Substack",
  },
  {
    art: "time",
    format: "English · YouTube",
    title: "Who Owns the Time AI Saves?",
    summary: "If a tool gives you an hour back, who gets to decide how you spend it?",
    href: "https://www.youtube.com/shorts/3-sP12dpJJU",
    channel: "en-YouTube",
  },
  {
    art: "lift",
    format: "தமிழ் · YouTube",
    title: "லிஃப்ட்டின் வேகம் மாறவில்லை… புகார்கள் மட்டும் குறைந்தது எப்படி?",
    summary: "ஒரு பிரச்சினையை வேறொரு கோணத்தில் பார்த்தால் என்ன மாறும்?",
    href: "https://www.youtube.com/shorts/0n0Yfd1u3yQ",
    channel: "ta-YouTube",
  },
];

function StoryArt({ art }: { art: string }) {
  return (
    <svg aria-hidden="true" className="storyArt" viewBox="0 0 300 124" fill="none" stroke="currentColor" strokeWidth="1.6">
      {art === "value" ? (
        <>
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i} transform={`translate(${72 + i * 31} 94)`}>
              <path d={`M-10 0v-${16 + i * 8}l9 -5 11 4V0L1 5Z`} fill="#f8f6f1" />
              <path d={`M-10 -${16 + i * 8}l11 5 9 -6M1 -${11 + i * 8}V5`} />
            </g>
          ))}
          <path d="M40 71Q121 18 247 19m-12-7 13 7-12 8" stroke="#a32220" strokeWidth="3" />
        </>
      ) : art === "time" ? (
        <>
          {Array.from({ length: 8 }, (_, i) => (
            <circle key={i} cx={96 + i * 14} cy="62" r="44" opacity={.16 + .1 * i} />
          ))}
          <circle cx="194" cy="62" r="44" fill="#f8f6f1" />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d="M194 23v6" transform={`rotate(${30 * i} 194 62)`} />
          ))}
          <path d="M174 49l20 13 17-24" strokeWidth="3" />
          <path d="M194 62l26 17" stroke="#a32220" />
          <circle cx="194" cy="62" r="4" fill="#a32220" stroke="none" />
        </>
      ) : (
        <>
          <path d="M42 107h216M95 107V28h110v79M101 107V34h98v73M150 34v73" />
          <path d="M144 21l6-7 6 7M73 78V43l-9 10m9-10 9 10M228 49v35l-9-10m9 10 9-10" stroke="#a32220" strokeWidth="3" />
          <path d="M111 73l23-27m-14 27 14-17m30 35 23-27m-14 27 14-17" opacity=".45" />
        </>
      )}
    </svg>
  );
}

const linkedInProfile = "https://www.linkedin.com/in/thinksriram/";
const socialLinks = [
  { platform: "YouTube", label: "English", href: links.english.YouTube, channel: "en-YouTube" },
  { platform: "YouTube", label: "தமிழ்", href: links.tamil.YouTube, channel: "ta-YouTube" },
  { platform: "Instagram", label: "@thinksriramofficial", href: links.english.Instagram, channel: "en-Instagram" },
  { platform: "Instagram", label: "@thinksriramtamil", href: links.tamil.Instagram, channel: "ta-Instagram" },
  { platform: "LinkedIn", label: "Think Sriram", href: linkedInProfile, channel: "LinkedIn" },
  { platform: "X", label: "@thinksriram", href: "https://x.com/thinksriram", channel: "X" },
] as const;

function SocialIcon({ platform }: { platform: typeof socialLinks[number]["platform"] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26">
      {platform === "YouTube" ? (
        <>
          <rect y="3.5" width="24" height="17" rx="5" fill="#d51616" />
          <path d="M10 8v8l7-4z" fill="white" />
        </>
      ) : platform === "Instagram" ? (
        <g stroke="#b5265d" strokeWidth="2" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="6" />
          <circle cx="12" cy="12" r="4.6" />
          <circle cx="17.8" cy="6.2" r=".4" />
        </g>
      ) : platform === "X" ? (
        <path fill="currentColor" fillRule="evenodd" d="M2 2h6.1l5.1 6.8L19.1 2h2.6l-7.3 8.4L22.8 22h-6.1l-5.5-7.5L4.6 22H2l8-9.1L2 2Zm3.3 1.7 12.3 16.6h2L7.3 3.7h-2Z" />
      ) : (
        <>
          <rect width="24" height="24" rx="3" fill="#0a66c2" />
          <circle cx="5.7" cy="6" r="1.9" fill="white" />
          <path fill="white" d="M4 9h3.4v11H4zm5.6 0h3.3v1.5c2-3 7.2-2.6 7.2 2.9V20h-3.4v-6c0-3.3-3.7-3.1-3.7.2V20H9.6z" />
        </>
      )}
    </svg>
  );
}

const descriptions: Record<string, string> = {
  "en-YouTube": "Conversations and explainers",
  "ta-YouTube": "அன்றாட வாழ்க்கையைப் புதிய கோணத்தில் பார்ப்போம்",
  "en-Instagram": "Short videos on everyday choices",
  "ta-Instagram": "சிந்திக்க வைக்கும் குறும்படங்கள்",
  LinkedIn: "Work, careers and technology",
  X: "Notes and observations",
};

export function HomePage() {
  return (
    <div className="launch" data-page="/">
      <div className="launchBrand">
        <Brand />
        <SiteLink href={linkedInProfile} data-event="social_outbound_click" data-channel="LinkedIn">Get in touch ↗</SiteLink>
      </div>
      <div className="launchIntro">
        <div>
          <h1>Welcome to <em>Think Sriram</em></h1>
          <p className="introLine">A place for people who like to think a little deeper.</p>
          <p>Why do we buy what we buy? Who benefits when AI saves us time? What can ancient wisdom teach us about modern life?</p>
          <p>I explore these questions in English and <span lang="ta">தமிழ்</span>.</p>
          <div className="jumpLinks">
            <a href="#letters">Subscribe</a>
            <a href="#picks">Read &amp; watch ↓</a>
            <a href="#follow">Channels ↓</a>
          </div>
        </div>
        <Image className="launchLogo" src={logo} alt="" priority sizes="(max-width: 540px) 78px, 270px" />
      </div>
      <div className="launchColumns">
      <section aria-labelledby="letters">
        <h2 id="letters">The newsletter</h2>
        <p className="letterIntro">Letters on work, human behaviour and the choices that shape our lives, delivered in English.</p>
        <iframe
          title="Subscribe to Think Sriram on Substack"
          src={new URL("/embed", links.newsletter).href}
          height="320"
          width="480"
        />
        <div className="letterLinks">
          <SiteLink href={links.newsletter} data-event="newsletter_cta_click">Subscribe on Substack ↗</SiteLink>
          <SiteLink href="https://thinksriram.substack.com/archive" data-event="archive_click">Past letters ↗</SiteLink>
        </div>
      </section>
      <nav aria-labelledby="follow">
        <h2 id="follow">Find me here</h2>
        <div className="socialLinks">
          {socialLinks.map(({ platform, label, href, channel }) => (
            <SiteLink key={href} href={href} data-event="social_outbound_click" data-channel={channel}>
              <SocialIcon platform={platform} />
              <span>
                <strong>{platform}</strong>
                <span lang={label === "தமிழ்" ? "ta" : "en"}>{label}</span>
                <small lang={channel.startsWith("ta-") ? "ta" : "en"}>{descriptions[channel]}</small>
              </span>
              <span aria-hidden="true">↗</span>
            </SiteLink>
          ))}
        </div>
      </nav>
      </div>
      <section className="selection" aria-labelledby="picks">
        <h2 id="picks">Start here</h2>
        <div>
          {picks.map(({ title, format, href, summary, channel, art }) => (
            <SiteLink key={href} href={href} lang={channel === "ta-YouTube" ? "ta" : "en"}
              data-event="featured_click" data-channel={channel}>
              <StoryArt art={art} />
              <span className="label">{format} ↗</span>
              <h3>{title}</h3>
              <p>{summary}</p>
            </SiteLink>
          ))}
        </div>
      </section>
      <section className="authorNote" aria-labelledby="author">
        <Image src={notebook} alt="" sizes="(max-width: 760px) 90vw, 440px" />
        <div>
          <h2 id="author">The person behind Think Sriram</h2>
          <p>I’m Sriram Srinivasan. I started Think Sriram because I kept noticing how often we make a decision before we’ve asked the most interesting question.</p>
          <p>In my letters and videos, I take an everyday puzzle, look at the evidence and share what I learn. Sometimes the best clue comes from a completely different field.</p>
          <SiteLink href={linkedInProfile} data-event="social_outbound_click" data-channel="LinkedIn">Connect with me on LinkedIn ↗</SiteLink>
        </div>
      </section>
      <div className="closingLine">Learn. Think. Grow.<span lang="ta">கற்போம். சிந்திப்போம். வளர்வோம்.</span></div>
      <div className="launchCredit">
        <span>© {new Date().getFullYear()} Think Sriram</span>
        <SiteLink href="/privacy">Privacy</SiteLink>
        <SiteLink href="/editorial-standards">Editorial standards</SiteLink>
        <SiteLink href="#main">Back to top ↑</SiteLink>
      </div>
    </div>
  );
}
