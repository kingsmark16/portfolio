"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight, CodeXml, CalendarDays, ChartColumn, ChevronDown,
  Flame, GitCommitHorizontal, RefreshCw, Star, Zap, ZapOff,
} from "lucide-react";
import { activityFor, formatDate, historyEnd, loadHistory, loadRepositories } from "../github";
import snapshot from "../github-snapshot.json";
import { siteConfig } from "../site-config";
import AnimatedCount from "./AnimatedCount";
import ContributionGarden from "./ContributionGarden";
import styles from "./GitHubActivity.module.css";

const profile = siteConfig.socialLinks.github;
const login = new URL(profile).pathname.slice(1);
type Status = "saved" | "ready" | "error";

function useGitHubData<T>(load: (user: string, signal: AbortSignal) => Promise<T>, initial: T) {
  const [data, setData] = useState(initial);
  const [status, setStatus] = useState<Status>("saved");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    let active = true;
    load(login, controller.signal)
      .then(result => {
        if (!active) return;
        setData(result);
        setStatus("ready");
      })
      .catch(() => { if (active) setStatus("error"); })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [load, attempt]);

  function retry() {
    setStatus("saved");
    setAttempt(value => value + 1);
  }
  return { data, status, retry };
}

function SourceStatus({ label, status, retry }: { label: string; status: Status; retry: () => void }) {
  if (status === "ready") return null;
  return (
    <p role="status" className={styles.notice}>
      {status === "error" && "Update unavailable. "}{label} saved {formatDate(snapshot.asOf)}.
      {status === "error" && (
        <button type="button" onClick={retry} aria-label={`Retry ${label.toLowerCase()}`}>
          <RefreshCw aria-hidden="true" /> Retry
        </button>
      )}
    </p>
  );
}

function Rhythm({ activity }: { activity: ReturnType<typeof activityFor> }) {
  const [monthly, setMonthly] = useState(true);
  const series = monthly ? activity.months : activity.weekdays;
  const high = Math.max(...series.map(item => item.count));
  const best = series.find(item => item.count === high);
  return (
    <article className={styles.panel}>
      <div className={styles.panelHead}>
        <h3><ChartColumn aria-hidden="true" />Activity rhythm</h3>
        <div className={styles.switch} role="group" aria-label="Group contributions by">
          <button type="button" aria-pressed={monthly} onClick={() => setMonthly(true)}>Month</button>
          <button type="button" aria-pressed={!monthly} onClick={() => setMonthly(false)}>Weekday</button>
        </div>
      </div>
      <p className={styles.note}>
        {best && high ? <>Most active {monthly ? "month" : "weekday"} · <strong>{best.label}</strong> ({high})</>
          : "No contributions in this period."}
      </p>
      <ul className={styles.bars} aria-label={monthly ? "Contributions by month" : "Contributions by weekday"}>
        {series.map(({ label, count }) => (
          <li key={label} data-peak={high > 0 && count === high} title={`${label} · ${count}`}>
            <span className="count-accessible">{label}, {count} contributions</span>
            <div aria-hidden="true">
              <span>{count}</span>
              <i style={{ height: count ? `max(2px, ${count / high * 100}%)` : 0 }} />
            </div>
            <span aria-hidden="true">{label[0]}<span>{label.slice(1, 3)}</span></span>
          </li>
        ))}
      </ul>
    </article>
  );
}

const colors = ["#5faeff", "#ffdc71", "#fa9563", "#ff8295", "#b898ff", "#55e8b5", "#e4b595",
  "#ed95ed", "#7adce9", "#b7dc75", "#8794ff", "#e49baf", "#bdc7ce", "#dba455", "#61b398"];

function loadLanguages(user: string, signal: AbortSignal) {
  return loadRepositories(user, signal, snapshot.repositories.cache);
}

function Languages() {
  const source = useGitHubData(loadLanguages, snapshot.repositories);
  const { stars, languages } = source.data;
  const total = languages.reduce((sum, item) => sum + item.bytes, 0);
  return (
    <article className={styles.panel}>
      <div className={styles.panelHead}>
        <h3>
          <a href={`${profile}?tab=repositories`} target="_blank" rel="noreferrer">
            <CodeXml aria-hidden="true" />Language usage
            <ArrowUpRight aria-hidden="true" />
          </a>
        </h3>
        <span className={styles.stars}><Star aria-hidden="true" />{stars} {stars === 1 ? "star" : "stars"}</span>
      </div>
      <p className={styles.note}>
        {total ? "Share of code by bytes across original public repositories" : "No language data reported."}
      </p>
      {total > 0 && (
        <>
          <div className={styles.ribbon} aria-hidden="true">
            {languages.map(({ name, bytes }, index) => (
              <i key={name} style={{ flex: bytes, background: colors[index % colors.length] }} />
            ))}
          </div>
          <ul className={styles.languages} aria-label="Language percentages by code size">
            {languages.map(({ name, bytes }, index) => (
              <li key={name}>
                <i style={{ background: colors[index % colors.length] }} />
                {name} <strong>{(bytes / total * 100).toFixed(2)}%</strong>
              </li>
            ))}
          </ul>
        </>
      )}
      <SourceStatus label="Languages" {...source} />
    </article>
  );
}

