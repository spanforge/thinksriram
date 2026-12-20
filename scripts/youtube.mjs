import { videoId, instagramId, sections } from "../edition/model.ts";
import { createHash } from "node:crypto";

function duration(value) {
  const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(value);
  if (!m) return "";
  const seconds =
    Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0);
  if (!seconds) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return (
    (seconds >= 3600 ? Math.floor(seconds / 3600) + ":" : "") +
    pad(Math.floor(seconds / 60) % 60) +
    ":" +
    pad(seconds % 60)
  );
}

async function request(url, fetcher) {
  const response = await fetcher(url, {
    redirect: "error",
    signal: AbortSignal.timeout(9000),
  });
  if (!response.ok) throw Error("YouTube returned HTTP " + response.status);
  return response;
}

export async function importVideo(
  { section, video, instagram },
  existing,
  fetcher = fetch,
  key = process.env.YOUTUBE_API_KEY,
) {
  const show = sections.find(
    (s) => s.path === section && s.format !== "Article",
  );
  const id = videoId(video),
    reel = instagramId(instagram);
  if (!show || !id)
    throw Error("Choose a video series and enter a valid YouTube URL.");
  if (instagram && !reel) throw Error("Check the Instagram reel URL.");
  const duplicate = existing.find(
    (x) =>
      videoId(x.video) === id || (reel && instagramId(x.instagram) === reel),
  );
  if (duplicate)
    throw Error("Already saved as " + duplicate.id + ". Open that revision.");
  const uid =
    "yt-" + createHash("sha256").update(id).digest("hex").slice(0, 16);
  if (existing.some((x) => x.id === uid)) throw Error("ID already exists.");
  const url = "https://www.youtube.com/watch?v=" + id;
  const notices = [];
  let title,
    author,
    published = "",
    length = "";
  if (key) {
    try {
      const response = await request(
        "https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails&id=" +
          id +
          "&key=" +
          encodeURIComponent(key),
        fetcher,
      );
      const item = (await response.json()).items?.[0];
      if (!item?.snippet) throw Error();
      title = item.snippet.title;
      author = item.snippet.channelTitle;
      published = item.snippet.publishedAt || "";
      length = duration(item.contentDetails?.duration);
    } catch {
      notices.push("Data API unavailable. Check the key and quota.");
    }
  }
  if (!title) {
    try {
      const response = await request(
        "https://www.youtube.com/oembed?format=json&url=" +
          encodeURIComponent(url),
        fetcher,
      );
      const meta = await response.json();
      title = meta.title;
      author = meta.author_name;
    } catch {
      throw Error(
        "Cannot read this public video. Check its visibility or network, then retry or enter manually.",
      );
    }
  }
  if (typeof title !== "string" || !title.trim())
    throw Error("Missing YouTube title.");
  if (!length || !published)
    notices.push(
      "Enter the original duration and IST publication time where missing.",
    );
  let image;
  for (const size of ["maxresdefault", "hqdefault"]) {
    try {
      const response = await request(
        "https://i.ytimg.com/vi/" + id + "/" + size + ".jpg",
        fetcher,
      );
      if (!response.headers.get("content-type")?.startsWith("image/jpeg"))
        continue;
      const bytes = Buffer.from(await response.arrayBuffer());
      if (
        bytes.length > 5000000 ||
        bytes.length < 100 ||
        bytes[0] !== 255 ||
        bytes[1] !== 216
      )
        continue;
      image = bytes;
      break;
    } catch {}
  }
  if (!image)
    notices.push("Thumbnail unavailable. Supply original artwork manually.");
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 65)
    .replace(/^-|-$/g, "");
  const record = {
    id: uid,
    slug: slug ? slug + "-" + uid.slice(-6) : uid,
    section,
    video: url,
    instagram: reel ? "https://www.instagram.com/reel/" + reel + "/" : "",
    title,
    number: "",
    duration: length,
    published,
    art: image ? "/media/" + uid + ".jpg" : "",
    credit: author || "",
    alt: "",
    tags: [],
    sources: [],
    corrections: [],
    status: "draft",
  };
  return { record, image, notices };
}
