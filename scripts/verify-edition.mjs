import fs from "node:fs";
import { catalog } from "../edition/model.ts";
const rows = JSON.parse(fs.readFileSync("edition/records.json", "utf8"));
const all = catalog(rows, Infinity);
for (const r of rows) {
  if (r.status !== "archived" && !all.some((x) => x.id === r.id))
    throw Error("Unapproved release record");
  if (
    !/^\/media\/[a-z0-9-]+\.(png|webp|jpg)$/.test(r.art) ||
    !fs.statSync("edition" + r.art).size
  )
    throw Error("Missing original artwork");
}
if (
  process.env.VERCEL_ENV === "production" &&
  process.env.RELAUNCH_APPROVED !== "true"
)
  throw Error("Founder release approval required before production.");
console.log(all.length + " approved records, including scheduled releases");
