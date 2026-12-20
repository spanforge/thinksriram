import fs from "node:fs";
import { createHash } from "node:crypto";
import { base, catalog, sections, topics } from "../edition/model.ts";
const directory = "exports/edition-" + Date.now();
const records = JSON.parse(fs.readFileSync("edition/records.json", "utf8"));
catalog(records);
const paths = [
  "edition/records.json",
  "edition/model.ts",
  "edition/channels.json",
  "release/previous.json",
  ...new Set(records.map((x) => "edition" + x.art)),
];
const manifest = {
  sections,
  topics,
  author: "Sriram Srinivasan",
  records: records.map((x) => ({
    id: x.id,
    canonical: base + x.section + "/" + x.slug,
    art: x.art,
    rights: x.credit,
  })),
  files: {},
};
for (const path of paths) {
  if (
    !/^(edition\/(media\/[a-z0-9-]+\.(jpg|webp|png)|records.json|model.ts|channels.json)|release\/previous.json)$/.test(
      path,
    )
  )
    throw Error("Invalid export path");
  const bytes = fs.readFileSync(path);
  fs.mkdirSync(directory + "/" + path.slice(0, path.lastIndexOf("/")), {
    recursive: true,
  });
  fs.writeFileSync(directory + "/" + path, bytes);
  manifest.files[path] = createHash("sha256").update(bytes).digest("hex");
}
fs.writeFileSync(
  directory + "/manifest.json",
  JSON.stringify(manifest, null, 2),
);
console.log(directory);
