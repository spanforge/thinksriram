import type { ComponentPropsWithoutRef } from "react";

export function SiteLink({ href, ...props }: ComponentPropsWithoutRef<"a">) {
  if (!href || href.startsWith("#")) return <a href={href} {...props} />;
  return <a href={href} {...props} aria-describedby="new-tab-notice" target="_blank" rel="noopener" />;
}
