import { test } from "node:test";
import assert from "node:assert/strict";
import {
  sections,
  catalog,
  related,
  matches,
  check,
} from "../edition/model.ts";
const record = {
  section: sections[3].path,
  slug: "test",
  id: "test",
  number: "7",
  published: "2025-01-01T19:00:00+05:30",
  duration: "1:08",
  video: "https://youtu.be/abcdefghijk",
  art: "/media/test.png",
  alt: "test",
  credit: "test",
  title: "கோணம்",
  summary: "test",
  body: "test",
  sources: [],
  opinion: true,
  corrections: [],
  tags: ["careers"],
  status: "published",
  approvedBy: "test",
  approvedAt: "2026-01-01T00:00Z",
};
test("Tamil normalization and lifecycle", () => {
  assert(matches(record.title.normalize("NFD"), record.title));
  for (const status of ["draft", "review", "archived"])
    assert.equal(catalog([{ ...record, status }]).length, 0);
  assert.equal(catalog([{ ...record, approvedBy: "" }]).length, 0);
  const time = Date.parse(record.published);
  assert.equal(
    catalog([{ ...record, status: "scheduled" }], time - 1).length,
    0,
  );
  assert.equal(catalog([{ ...record, status: "scheduled" }], time).length, 1);
  assert.equal(
    catalog([{ ...record, status: "corrected", title: "updated" }])[0].title,
    "updated",
  );
});
test("reject bad inputs, duplicate identity and unsourced claims", () => {
  for (const change of [
    { video: "https://example.org" },
    { body: "" },
    { opinion: false },
    { tags: ["foo"] },
    { duration: "0:00" },
    { published: "2026-02-30T00:00:00Z" },
    { art: "/images/old.jpg" },
  ])
    assert.throws(() => check({ ...record, ...change }));
  assert.throws(() => catalog([record, record]));
});
test("related stories exclude self and prefer language", () => {
  const records = [
    record,
    { ...record, section: sections[6].path, id: "en" },
    {
      ...record,
      id: "ta",
      slug: "two",
      number: "8",
      video: "https://youtu.be/lmnopqrstuv",
    },
  ];
  const all = catalog(JSON.parse(JSON.stringify(records)));
  assert.deepEqual(
    related(all[0], all).map((x) => x.id),
    ["ta", "en"],
  );
});
import { importVideo } from "./youtube.mjs";
test("YouTube import keeps Instagram links clean and drafts private", async () => {
  const input = { section: sections[1].path, video: "https://youtu.be/abcdefghijk", instagram: "https://www.instagram.com/reel/abc123/?igsh=test" };
  const mock = async url => url.includes("googleapis.com")
    ? Response.json({items:[{snippet:{title:"Test",channelTitle:"Channel",publishedAt:"2025-01-01T00:00:00Z"},contentDetails:{duration:"PT1H2M3S"}}]})
    : new Response(null,{status:404});
  const {record:r}=await importVideo(input,[],mock,"test-key");
  assert.equal(r.duration,"1:02:03");
  assert.equal(r.instagram,"https://www.instagram.com/reel/abc123/");
  assert.equal(r.art,"");
  assert.deepEqual(catalog([r]),[]);
  await assert.rejects(importVideo({...input,video:"https://youtube.com/shorts/abcdefghijk"},[r],mock),/Already saved/);
  await assert.rejects(importVideo({...input,instagram:"https://example.org/reel/abc123/"},[],mock),/Instagram/);
});
