import { SiteLink } from "./site-link";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/noto-sans-tamil";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./style.css";
import { Navigation, Metrics } from "./interactive";
import { base } from "../edition/model";
import { Channels, Brand, contact } from "./shared";
export const metadata = {
  metadataBase: new URL(base),
  title: { default: "Think Sriram", template: "%s | Think Sriram" },
  robots:
    process.env.SITE_ENV === "staging" || process.env.VERCEL_ENV === "preview"
      ? { index: false, follow: false }
      : undefined,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <span id="new-tab-notice" hidden>Opens in a new tab or window</span>
        <SiteLink className="skip" href="#main">
          Skip to content
        </SiteLink>
        <header id="top">
          <div className="wrap bar">
            <Brand />
            <Navigation />
          </div>
        </header>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap grid">
            <div>
              <Brand />
              <p>
                Sriram Srinivasan founded Think Sriram to explore the questions
                behind everyday choices, in English and Tamil.
              </p>
              <small>© {new Date().getFullYear()} Think Sriram</small>
            </div>
            <nav aria-label="Explore">
              <strong>Explore</strong>
              <SiteLink href="/english">English</SiteLink>
              <SiteLink href="/tamil" lang="ta">தமிழ்</SiteLink>
              <SiteLink href="/beyond-the-visible">Beyond the Visible</SiteLink>
              <SiteLink href="/topics">Topics</SiteLink>
              <SiteLink href="/search">Search</SiteLink>
            </nav>
            <nav aria-label="Footer">
              <strong>Publication</strong>
              {Object.entries({
                "/about": "About",
                "/editorial-standards": "Editorial standards",
                "/privacy": "Privacy",
                "/subscribe": "Subscribe",
                [contact]: "Contact",
              }).map(([url, name]) => (
                <SiteLink key={url} href={url}>
                  {name}
                </SiteLink>
              ))}
            </nav>
            <div>
              <Channels lang="en" />
              <Channels lang="ta" />
              <SiteLink href="#top">Back to top ↑</SiteLink>
            </div>
          </div>
        </footer>
        <Metrics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Think Sriram",
              url: base,
              founder: { "@type": "Person", name: "Sriram Srinivasan" },
            }),
          }}
        />
      </body>
    </html>
  );
}
