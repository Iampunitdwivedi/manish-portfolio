// Reads my public GitHub contribution count (last 12 months) before each build
// and saves it to src/data/github.json, which the Built page shows.
// If GitHub can't be reached, the last saved count is kept and the build goes on.
import { writeFile } from "node:fs/promises";

const USER = "shekhawatm";
const FILE = new URL("../src/data/github.json", import.meta.url);

try {
  const res = await fetch(`https://github.com/users/${USER}/contributions`, {
    headers: { "user-agent": "portfolio-build" },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  const match = (await res.text()).match(/([\d,]+)\s+contributions?\s+in the last year/);
  if (!match) throw new Error("count not found on the page");
  const count = Number(match[1].replace(/,/g, ""));
  const data = { user: USER, count, checked: new Date().toISOString().slice(0, 10) };
  await writeFile(FILE, JSON.stringify(data, null, 2) + "\n");
  console.log(`✓ GitHub: ${count} contributions in the last year`);
} catch (err) {
  console.warn(`! GitHub count not refreshed (${err.message}); keeping the last saved count.`);
}
