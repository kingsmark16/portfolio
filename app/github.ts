export type History = { start: string; counts: number[] };
export type Day = { date: string; count: number; weekday: number };

const dayMs = 86400000;
const iso = (time: number) => new Date(time).toISOString().slice(0, 10);
const weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export const formatDate = (date: string) => dateFormat.format(new Date(date));
export const todayInManila = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Manila" }).format(new Date());

async function request(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`GitHub data unavailable (${response.status})`);
  return response.json();
}

export async function loadHistory(login: string, signal: AbortSignal): Promise<History> {
  const data = await request(`https://github-contributions-api.jogruber.de/v4/${login}`, signal);
  if (!Array.isArray(data?.contributions)) throw new Error("Missing contributions");

  // The feed returns years in reverse order and pads the current year through December.
  const today = todayInManila();
  const days = data.contributions
    .filter((day: Day) => day.date <= today)
    .sort((a: Day, b: Day) => a.date.localeCompare(b.date));
  if (!days.length) throw new Error("Empty contribution history");
  const start = days[0].date;
  const first = Date.parse(start);
  const counts = days.map((day: Day, i: number) => {
    // A missing or duplicate date would otherwise shift the entire calendar and streaks.
    if (day.date !== iso(first + i * dayMs) || !Number.isSafeInteger(day.count) || day.count < 0) {
      throw new Error("Invalid contribution history");
    }
    return day.count;
  });
  return { start, counts };
}

type Cache = Record<number, { pushed: string; sizes: Record<string, number> }>;

export async function loadRepositories(login: string, signal: AbortSignal, saved: Cache = {}) {
  const languages = new Map<string, number>();
  const ids = new Set<number>();
  const pending: { id: number; pushed: string; name: string }[] = [];
  let stars = 0;
  for (let page = 1; ; page++) {
    const repos = await request(
      `https://api.github.com/users/${login}/repos?type=owner&per_page=100&sort=full_name&page=${page}`, signal,
    );
    if (!Array.isArray(repos)) throw new Error("Missing public repositories");
    for (const repo of repos) {
      if (repo.private !== false || !Number.isSafeInteger(repo.id) || ids.has(repo.id) ||
          typeof repo.fork !== "boolean" || !Number.isSafeInteger(repo.stargazers_count) ||
          typeof repo.name !== "string") throw new Error("Invalid repository data");
      ids.add(repo.id);
      if (repo.fork) continue;
      stars += repo.stargazers_count;
      pending.push({ id: repo.id, pushed: repo.pushed_at, name: repo.name });
    }
    if (repos.length < 100) break;
  }

  const key = "github-languages-v1-" + login;
  let cache: Cache = {};
  if (typeof window !== "undefined") {
    try { cache = JSON.parse(localStorage.getItem(key) ?? "{}") ?? {}; }
    catch { /* Storage may be disabled. */ }
  }
  const next: Cache = {};
  // Limit concurrent requests and reuse unchanged repositories on subsequent visits.
  async function collect() {
    for (let repo = pending.pop(); repo; repo = pending.pop()) {
      const cached = cache[repo.id] ?? saved[repo.id];
      const sizes = cached && cached.pushed === repo.pushed ? cached.sizes :
        await request(`https://api.github.com/repos/${login}/${encodeURIComponent(repo.name)}/languages`, signal);
      if (!sizes || typeof sizes !== "object" || Array.isArray(sizes)) throw new Error("Missing languages");
      for (const [name, bytes] of Object.entries(sizes)) {
        if (typeof bytes !== "number" || !Number.isSafeInteger(bytes) || bytes < 0) throw new Error("Invalid language size");
        if (bytes) languages.set(name, (languages.get(name) ?? 0) + bytes);
      }
      next[repo.id] = { pushed: repo.pushed, sizes };
    }
  }
  await Promise.all(Array.from({ length: 4 }, collect));
  if (typeof window !== "undefined") {
    try { localStorage.setItem(key, JSON.stringify(next)); }
    catch { /* The chart also works without persistent storage. */ }
  }
  return {
    stars, cache: next,
    languages: [...languages].sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
      .map(([name, bytes]) => ({ name, bytes })),
  };
}

export function historyEnd(history: History) {
  return iso(Date.parse(history.start) + (history.counts.length - 1) * dayMs);
}

export function activityFor(history: History, period: string) {
  const last = historyEnd(history);
  const pastYear = period === "last";
  // Match GitHub's inclusive past-year range, keeping its two partial months separate.
  const [year, month, day] = last.split("-").map(Number);
  const from = pastYear ? Date.UTC(year - 1, month - 1, day) : Date.parse(`${period}-01-01`);
  const start = Math.max(Date.parse(history.start), from);
  const end = Math.min(Date.parse(last), pastYear ? Infinity : Date.parse(`${period}-12-31`));
  const offset = (start - Date.parse(history.start)) / dayMs;
  const days: Day[] = [];
  const weekdays = weekdayNames.map(label => ({ label, count: 0 }));
  const months = new Map<string, number>();
  let total = 0, active = 0, streak = 0, longest = 0;
  let peak: Day | undefined;

  for (let time = start; time <= end; time += dayMs) {
    const date = iso(time);
    const weekday = new Date(time).getUTCDay();
    const count = history.counts[offset + days.length];
    const day = { date, count, weekday };
    days.push(day);
    total += count;
    weekdays[weekday].count += count;
    const month = date.slice(0, 7);
    months.set(month, (months.get(month) ?? 0) + count);
    if (count) {
      active++;
      streak++;
      longest = Math.max(longest, streak);
      if (!peak || count > peak.count) peak = day;
    } else {
      streak = 0;
    }
  }
  return {
    days, total, active, longest, peak, weekdays,
    months: [...months].map(([month, count]) => ({ label: monthFormat.format(new Date(month + "-01")), count })),
  };
}
