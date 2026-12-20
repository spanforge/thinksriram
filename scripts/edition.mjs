import { createServer } from "node:http";
import fs from "node:fs";
import { randomUUID } from "node:crypto";
import { importVideo } from "./youtube.mjs";
if (fs.existsSync(".env.local")) process.loadEnvFile(".env.local");
import { sections, topics, catalog, check } from "../edition/model.ts";
const port = Number(process.env.EDITOR_PORT || 4327),
  host = "127.0.0.1:" + port,
  url = "http://" + host,
  file = "edition/records.json",
  drafts = ".studio-drafts/v21.json";
if (process.env.VERCEL || process.env.NODE_ENV === "production")
  throw Error("Local editing only");
fs.mkdirSync(".studio-drafts", { recursive: true });
fs.mkdirSync(".studio-drafts/media", { recursive: true });
const artPath = (art) =>
  fs.existsSync("edition" + art) ? "edition" + art : ".studio-drafts" + art;
fs.mkdirSync("edition/media", { recursive: true });
const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const write = (p, v) => {
  fs.writeFileSync(p + ".new", JSON.stringify(v, null, 2) + "\n");
  fs.renameSync(p + ".new", p);
};
let version = randomUUID();
const load = () => ({
  hasKey: Boolean(process.env.YOUTUBE_API_KEY),
  version,
  sections,
  topics,
  rows: read(file),
  drafts: fs.existsSync(drafts) ? read(drafts) : [],
});
createServer(async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; frame-ancestors 'none'; form-action 'none'",
  );
  if (req.headers.host !== host) {
    res.writeHead(403);
    return res.end();
  }
  try {
    if (req.method === "GET") {
      if (req.url === "/") {
        res.setHeader("Content-Type", "text/html;charset=utf-8");
        return res.end(fs.readFileSync("scripts/editor.html"));
      }
      if (req.url === "/data") return res.end(JSON.stringify(load()));
      if (/^\/media\/[a-z0-9-]+\.(png|webp|jpg)$/.test(req.url))
        return res.end(fs.readFileSync(artPath(req.url)));
    }
    if (
      req.url !== "/data" ||
      req.method !== "POST" ||
      req.headers.origin !== url ||
      req.headers["content-type"] !== "application/json"
    ) {
      res.writeHead(403);
      return res.end();
    }
    let raw = "";
    req.setEncoding("utf8");
    for await (const part of req) {
      raw += part;
      if (raw.length > 500000) throw Error("Submission too large");
    }
    const { record: r, action, revision, editor } = JSON.parse(raw),
      state = load();
    if (revision !== version)
      throw Error("Reload to see changes from another tab.");
    if (action === "import") {
      const { record, image, notices } = await importVideo(r, [
        ...state.rows,
        ...state.drafts,
      ]);
      if (revision !== version)
        throw Error("Another revision was saved. Reload and retry.");
      if (image) fs.writeFileSync(".studio-drafts" + record.art, image);
      write(drafts, [...state.drafts, record]);
      version = randomUUID();
      return res.end(
        JSON.stringify({ ...load(), imported: record.id, notices }),
      );
    }
    const previous = state.rows.find((x) => x.id === r.id),
      draft = state.drafts.find((x) => x.id === r.id);
    if (!["draft", "review", "archive", "approve"].includes(action))
      throw Error("Unknown action");
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.id))
      throw Error("Use a unique lowercase ID.");
    if (
      previous &&
      (previous.section !== r.section ||
        previous.slug !== r.slug ||
        previous.number !== r.number ||
        Date.parse(previous.published) !== Date.parse(r.published))
    )
      throw Error("Preserve original URL, number and publication time.");
    delete r.approvedAt;
    delete r.approvedBy;
    delete r.status;
    const pending = state.drafts.filter((x) => x.id !== r.id);
    if (action === "archive") {
      if (!previous || !editor?.trim())
        throw Error("Select an existing release and name the editor.");
      previous.status = "archived";
      previous.archivedBy = editor;
      previous.archivedAt = new Date().toISOString();
      write(file, state.rows);
    } else if (action === "draft") {
      write(drafts, [...pending, { ...r, status: "draft" }]);
    } else {
      check(r);
      if (!fs.statSync(artPath(r.art)).isFile()) throw Error("Missing artwork");
      if (
        previous &&
        previous.status !== "archived" &&
        (r.corrections.length <= previous.corrections.length ||
          previous.corrections.some(
            (c, i) => JSON.stringify(c) !== JSON.stringify(r.corrections[i]),
          ))
      )
        throw Error("Keep prior corrections and add a dated note.");
      const next = [
        ...state.rows.filter((x) => x.id !== r.id),
        {
          ...r,
          approvedAt: new Date().toISOString(),
          approvedBy: editor?.trim() || "review",
          status:
            Date.parse(r.published) > Date.now()
              ? "scheduled"
              : r.corrections.length
                ? "corrected"
                : "published",
        },
      ];
      catalog(next);
      if (action === "review")
        write(drafts, [...pending, { ...r, status: "review" }]);
      else if (
        action === "approve" &&
        editor?.trim() &&
        draft?.status === "review" &&
        JSON.stringify({ ...r, status: "review" }) === JSON.stringify(draft)
      ) {
        if (!fs.existsSync("edition" + r.art))
          fs.copyFileSync(
            artPath(r.art),
            "edition" + r.art,
            fs.constants.COPYFILE_EXCL,
          );
        write(file, next);
        write(drafts, pending);
      } else
        throw Error(
          "Submit the exact revision for review first, then name the approving editor.",
        );
    }
    version = randomUUID();
    res.end(JSON.stringify(load()));
  } catch (err) {
    res.writeHead(400);
    res.end(err.message);
  }
}).listen(port, "127.0.0.1", () => console.log("Private local editor " + url));
