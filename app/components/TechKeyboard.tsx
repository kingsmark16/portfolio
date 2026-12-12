"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDownRight, ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./TechKeyboard.module.css";

const toolkit = [
 { title: "Languages", items: ["JavaScript", "TypeScript", "Java", "Rust"] },
 { title: "Frontend", items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"] },
 { title: "Backend & APIs", items: ["Node.js", "ExpressJS", "NestJS", "Spring Boot", "REST APIs"] },
 { title: "Databases & ORM", items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Redis"] },
 { title: "Deployment & Delivery", items: ["Docker", "Azure", "Render", "Vercel", "GitHub Actions", "Nginx", "Git"] },
 { title: "Authentication", items: ["Clerk", "Better Auth"] },
 { title: "AI Tools", items: ["Claude", "Google Antigravity", "GitHub Copilot", "OpenAI Codex"] },
 { title: "Currently Learning", items: ["Testing", "DevOps", "Cloud"] },
];
const skillImages: Record<string, string> = {
 "HTML": "/HTML5.png", "CSS": "/CSS3.png", "JavaScript": "/js.png", "TypeScript": "/typescript.png",
 "Java": "/java.png", "Rust": "/rust.svg", "Spring Boot": "/spring-boot.png",
 "React": "/React (1).png", "Next.js": "/Next.js.png", "Tailwind CSS": "/Tailwind CSS.png",
 "Node.js": "/nodejs.png", "ExpressJS": "/icons8-express-js-50.png", "NestJS": "/icons8-nestjs-144.png",
 "REST APIs": "/icons8-rest-api-96.png", "PostgreSQL": "/icons8-postgresql-48.png",
 "MySQL": "/icons8-mysql-logo-48.png", "MongoDB": "/MongoDB.png", "Prisma": "/icons8-prisma-orm-100.png",
 "Docker": "/Docker.png", "Azure": "/Azure.png", "Vercel": "/Vercel.png", "GitHub Actions": "/GitHub Actions.png",
 "Redis": "/redis.png", "Render": "/Render.svg", "Nginx": "/Nginx.svg", "Git": "/Git.png",
 "Clerk": "/Clerk.svg", "Better Auth": "/better-auth.svg",
 "Claude": "/claude.png", "Google Antigravity": "/Google-Antigravity.png", "Antigravity": "/Google-Antigravity.png",
 "GitHub Copilot": "/github-copilot.svg", "OpenAI Codex": "/codex.svg",
 "Testing": "/test.png", "DevOps": "/devops.png", "Cloud": "/cloud.png",
};

const keys = toolkit.flatMap(group => group.items.map(name => ({ name, category: group.title })));
const lightIcons = new Set(["Rust", "Next.js", "Prisma", "ExpressJS", "Vercel", "Render", "Better Auth", "GitHub Copilot", "DevOps", "Cloud"]);
const shortNames: Record<string, string> = {
  "GitHub Actions": "Actions", "Google Antigravity": "Antigravity",
  "GitHub Copilot": "Copilot", "OpenAI Codex": "Codex",
};
const projectLabels: Record<string, string> = { redis: "Redis Rate Limiter", report: "Heuristic Evaluation" };
const normalize = (name: string) => name.toLowerCase().replace(/[. ]/g, "");
type Project = { name: string; variant: string; stack: readonly string[] };
const uses = (project: Project, name: string) => project.stack.some(item => normalize(item) === normalize(name));

function Logo({ name }: { name: string }) {
  return <Image className={lightIcons.has(name) ? styles.light : undefined} src={skillImages[name]} width={48} height={48} alt="" />;
}

export default function TechKeyboard({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const [variant, setVariant] = useState("");
  const project = projects.find(item => item.variant === variant);
  const available = project ? keys.filter(key => uses(project, key.name)) : keys;
  const active = available[index];
  const related = projects.filter(item => uses(item, active.name));
  const count = available.length;
  const step = (offset: number) => setIndex(current => (current + offset + count) % count);

  return (
    <>
    <div className="section-heading">
      <div><p className="eyebrow">My Toolkit</p><h2 id="skills-title">Technologies I Work With</h2></div>
      <label className={styles.picker}>
        Explore by project
        <select value={variant} onChange={event => { setVariant(event.target.value); setIndex(0); }}>
          <option value="">All technologies</option>
          {projects.filter(item => keys.some(key => uses(item, key.name))).map(item => (
            <option key={item.variant} value={item.variant}>{projectLabels[item.variant] ?? item.name}</option>
          ))}
        </select>
      </label>
    </div>
    <div className={styles.deck}>
      <div className={styles.screen}>
        <div className={styles.controls}>
          <button type="button" aria-label="Previous technology" onClick={() => step(-1)}><ChevronLeft /></button>
          <button type="button" aria-label="Next technology" onClick={() => step(1)}><ChevronRight /></button>
        </div>
        <div className={styles.details} aria-live="polite" aria-atomic="true">
          <div className={styles.identity} key={active.name}>
            <Logo name={active.name} />
            <div><small>{active.category}</small><h3>{active.name}</h3></div>
          </div>
          {related.length > 0 && <div className={styles.links}>
            <small>Used in</small>
            {related.map(project => <a key={project.variant} href={`#project-${project.variant}`}>
              {projectLabels[project.variant] ?? project.name}<ArrowDownRight aria-hidden="true" />
            </a>)}
          </div>}
        </div>
      </div>
      <div className={styles.board} role="group" aria-label="Technology keys"
        onKeyDown={event => {
          const offsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, Home: -index, End: count - index - 1 };
          if (!(event.key in offsets) || event.altKey || event.ctrlKey || event.metaKey) return;
          event.preventDefault();
          const next = (index + offsets[event.key] + count) % count;
          setIndex(next);
          event.currentTarget.querySelectorAll<HTMLButtonElement>("button:enabled")[next].focus();
        }}>
        {keys.map(key => {
          const { name, category } = key;
          const i = available.indexOf(key);
          return <button key={name} type="button" disabled={i < 0} aria-pressed={index === i} aria-label={name}
            tabIndex={index === i ? 0 : -1} title={category + " / " + name} onClick={() => setIndex(i)}>
            <Logo name={name} />
            <span>{shortNames[name] ?? name}</span>
          </button>;
        })}
      </div>
    </div>
    </>
  );
}
