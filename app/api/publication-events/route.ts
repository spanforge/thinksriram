import { NextRequest } from "next/server";
import { live, pages } from "../../../edition/site";
import { shows } from "../../../edition/model";
export async function POST(req: NextRequest) {
  if (process.env.NEXT_PUBLIC_PUBLICATION_ANALYTICS !== "true")
    return new Response(null, { status: 204 });
  const host = req.headers.get("host") || "";
  const scheme = /^(127\.0\.0\.1|localhost)(:\d+)?$/.test(host)
    ? req.nextUrl.protocol
    : "https:";
  if (req.headers.get("origin") !== scheme + "//" + host)
    return new Response(null, { status: 403 });
  try {
    const raw = await req.text();
    if (raw.length > 512) throw Error();
    const { event, path, campaign, channel } = JSON.parse(raw);
    const r = live().find((x) => x.path === path),
      s = r?.show || shows.find((x) => x.path === path);
    if (
      typeof path !== "string" ||
      (!Object.hasOwn(pages, path) && !r) ||
      ![
        "session_start",
        "engaged_session",
        "page_view",
        "engaged_view",
        "return_visit",
        "show_view",
        "content_open",
        "related_content_click",
        "social_outbound_click",
        "newsletter_cta_click",
        "featured_click",
        "archive_click",
        "video_embed_load",
      ].includes(event) ||
      !["", "english", "tamil", "beyond_the_visible"].includes(campaign) ||
      typeof channel !== "string" ||
      (channel && !/^((en|ta)-(Instagram|YouTube)|LinkedIn|X|Substack)$/.test(channel))
    )
      throw Error();
    console.info(
      JSON.stringify({
        type: "publication_metric",
        event,
        path,
        campaign,
        channel,
        id: r?.id,
        show: s?.path,
        language: s?.lang ?? (path === "/tamil" ? "ta" : "en"),
      }),
    );
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 400 });
  }
}
