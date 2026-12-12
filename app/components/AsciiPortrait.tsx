import { readFileSync } from "node:fs";
import { join } from "node:path";

// Each glyph shares one brightness level. Grouping positions by glyph
// keeps the SVG small while preserving the 180 by 120 character grid.
const ink = ".,:;-~=+!irsxoa%#MW@";
const light = "@MW#%8XOHKAxvi!|/+:;";
const layers = Array.from(ink, (_, i) => ({
  glyph: light[i],
  x: [] as number[],
  y: [] as number[],
  opacity: 0.1 + 0.9 * (1 - i / (ink.length - 1)) ** 1.35,
}));

readFileSync(join(process.cwd(), "public/profile-ascii.txt"), "utf8")
  .split(/\r?\n/)
  .forEach((row, y) => {
    Array.from(row).forEach((char, x) => {
      const layer = layers[ink.indexOf(char)];
      if (!layer) return;
      layer.x.push(x * 9);
      layer.y.push(y * 12 + 10.5);
    });
  });

export default function AsciiPortrait() {
  return (
    <div className="portrait">
      <svg
        viewBox="0 0 1080 1440"
        preserveAspectRatio="xMidYMax meet"
        role="img"
        aria-label="ASCII portrait of Mark Angel Concina wearing a Barong Tagalog"
      >
        <defs>
          {/* Use the source luminance to preserve details smaller than a text cell. */}
          <mask id="portrait-detail" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1440">
            <image href="/profile.png" width="1080" height="1440" style={{ filter: "contrast(1.25)" }} />
          </mask>
          <linearGradient id="portrait-shading" x2="0%" y2="100%">
            <stop stopColor="#a5ffe8" />
            <stop offset="0.34" stopColor="#69ffdc" />
            <stop offset="0.56" stopColor="#25c9a2" stopOpacity=".4" />
            <stop offset="1" stopColor="#138978" stopOpacity=".35" />
          </linearGradient>
          <linearGradient id="portrait-ink" x1="10%" y1="0%" x2="100%" y2="100%" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ecfff9" />
            <stop offset="0.39" stopColor="#75ffda" />
            <stop offset="0.75" stopColor="#38ebba" />
            <stop offset="1" stopColor="#43dbb3" />
          </linearGradient>
        </defs>
        <rect width="1080" height="1440" mask="url(#portrait-detail)" fill="url(#portrait-shading)" />
        {layers.map(({ glyph, x, y, opacity }) => (
          <text aria-hidden="true" transform="scale(0.666667 1)" key={glyph} x={x.join(" ")} y={y.join(" ")} fillOpacity={opacity}>
            {glyph.repeat(x.length)}
          </text>
        ))}
      </svg>
    </div>
  );
}
