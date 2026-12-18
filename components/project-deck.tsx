"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CirclePlay,
  Expand,
  Presentation,
  Sparkles,
  X,
} from "lucide-react";
import { PhotoGallery } from "./photo-gallery";
import { useLanguage } from "./language-provider";
import { copy } from "@/data/portfolio";
import slides from "@/data/elemental-quest.json";

const title = "Elemental Quest: The Six Trials";
const video = "https://www.youtube.com/watch?v=RIIP1IR5i_g";
const count = slides.length;

function VideoLink({ label }: { label: string }) {
  return (
    <a className="inline-link" href={video} target="_blank" rel="noopener noreferrer">
      <CirclePlay size={18} /> {label} <ArrowUpRight size={16} />
    </a>
  );
}

export function ProjectDeck() {
  const { language } = useLanguage();
  const t = copy(language);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const [offset, setOffset] = useState(0);
  const [index, setIndex] = useState(0);

  function move(delta: number) {
    setIndex((i) => (i + delta + count) % count);
  }

  function onKey(e: KeyboardEvent) {
    if (e.target instanceof HTMLInputElement) return;
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      setIndex(e.key === "Home" ? 0 : count - 1);
    }
  }

  function begin(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0 || (e.target as Element).closest("a")) return;
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function drag(e: PointerEvent<HTMLDivElement>) {
    if (start.current?.id !== e.pointerId) return;
    const dx = e.clientX - start.current.x;
    const width = e.currentTarget.clientWidth;
    setOffset(Math.max(-width, Math.min(dx, width)));
  }

  function reset() {
    start.current = null;
    setOffset(0);
  }

  function finish(e: PointerEvent<HTMLDivElement>) {
    if (start.current?.id !== e.pointerId) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    if (Math.abs(dx) > Math.max(Math.abs(dy), Math.min(55, e.currentTarget.clientWidth * 0.12))) {
      move(dx < 0 ? 1 : -1);
    }
    reset();
  }

  function show() {
    dialog.current?.showModal();
  }

  function carousel(large = false) {
    return (
      <div className="deck" onKeyDown={large ? undefined : onKey} role="group" aria-label={title}>
        <div
          className="slide"
          tabIndex={0}
          aria-label={t.page + " " + (index + 1) + " / " + count}
          onPointerDown={begin}
          onPointerMove={drag}
          onPointerUp={finish}
          onPointerCancel={reset}
          onLostPointerCapture={reset}
        >
          {[-1, 0, 1].map((step) => {
            const i = (index + step + count) % count;
            return (
              <div
                key={i}
                className="slide-body"
                aria-hidden={step !== 0}
                style={{ transform: "translateX(calc(" + step * 100 + "% + " + offset + "px))" }}
              >
                <img
                  draggable={false}
                  src={"/projects/elemental-quest/slide-" + String(i + 1).padStart(2, "0") + ".webp"}
                  alt={slides[i]}
                  lang="en"
                  width="1920"
                  height="1080"
                  fetchPriority={step === 0 ? "auto" : "low"}
                />
                {i === 16 && (
                  <div className="slide-video">{step === 0 && <VideoLink label={t.video} />}</div>
                )}
              </div>
            );
          })}
        </div>
        <div className="deck-actions">
          <button aria-label={t.prev} onClick={() => move(-1)}>
            <ChevronLeft size={20} />
          </button>
          <span aria-live="polite" aria-atomic="true">
            {index + 1} / {count}
          </span>
          <button aria-label={t.next} onClick={() => move(1)}>
            <ChevronRight size={20} />
          </button>
          <input
            type="range"
            min={1}
            max={count}
            aria-label={t.page}
            value={index + 1}
            onChange={(e) => setIndex(e.currentTarget.valueAsNumber - 1)}
          />
          {!large && (
            <button onClick={show} aria-label={t.slides}>
              <Expand size={17} />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      <article className="feature">
        {carousel()}
        <div className="feature-copy">
          <div className="project-meta">
            <span>
              <Sparkles size={15} />
              {t.featured}
            </span>
            <time>Nov – Dec 2026</time>
          </div>
          <h3>{title}</h3>
          <div className="course">
            UCLA ENGR 1IT <span>·</span> Embedded Machine Learning
          </div>
          <p>{t.quest}</p>
          <div className="tags">
            <span>STM32</span>
            <span>Embedded C</span>
            <span>Motion Recognition</span>
            <span>Machine Learning</span>
          </div>
          <PhotoGallery
            variant="hardware"
            photos={[{ src: "/projects/elemental-quest/stm32.jpg", caption: t.stm32 }]}
          />
          <div className="project-links">
            <button className="inline-link" onClick={show}>
              <Presentation size={18} />
              {t.slides}
              <ArrowUpRight size={16} />
            </button>
            <VideoLink label={t.video} />
          </div>
        </div>
      </article>
      <dialog
        onKeyDown={onKey}
        ref={dialog}
        aria-label={title}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="viewer">
          <div className="viewer-head">
            <strong>{title}</strong>
            <button aria-label={t.close} onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          {carousel(true)}
        </div>
      </dialog>
    </>
  );
}
