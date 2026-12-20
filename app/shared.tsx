import { SiteLink } from "./site-link";
import links from "../edition/channels.json";
export const contact = "mailto:" + links.contact;
export function Brand() {
  return (
    <SiteLink href="/" className="brand">
      Think Sriram<span>Learn. Think. Grow.</span>
    </SiteLink>
  );
}
export function Channels({
  lang,
  detail = false,
}: {
  lang: string;
  detail?: boolean;
}) {
  const ta = lang === "ta";
  return (
    <div className="channels">
      <strong lang={lang}>{ta ? "தமிழ்" : "English"}</strong>
      {Object.entries(ta ? links.tamil : links.english).map(([label, url]) =>
        url ? (
          <SiteLink
            key={label}
            data-event="social_outbound_click"
            data-channel={lang + "-" + label}
            href={url}
          >
            {label} ↗
          </SiteLink>
        ) : detail ? (
          <span key={label}>Instagram link pending verification</span>
        ) : null,
      )}
    </div>
  );
}
export function Newsletter() {
  return (
    <section className="newsletter">
      <div className="wrap row">
        <div>
          <div className="label">Beyond the Visible · English newsletter</div>
          <h2>Stay curious.</h2>
          <p>
            Read Sriram’s letters on the economics of AI and what changes at
            work, delivered to your inbox.
          </p>
        </div>
        <SubscribeLink />
      </div>
    </section>
  );
}

export function SubscribeLink() {
  return (
    <SiteLink className="button" data-event="newsletter_cta_click"
      href={links.newsletter + "?utm_source=thinksriram&utm_medium=website&utm_campaign=beyond_the_visible"}>
      Subscribe on Substack ↗
    </SiteLink>
  );
}
