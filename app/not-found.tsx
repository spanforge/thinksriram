import { SiteLink } from "./site-link";
export default function Missing() {
  return (
    <div className="wrap section">
      <h1>Page unavailable</h1>
      <p>This address may have been retired.</p>
      <SiteLink href="/search">Search Think Sriram →</SiteLink>
    </div>
  );
}
