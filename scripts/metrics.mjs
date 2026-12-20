import { createInterface } from "node:readline";
const counts = new Map();
for await (const line of createInterface({ input: process.stdin })) {
  try {
    const obj = JSON.parse(line),
      m = obj.message ? JSON.parse(obj.message) : obj;
    if (m.type !== "publication_metric") continue;
    const key = [m.path, m.event, m.channel, m.campaign].join(" ");
    counts.set(key, (counts.get(key) || 0) + 1);
  } catch {}
}
console.table(Object.fromEntries(counts));
