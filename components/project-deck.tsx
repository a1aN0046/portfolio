"use client";

import { useRef, useState, type TouchEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Gamepad2,
  Presentation,
  Sparkles,
  X,
  Cpu,
  Activity,
} from "lucide-react";
import { useLanguage } from "./language-provider";
import { copy } from "@/data/portfolio";

export function ProjectDeck() {
  const { language } = useLanguage();
  const t = copy(language);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef([0, 0]);
  const [index, setIndex] = useState(0);
  const count = t.steps.length + 1;
  const title = "Elemental Quest: The Six Trials";
  const [heading, caption] = index === 0 ? [title, t.quest] : t.steps[index - 1];
  const Icon = [Gamepad2, Activity, Cpu, Gamepad2][index];

  function move(delta: number) {
    setIndex((i) => (i + delta + count) % count);
  }
  function swipe(e: TouchEvent) {
    const { clientX, clientY } = e.changedTouches[0];
    const dx = clientX - touch.current[0];
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(clientY - touch.current[1])) move(dx < 0 ? 1 : -1);
  }
  function show() {
    dialog.current?.showModal();
  }
  function slide(large: boolean) {
    return (
      <div
        className={"slide" + (large ? " enlarged" : "")}
        onTouchStart={(e) => {
          touch.current = [e.touches[0].clientX, e.touches[0].clientY];
        }}
        onTouchEnd={swipe}
        onKeyDown={(e) => {
          if (large) return;
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="slide-body" key={index} aria-live="polite">
          {index === 0 ? (
            <>
              <img src="/quest.webp" alt="Elemental Quest · Concept art" width="1672" height="941" />
              <span className="credit">{t.artwork}</span>
            </>
          ) : (
            <div className="slide-notes">
              <div className="overline">
                <Icon size={21} /> {["", "01 / Input", "02 / STM32", "03 / Gameplay"][index]}
              </div>
              <h4>{heading}</h4>
              <p>{caption}</p>
            </div>
          )}
        </div>
        {!large && (
          <button className="expand" onClick={show} aria-label={t.slides}>
            <Expand size={17} />
          </button>
        )}
        {!large && (
          <div className="deck-actions">
            <button aria-label={t.prev} onClick={() => move(-1)}>
              <ChevronLeft size={19} />
            </button>
            <div className="dots">
              {Array.from({ length: count }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={"Slide " + (i + 1)}
                  aria-current={i === index ? "step" : undefined}
                />
              ))}
            </div>
            <button aria-label={t.next} onClick={() => move(1)}>
              <ChevronRight size={19} />
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <article className="feature">
        {slide(false)}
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
          </div>
          <button className="inline-link" onClick={show}>
            <Presentation size={18} />
            {t.slides}
            <ArrowUpRight size={16} />
          </button>
        </div>
      </article>
      <dialog
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        ref={dialog}
        aria-label={title}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="viewer">
          <div className="viewer-head">
            <strong>{title}</strong>
            <span>
              {index + 1} / {count}
            </span>
            <button aria-label={t.close} onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          {slide(true)}
          <div className="viewer-foot">
            <button aria-label={t.prev} onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <span>{heading}</span>
            <button aria-label={t.next} onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
