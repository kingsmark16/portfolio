import type { ReactNode } from "react";

// Each step is one pixel on the sprite's native grid.
const sprites: Record<string, ReactNode> = {
  "fact-checker": (
    <>
      <path d="M6 0h4v1h3v1h3v6h-1v3h-1v1h-1v1h-1v1h-2v1H9v1H7v-1H6v-1H4v-1H3v-1H2v-1H1V8H0V2h3V1h3Z" />
      <path fill="#9effcf" d="M6 1h4v1h3v1h2v5h-1v3h-1v1h-1v1h-2v1H9v1H7v-1H6v-1H4v-1H3v-1H2V8H1V3h2V2h3Z" />
      <path fill="#21dc9f" d="M8 1h2v1h3v1h2v5h-1v3h-1v1h-1v1h-2v1H9v1H8Z" />
      <path fill="#0bb681" d="M6 3h4v1h3v4h-1v2h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4V8H3V4h3Z" />
      <path fill="#06725c" d="M8 3h2v1h3v4h-1v2h-1v1h-1v1H9v1H8Z" />
      <path fill="#fff" d="M4 7h2v1h1V7h1V6h1V5h1V4h2v2h-1v1h-1v1H9v1H8v1H6V9H5V8H4Z" />
    </>
  ),
  gallery: (
    <>
      <path d="M1 3h1V2h3v1h1V2h1V1h5v1h1v1h2v1h1v10h-1v1H1v-1H0V4h1Z" />
      <path fill="#ffad32" d="M1 4h6V3h1V2h3v1h1v1h3v10H1Z" />
      <path fill="#fff6ac" d="M1 4h6v1H2v2H1Zm7-2h3v1H8Z" />
      <path fill="#e96d24" d="M1 7h14v5H1Zm0 6h14v1H1Z" />
      <path d="M7 5h5v1h1v1h1v4h-1v1h-1v1H7v-1H6v-1H5V7h1V6h1ZM2 8h2v2H2Z" />
      <path fill="#87f4ff" d="M7 6h5v1h1v4h-1v1H7v-1H6V7h1Z" />
      <path fill="#2c4371" d="M8 6h3v1h1v4h-1v1H8v-1H7V7h1Z" />
      <path d="M8 8h3v3H8Z" />
      <path fill="#fff" d="M7 7h2v2H7Zm4 3h1v1h-1Zm2-5h1v1h-1Z" />
    </>
  ),
  ai: (
    <>
      <path d="M7 0h2v1h1v2H9v1h4v1h1v2h2v5h-2v2h-1v1h-3v1H6v-1H3v-1H2v-2H0V7h2V5h1V4h4V3H6V1h1Z" />
      <path fill="#ffda5a" d="M7 1h2v2H7Z" />
      <path fill="#438df4" d="M1 8h14v3H1Zm2-3h10v9H3Z" />
      <path fill="#8bdcff" d="M3 5h10v7h-1v1H4v-1H3Z" />
      <path fill="#defcff" d="M3 5h8v1H4v2H3Z" />
      <path d="M5 7h6v1h1v3h-1v1H5v-1H4V8h1Z" />
      <path fill="#69fff6" d="M5 8h2v2H5Zm4 0h2v2H9Zm-2 2h2v1H7Z" />
    </>
  ),
  redis: (
    <>
      <path d="M6 0h4v1h3v1h2v1h1v10h-2v1h-3v1H9v1H7v-1H5v-1H2v-1H0V3h1V2h2V1h3Z" />
      <path fill="#a5274e" d="M1 4h14v2h-2v1h-3v1H6V7H3V6H1Zm0 4h14v2h-2v1h-3v1H6v-1H3v-1H1Zm0 4h14v1h-4v1H9v1H7v-1H5v-1H1Z" />
      <path fill="#f04754" d="M1 4h7v4H6V7H3V6H1Zm0 4h7v4H6v-1H3v-1H1Zm0 4h7v3H7v-1H5v-1H1Z" />
      <path fill="#ff8e72" d="M6 1h4v1h3v1h2v1h-2v1h-3v1H6V5H3V4H1V3h2V2h3ZM1 7h2v1h3v1h4V8h3V7h2v1h-2v1h-3v1H6V9H3V8H1Zm0 4h2v1h3v1h4v-1h3v-1h2v1h-2v1h-3v1H6v-1H3v-1H1Z" />
      <path fill="#ffe2c2" d="M3 3h3v1H3Zm5-1h2v1H8ZM7 4h4v1H7Z" />
    </>
  ),
  report: (
    <>
      <path d="M6 0h4v1h4v1h1v13h-1v1H2v-1H1V2h1V1h4Z" />
      <path fill="#ef7f24" d="M2 2h12v13H2Z" />
      <path fill="#ffd349" d="M2 2h11v12H2Z" />
      <path fill="#fff8d7" d="M3 4h10v9H3Z" />
      <path d="M5 1h6v4H5Z" />
      <path fill="#b2cdf9" d="M6 2h4v2H6Z" />
      <path fill="#ffac22" d="M4 9h2v3H4Z" />
      <path fill="#ff7520" d="M7 8h2v4H7Z" />
      <path fill="#da4137" d="M10 6h2v6h-2Z" />
    </>
  ),
  capstone: (
    <>
      <path d="M7 1h2v1h3v1h2v1h2v9h-2v-3h-1v2h-1v1h-2v1H6v-1H4v-1H3V8H2V7H0V4h2V3h2V2h3Z" />
      <path fill="#8654dc" d="M4 7h8v5h-2v1H6v-1H4Z" />
      <path fill="#b590ff" d="M4 8h2v4H4Z" />
      <path fill="#44358c" d="M4 7h8v2h-2v1H6V9H4Z" />
      <path fill="#dabbff" d="M7 2h2v1h3v1h2v1h1v1h-2v1h-3v1H9v1H7V8H6V7H3V6H1V5h1V4h2V3h3Z" />
      <path fill="#a276ff" d="M7 3h2v1h3v1h2v1h-2v1h-2v1H6V7H4V6H2V5h2V4h3Z" />
      <path fill="#ffdd62" d="M7 5h4v1h3v1h1v4h-1V7h-3V6H7Zm6 5h2v3h-2Z" />
    </>
  ),
  message: (
    <>
      <path d="M1 2h14v1h1v10h-1v1H1v-1H0V3h1Z" />
      <path fill="#ff92b4" d="M1 3h14v10H1Z" />
      <path fill="#ffd9dc" d="M2 12h1v-1h1v-1h2V9h4v1h2v1h1v1h1v1H2Z" />
      <path fill="#d45188" d="M1 4h2v1h2v1h6V5h2V4h2v2h-2v1h-2v2h1v1h1v1h1v1h-2v-1h-2v-1H6v1H4v1H2v-1h1v-1h1V9h1V7H3V6H1Z" />
      <path fill="#fff6e9" d="M1 3h14v1h-2v1h-2v1H9v2H7V6H5V5H3V4H1Z" />
      <path fill="#ad254b" d="M4 6h1V5h2v1h2V5h2v1h1v3h-1v1h-1v1H9v1H7v-1H6v-1H5V9H4Z" />
      <path fill="#ff4153" d="M5 6h2v1h2V6h2v3h-1v1H9v1H7v-1H6V9H5Z" />
      <path fill="#ffd6cb" d="M6 6h1v1H6Z" />
    </>
  ),
  assistant: (
    <>
      <path d="M5 0h6v1h2v1h1v2h1v3h1v6h-2v2h-4V7h2V5h-1V4H5v1H4v2h2v8H2v-2H0V7h1V4h1V2h1V1h2Z" />
      <path fill="#45d6ff" d="M5 1h6v1h2v1h1v2h1v7h-3V5h-1V4H5v1H4v7H1V5h1V3h1V2h2Z" />
      <path fill="#ccffff" d="M5 1h6v1H5ZM3 2h2v1H3ZM2 3h1v2H2Z" />
      <path fill="#5047b8" d="M5 3h6v1h2v2h1v4h-2V5h-1V4H5v1H4v5H2V6h1V4h2Z" />
      <path d="M3 7h3v6H3Zm7 0h3v6h-3Z" />
      <path fill="#b481ff" d="M3 8h2v6H3Zm8 0h2v6h-2Z" />
      <path fill="#ebc1ff" d="M3 8h2v2H3Zm8 0h2v2h-2Z" />
      <path fill="#1874c5" d="M1 11h2v2H1Zm12 0h2v2h-2Z" />
    </>
  ),
  confession: (
    <>
      <path d="M3 2h4v1h2V2h4v1h1v1h1v5h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4v-1H3v-1H2V9H1V4h1V3h1Z" />
      <path fill="#bf2049" d="M3 3h4v1h2V3h4v1h1v5h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4v-1H3V9H2V4h1Z" />
      <path fill="#ff454d" d="M3 3h4v1h2V3h3v1h1v4h-1v1h-1v1h-1v1H9v1H7v-1H5v-1H4V9H3V8H2V4h1Z" />
      <path fill="#fff3d7" d="M4 4h2v1H4ZM3 5h1v2H3Z" />
      <path fill="#ffda49" d="M14 0h1v1h1v1h-1v1h-1V2h-1V1h1ZM1 11h1v1h1v1H2v1H1v-1H0v-1h1Z" />
    </>
  ),
  gamepad: (
    <>
      <path d="M3 4h5v1h6V4h5v1h1v2h1v4h1v6h-1v1h-4v-1h-1v-1h-1v-1H7v1H6v1H5v1H1v-1H0v-6h1V7h1V5h1Z" />
      <path fill="#0c947d" d="M3 5h5v1h6V5h5v2h1v4h1v6h-4v-1h-1v-1h-1v-1H7v1H6v1H5v1H1v-6h1V7h1Z" />
      <path fill="#50efbd" d="M3 5h5v1h6V5h5v2h1v4h1v4h-4v-1h-1v-1H6v1H5v1H1v-4h1V7h1Z" />
      <path fill="#bdffe1" d="M3 5h5v1h6V5h5v1h-5v1H8V6H4v1H3v4H2V7h1Zm-2 6h1v3H1Z" />
      <path d="M5 7h2v2h2v2H7v2H5v-2H3V9h2Zm4 4h1v1H9Zm3 0h1v1h-1Zm2-2h3v3h-3Zm3-2h3v3h-3Z" />
      <path fill="#ff4862" d="M17 7h2v2h-2Z" />
      <path fill="#ffd033" d="M14 9h2v2h-2Z" />
    </>
  ),
};

export default function ArcadeSprite({ variant }: { variant: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={variant === "gamepad" ? "0 0 22 22" : "0 0 16 16"}
      shapeRendering="crispEdges"
      fill="#101628"
    >
      {sprites[variant]}
    </svg>
  );
}
