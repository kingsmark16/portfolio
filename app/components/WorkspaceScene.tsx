"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import styles from "./WorkspaceScene.module.css";

export default function WorkspaceScene() {
  const [day, setDay] = useState(false);
  const toggleLabel = day ? "Switch illustration to night" : "Switch illustration to day";

  return (
    <div className={styles.scene} data-day={day}>
      <svg viewBox="0 0 760 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="studio-sky" x2="0" y2="1">
            <stop stopColor="var(--zenith)" />
            <stop offset=".55" stopColor="var(--horizon)" />
            <stop offset=".75" stopColor="var(--sunlight)" />
          </linearGradient>
          <radialGradient id="studio-glow">
            <stop stopColor="var(--sunlight)" stopOpacity=".44"/>
            <stop offset="1" stopColor="var(--sunlight)" stopOpacity="0"/>
          </radialGradient>
          <linearGradient id="studio-water" x2="0" y2="1">
            <stop stopColor="var(--horizon)" /><stop offset="1" stopColor="#0a3037" />
          </linearGradient>
          <linearGradient id="studio-lid" x2="1" y2="1">
            <stop stopColor="#14383c"/><stop offset="1" stopColor="#061b23"/>
          </linearGradient>
          <path id="studio-pine" d="M0 0l-7 18 4-1-9 16 6-2-12 20 9-3-14 21 20-4v13h6V65l20 4-14-21 9 3L6 31l6 2-9-16 4 1z"/>
        </defs>
        <path fill="url(#studio-sky)" d="M0 0h760v360H0z"/>
        <g className={styles.stars} fill="#dafff7">
          {Array.from({length: 78}, (_, i) => (
            <circle key={i} cx={(i * 293) % 760} cy={8 + (i * i * 23) % 152} r={i % 6 ? .8 : 1.5} opacity={.45 + (i % 5) / 8}/>
          ))}
          <path d="M356 45l1 6 6 1-6 1-1 6-1-6-6-1 6-1zM610 95l1 5 5 1-5 1-1 5-1-5-5-1 5-1z"/>
        </g>
        <circle cx="519" cy="82" r="146" fill="url(#studio-glow)"/>
        {day ? <circle cx="519" cy="82" r="32" fill="#fff6cc"/> :
          <path fill="#d9fff3" d="M525 53a30 30 0 1 0 21 43 28 28 0 0 1-21-43"/>}
        <path fill="var(--sunlight)" opacity=".28" d="M277 120l72-2 14-4 43 5 65 2zM501 140l53-4 40 1 14-5 38 5 54 3z"/>
        <path fill="var(--mountain)" d="M0 122l109 28 51-12 74 37 62-27 30 2 49-26 35 12 48 39 50 14 44-17 62-45 19 7 57-33 70 34v145H0z"/>
        <path fill="var(--ridge)" d="M0 126l150-32 87 41 43 8 53 39 31-7 71 28 64 10 43-19 37-5 64-36 36-5 81-43v151H0z"/>
        <path fill="#123e43" d="M0 124l129 12 84 42 134 20 68 29 120 10 62-23 104-24 59-34v120H0z"/>
        <path fill="url(#studio-water)" d="M0 230h760v130H0z"/>
        <g fill="var(--sunlight)" opacity=".5">
          {Array.from({length: 19}, (_, i) => (
            <rect key={i} x={484 + i * 31 % 57} y={232 + i * 3.6} width={9 + i * 13 % 46} height="1.4" rx=".7"/>
          ))}
        </g>
        <g fill="#0b3035">
          <path d="M0 192l220 15 200 43-420 25zm760-31-110 44-99 42 209-6z"/>
          {Array.from({length: 50}, (_, i) => (
            <use key={i} href="#studio-pine" transform={`translate(${560+i*4} ${246-i*1.4}) scale(${.15+(i*7%11)*i/900}) translate(0 -73)`}/>
          ))}
        </g>
        <g fill="#071f24">
          <path d="M0 105q197 71 333 176L0 330zm760 112-156 52-66 26h222z"/>
          {[[205,151,1.45],[249,188,1],[635,196,1.05],[670,136,1.8],[718,77,2.5],[748,135,1.8]].map(([x,y,s]) =>
            <use key={x} href="#studio-pine" transform={`translate(${x} ${y}) scale(${s})`}/>)}
        </g>
        <path fill="#102e31" d="M0 288h760v72H0z"/>
        <path fill="#071b1e" d="M0 336h760v24H0z"/>
        <g className={styles.desk}>
          <ellipse cx="419" cy="310" rx="187" ry="13" fill="#051b20" opacity=".8"/>
          <g transform="translate(308 173)">
            <rect width="191" height="123" rx="8" fill="#06191d" stroke="#699e98" strokeWidth="2"/>
            <rect x="8" y="8" width="175" height="107" rx="4" fill="url(#studio-lid)"/>
            <g fill="none" stroke="#70ffcc" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5">
              <path d="M79 46L62 61l17 15m34-30 17 15-17 15m-12-37L89 83"/>
            </g>
            <path fill="#456b6a" d="M0 123h191l26 16H-26z"/>
            <path fill="#091f25" d="M8 125h175l11 7H-3zm70 9h35l4 4H74z"/>
            <path fill="#95bcb1" d="M-26 139h243l-5 4H-21z"/>
          </g>
          <g transform="translate(548 263)">
            <path fill="none" stroke="#c49d78" strokeWidth="6" d="M36 8q28-4 12 15l-11 4"/>
            <path fill="#e6c498" d="M0 0h40v27q0 12-12 12H12Q0 39 0 27z"/>
            <path fill="#bb916e" d="M28 0h12v27q0 12-12 12H16q12-4 12-14z"/>
            <path className={styles.steam} fill="none" stroke="#fff6dc" strokeWidth="2" strokeLinecap="round" d="M12-8q7-8 0-15t0-16M25-8q7-8 0-15t0-16"/>
          </g>
        </g>
      </svg>
      <button type="button" onClick={() => setDay(!day)} aria-label={toggleLabel} title={toggleLabel}>
        {day ? <Moon aria-hidden="true"/> : <Sun aria-hidden="true"/>}
      </button>
    </div>
  );
}
