import { publicPaths } from "../edition/site";
import { base } from "../edition/model";
export const dynamic = "force-dynamic";
export default function sitemap() {
  return publicPaths.map((path) => ({ url: base + path }));
}
