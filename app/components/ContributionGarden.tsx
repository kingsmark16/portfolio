"use client";

import { memo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Trophy } from "lucide-react";
import { formatDate, type Day } from "../github";
import styles from "./GitHubActivity.module.css";

gsap.registerPlugin(useGSAP);

const stages = ["None", "1–4", "5–9", "10–19", "20+"];
const stage = (count: number) => count >= 20 ? 4 : count >= 10 ? 3 : count >= 5 ? 2 : count ? 1 : 0;
const describe = (count: number) => count === 1 ? "1 contribution" : `${count} contributions`;

type CalendarProps = {
  days: Day[];
  lightning: boolean;
  chosen: Day;
  setPreview: (day?: Day) => void;
  setSelected: (date: string) => void;
};

// Hover changes the readout without rebuilding a year of buttons.
const Calendar = memo(function Calendar({ days, lightning, chosen, setPreview, setSelected }: CalendarProps) {
  const grid = useRef<HTMLDivElement>(null);
  const start = days[0].weekday;
  const weekCount = Math.ceil((start + days.length) / 7);

  useGSAP(() => {
    const root = grid.current;
    if (!root || !lightning) return;
    const media = gsap.matchMedia();
    media.add("screen and (prefers-reduced-motion: no-preference)", () => {
      // Follow calendar order even when the weeks wrap into two or three rows.
      const weeks = Array.from(root.children, week => week.querySelectorAll("button"));
      const clear = () => root.querySelectorAll<HTMLElement>("[data-charge]").forEach(tile => {
        delete tile.dataset.charge;
      });
      const sweep = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 3 });
      let row = 3, direction = 1;
      weeks.forEach((tiles, week) => {
        sweep.call(() => {
          if (row === 0 || row === 6 || Math.random() < 0.38) direction *= -1;
          row += direction;
          tiles.forEach((tile, index) => {
            const weekday = index + (week === 0 ? start : 0);
            const distance = Math.abs(weekday - row);
            tile.dataset.charge = distance === 0 ? "bolt" : distance === 1 ? "glow" : "haze";
          });
        }, [], 0.2 + week * 0.045);
      });
      sweep.call(clear, [], "+=0.85");

      const observer = new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio >= 0.1) {
          clear();
          sweep.restart();
        } else {
          sweep.pause();
          clear();
        }
      }, { threshold: 0.1 });
      observer.observe(root);
      return () => {
        observer.disconnect();
        clear();
      };
    });
    return () => media.revert();
  }, { scope: grid, dependencies: [lightning, days[0].date, days.length], revertOnUpdate: true });

  // Keep a single tab stop. Up and down move by day, left and right by week.
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const moves: Record<string, number> = {
      ArrowUp: index - 1, ArrowDown: index + 1, ArrowLeft: index - 7, ArrowRight: index + 7,
      Home: 0, End: days.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const day = days[moves[event.key]];
    if (!day) return;
    setPreview(undefined);
    setSelected(day.date);
    document.getElementById(`contribution-${day.date}`)?.focus();
  }

  return (
    <div ref={grid} className={styles.weeks} role="group" aria-label="Daily contributions" aria-describedby="garden-help"
      style={{ "--weeks": Math.max(53, weekCount) } as CSSProperties}
      onPointerLeave={() => setPreview(undefined)}>
      {Array.from({ length: weekCount }, (_, index) => {
        const first = index * 7 - start;
        const week = days.slice(Math.max(0, first), first + 7);
        const month = week.find(day => day.date.endsWith("-01")) ??
          (index === 0 && days[13 - start]?.date.slice(0, 7) === days[0].date.slice(0, 7) ? days[0] : undefined);
        return (
          <div key={index} className={styles.week}>
            <span className={styles.month} aria-hidden="true">{month && formatDate(month.date).slice(0, 3)}</span>
            {(index === 0 || index === 18 || index === 27 || index === 36) && (
              <div className={styles.axis} aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div>
            )}
            {week.map(day => (
              <button
                type="button"
                key={day.date}
                id={`contribution-${day.date}`}
                className={styles.plot}
                data-level={stage(day.count)}
                style={{ gridRow: day.weekday + 2 }}
                aria-label={`${formatDate(day.date)}, ${describe(day.count)}`}
                aria-pressed={day === chosen}
                tabIndex={day === chosen ? 0 : -1}
                onPointerEnter={event => { if (event.pointerType === "mouse") setPreview(day); }}
                onClick={() => setSelected(day.date)}
                onKeyDown={event => navigate(event, first + day.weekday)}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
});

export default function ContributionGarden({ days, peak, lightning }: { days: Day[]; peak?: Day; lightning: boolean }) {
  const [selected, setSelected] = useState("");
  const [preview, setPreview] = useState<Day>();
  const chosen = days.find(day => day.date === selected) ?? peak ?? days[days.length - 1];
  const current = preview ?? chosen;

  return (
    <div className={styles.calendar}>
      <p id="garden-help" className="count-accessible">
        Each plant represents one day. Use up and down for one day, left and right for one week, or choose a date below.
      </p>
      <Calendar days={days} lightning={lightning} chosen={chosen} setPreview={setPreview} setSelected={setSelected} />
      <div className={styles.details}>
        <div className={styles.inspect}>
          <input type="date" aria-label="Explore a contribution date" value={current.date}
            min={days[0].date} max={days[days.length - 1].date}
            onChange={event => { setPreview(undefined); setSelected(event.target.value); }} />
          <strong aria-live="polite">
            <span className={styles.staticDate}>{formatDate(current.date)} · </span>
            {describe(current.count)}
          </strong>
          {peak && (
            <button type="button" className={styles.peak} onClick={() => { setPreview(undefined); setSelected(peak.date); }}
              title={`${formatDate(peak.date)} · ${describe(peak.count)}`}>
              <Trophy aria-hidden="true" />{peak.date === current.date ? "Busiest day" : "Jump to peak"}
            </button>
          )}
        </div>
        <div className={styles.legend} aria-label="Contributions per day">
          Less
          {stages.map((label, index) => (
            <i key={label} className={styles.plot} data-level={index} title={`${label} contributions`} />
          ))}
          More
        </div>
      </div>
    </div>
  );
}