export default function GitHubActivity() {
  const history = useGitHubData(loadHistory, snapshot.history);
  const [period, setPeriod] = useState("last");
  const [lightning, setLightning] = useState(true);
  const latest = Number(historyEnd(history.data).slice(0, 4));
  const first = Number(history.data.start.slice(0, 4));
  const years = Array.from({ length: latest - first + 1 }, (_, i) => String(latest - i));
  const range = years.includes(period) ? period : "last";
  const activity = useMemo(() => activityFor(history.data, range), [history.data, range]);
  const { days, total, active, longest, peak } = activity;
  const stats = [
    { label: "Contributions", value: total, icon: GitCommitHorizontal },
    { label: "Active days", value: active, icon: CalendarDays },
    { label: "Longest streak", value: longest, icon: Flame },
  ];

  return (
    <section className={`section ${styles.section}`} id="github" aria-labelledby="github-title">
      <div className={styles.inner}>
        <div className={styles.header} data-github-reveal>
          <h2 id="github-title">
            <svg viewBox="0 0 20 20" aria-hidden="true" shapeRendering="crispEdges">
              <path fill="#985c3f" d="M2 16h3v-2h10v2h3v2H2z" />
              <path fill="#ffbf78" d="M5 14h10v2H5zm-3 2h3v1H2z" />
              <path fill="#19b683" d="M9 15V10H4V9H2V7H1V3h5v1h2v2h2v2h1V5h2V3h2V2h5v5h-2v2h-2v1h-5v5z" />
              <path fill="currentColor" d="M1 3h5v1h2v2h2v3H7V7H4V6H1zm10 6V5h2V3h2V2h5v3h-4v1h-2v2h-2v1z" />
              <path fill="#dcffa0" d="M1 3h5v1H1zm14-1h5v1h-5zm-2 1h2v1h-2z" />
            </svg>
            <span>GitHub <em>Garden</em></span>
          </h2>
          <a href={profile} target="_blank" rel="noreferrer" aria-label={`@${login} on GitHub`}>
            <Image src="/github.png" alt="" width={21} height={21} />@{login}<ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className={styles.garden} data-github-reveal>
          <div className={styles.summary}>
            <Image className={styles.art} src="/github-rooftop.webp" alt="" width={2022} height={778} />
            <button
              type="button"
              className={styles.lightning}
              aria-label="Animate contribution tiles"
              aria-pressed={lightning}
              title={lightning ? "Pause tile lightning" : "Play tile lightning"}
              onClick={() => setLightning(value => !value)}
            >
              {lightning ? <Zap aria-hidden="true" fill="currentColor" /> : <ZapOff aria-hidden="true" />}
            </button>
            <div className={styles.period}>
              <label>
                <select aria-label="Contribution period" value={range} onChange={event => setPeriod(event.target.value)}>
                  <option value="last">Past year</option>
                  {years.map(year => <option key={year}>{year}</option>)}
                </select>
                <ChevronDown aria-hidden="true" />
              </label>
              <span>{formatDate(days[0].date)} – {formatDate(days[days.length - 1].date)}</span>
            </div>
            <dl className={styles.stats}>
              {stats.map(({ label, value, icon: Icon }) => (
                <div key={label}>
                  <dt><Icon aria-hidden="true" /> {label}</dt>
                  <dd><AnimatedCount value={value} />{label === "Longest streak" && <small> {value === 1 ? "day" : "days"}</small>}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ContributionGarden key={range} days={days} peak={peak} lightning={lightning} />
          <SourceStatus label="Contributions" {...history} />
        </div>
        <div className={styles.insights} data-github-reveal>
          <Rhythm activity={activity} />
          <Languages />
        </div>
        <p className={styles.source}>
          <a href="https://github.com/grubersjoe/github-contributions-api" target="_blank" rel="noreferrer">Contribution history</a>
          {" "}follows GitHub profile visibility. Language usage and stars exclude forks and are independent of the selected period.
        </p>
      </div>
    </section>
  );
}
