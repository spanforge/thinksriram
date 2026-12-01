'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function AiEconomicsNavigation({ destinations }: { destinations: [string, string][] }) {
  const path = usePathname();
  if (destinations.length < 2) return null;
  return <nav className="aie-subnav" aria-label="AI Economics">
    {destinations.map(([label, href], index) => {
      const active = path === href || (index > 0 && path.startsWith(href + '/'));
      return <Link key={href} href={href} aria-current={active ? (path === href ? 'page' : 'location') : undefined}>{label}</Link>;
    })}
  </nav>;
}
