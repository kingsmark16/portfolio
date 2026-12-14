// Optional refresh for the static export's offline fallback. Run with Node 22.18+.
import { writeFile } from "node:fs/promises";
import { loadHistory, loadRepositories, todayInManila } from "../app/github.ts";
import { siteConfig } from "../app/site-config.ts";

const login = new URL(siteConfig.socialLinks.github).pathname.slice(1);
const signal = AbortSignal.timeout(30000);
const [history, repositories] = await Promise.all([
  loadHistory(login, signal),
  loadRepositories(login, signal),
]);
const snapshot = { asOf: todayInManila(), history, repositories };
await writeFile(new URL("../app/github-snapshot.json", import.meta.url), JSON.stringify(snapshot) + "\n");
