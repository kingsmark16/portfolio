"use client";
import { useEffect, useRef, useState } from "react";
const sections = ["home","about","projects","github","experience","achievements","contact"];
export default function PortfolioNavigation() {
 const [active,setActive] = useState("home");
 const pendingTarget = useRef<string | null>(null);
 const pendingTimer = useRef<number | null>(null);
 useEffect(() => {
 let frame = 0;
 const header = document.querySelector(".site-header");
 // Also handle a scroll or deep link that happened before hydration.
 let lastY = 0;
 const update = () => {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
   // Ignore small touch movements and elastic overscroll at either end.
   const maxY = document.documentElement.scrollHeight - window.innerHeight;
   const y = Math.max(0, Math.min(window.scrollY, maxY));
   const target = pendingTarget.current ? document.getElementById(pendingTarget.current) : null;
   // An anchor at the very top leaves no room for the header on an upward jump.
   const atTop = y > 0 && target !== null && Math.abs(target.getBoundingClientRect().top) < 1;
   if (y === 0 || Math.abs(y - lastY) >= 6) {
    header?.toggleAttribute("data-scrolling-down", y > lastY || atTop);
    lastY = y;
   }

   if (pendingTarget.current) {
    const headerHeight = header?.getBoundingClientRect().height ?? 0;
    if (target && !atTop && Math.abs(target.getBoundingClientRect().top - headerHeight) > 12) {
     setActive(current => current === pendingTarget.current ? current : pendingTarget.current ?? current);
     return;
    }
    pendingTarget.current = null;
   }
   const marker = Math.min(window.innerHeight * 0.25, 160);
   let current = "home";
   for (const id of sections) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= marker) current = id;
   }
   if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = "contact";
   setActive(previous => previous === current ? previous : current);
  });
 };
 update();
 window.addEventListener("scroll",update,{passive:true});
 window.addEventListener("resize",update);
 window.addEventListener("hashchange",update);
 return () => {cancelAnimationFrame(frame);window.removeEventListener("scroll",update);window.removeEventListener("resize",update);window.removeEventListener("hashchange",update);if (pendingTimer.current) window.clearTimeout(pendingTimer.current);};
 },[]);
 const selectSection = (id: string) => {
  pendingTarget.current = id;
  setActive(id);
  if (pendingTimer.current) window.clearTimeout(pendingTimer.current);
  pendingTimer.current = window.setTimeout(() => { pendingTarget.current = null; }, 1800);
 };
 return <nav aria-label="Main navigation">{sections.map(id=><a key={id} href={"#"+id} aria-current={active===id?"location":undefined} onClick={()=>selectSection(id)}>{id === "about" ? "About & Skills" : id === "github" ? "GitHub" : id[0].toUpperCase()+id.slice(1)}</a>)}</nav>;
}
