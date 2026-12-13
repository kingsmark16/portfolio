"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Expand, Gamepad2, LayoutGrid, X } from "lucide-react";
import { projects, type Project } from "../projects";
import ArcadeSprite from "./ArcadeSprite";
import styles from "./ProjectArcade.module.css";

const projectId = (project: Project) => "project-" + project.variant;
const wrap = (index: number) => (index + projects.length) % projects.length;

function ProjectCard({ project, current, onExpand }: {
  project: Project;
  current: boolean;
  onExpand: () => void;
}) {
  return (
    <article id={projectId(project)} className={styles.card} data-current={current}>
      <div className={styles.copy}>
        <div className={styles.genre}>
          <ArcadeSprite variant={project.variant} />
          {project.eyebrow}
        </div>
        <h3>
          <a href={project.liveDemo ?? project.sourceCode} target="_blank" rel="noreferrer">
            {project.name}
          </a>
        </h3>
        {"status" in project && <p className={styles.status}>{project.status}</p>}
        <p className={styles.description}>{project.description}</p>
        <ul className={styles.stack} aria-label={project.name + " technologies"}>
          {project.stack.map(item => <li key={item}>{item}</li>)}
        </ul>
        <div className={styles.links}>
          {project.liveDemo && (
            <a href={project.liveDemo} target="_blank" rel="noreferrer">
              Live Demo <ArrowUpRight aria-hidden="true" />
            </a>
          )}
          <a href={project.sourceCode} target="_blank" rel="noreferrer">
            <Code2 aria-hidden="true" /> Source Code
          </a>
        </div>
      </div>
      <div className={styles.monitor}>
        <a className={styles.screen} href={project.previewImage.src}
          aria-label={"Enlarge " + project.name + " screenshot"}
          onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onExpand();
          }}>
          <Image {...project.previewImage} alt={project.previewImage.alt} />
          <span className={styles.expand}><Expand aria-hidden="true" /></span>
        </a>
        <div className={styles.bezel} aria-hidden="true">
          <i />
          <Image src="/monogram.svg" alt="" width={18} height={18} />
          <i />
        </div>
      </div>
    </article>
  );
}

export default function ProjectArcade() {
  const [index, setIndex] = useState(0);
  const [grid, setGrid] = useState(false);
  const shelf = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [preview, setPreview] = useState<Project | null>(null);

  useEffect(() => {
    // Toolkit links, shared URLs and browser history all use the original project IDs.
    function followHash() {
      const target = projects.findIndex(project => "#" + projectId(project) === location.hash);
      if (target >= 0) setIndex(target);
    }
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);

  function select(next: number) {
    setIndex(next);
    if (location.hash.startsWith("#project-")) {
      history.replaceState(history.state, "", "#" + projectId(projects[next]));
    }
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const next = { ArrowLeft: wrap(index - 1), ArrowRight: wrap(index + 1), Home: 0, End: projects.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    shelf.current?.querySelectorAll("button")[next].focus();
  }

  function choose(next: number) {
    select(next);
    const section = shelf.current?.closest("section");
    if (section && section.getBoundingClientRect().top < 0) {
      section.scrollIntoView({ block: "start" });
    }
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className={styles.section}>
      <div className={grid ? styles.grid : styles.arcade} id="all-projects">
        <div className={styles.header}>
          <h2 id="projects-title">
            <ArcadeSprite variant="gamepad" />
            <span>Project <em>Arcade</em></span>
          </h2>
          <div className={styles.controls}>
            <button type="button" className={styles.mode} onClick={() => setGrid(!grid)}>
              {grid ? <Gamepad2 aria-hidden="true" /> : <LayoutGrid aria-hidden="true" />}
              {grid ? "Arcade view" : "Grid view"}
            </button>
            {!grid && <div className={styles.stepper}>
              <span className={styles.count}><b>{index + 1}</b> / {projects.length}</span>
              <button type="button" aria-label="Previous project" onClick={() => select(wrap(index - 1))}>
                <ArrowLeft aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next project" onClick={() => select(wrap(index + 1))}>
                <ArrowRight aria-hidden="true" />
              </button>
            </div>}
          </div>
        </div>
        <div className={styles.stage} data-scene={projects[index].variant}
          onTouchStart={event => {
            const touch = event.touches[0];
            swipe.current = !grid && event.touches.length === 1 && (event.target as Element).closest("." + styles.screen)
              ? { x: touch.clientX, y: touch.clientY } : null;
          }}
          onTouchEnd={event => {
            if (!swipe.current) return;
            const touch = event.changedTouches[0];
            const dx = touch.clientX - swipe.current.x;
            const dy = touch.clientY - swipe.current.y;
            swipe.current = null;
            if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) select(wrap(index + (dx < 0 ? 1 : -1)));
          }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.variant} project={project} current={index === i}
              onExpand={() => {
                setPreview(project);
                dialog.current?.showModal();
              }}
            />
          ))}
        </div>
        {!grid && <>
          <div className={styles.announcement} role="status">{projects[index].name}, project {index + 1} of {projects.length}</div>
          <div className={styles.shelf} ref={shelf} role="group" aria-label="Choose a project" onKeyDown={navigate}>
            {projects.map((project, i) => (
              <button type="button" key={project.variant} aria-controls={projectId(project)}
                aria-pressed={index === i} tabIndex={index === i ? 0 : -1} onClick={() => choose(i)}>
                <ArcadeSprite variant={project.variant} />
                {project.name}
              </button>
            ))}
          </div>
        </>}
      </div>
      <dialog className={styles.dialog} ref={dialog}
        aria-label={preview ? preview.name + " preview" : "Project preview"}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
        {preview && <Image {...preview.previewImage} alt={preview.previewImage.alt} />}
      </dialog>
    </section>
  );
}
