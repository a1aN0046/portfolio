"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { copy } from "@/data/portfolio";
import { useLanguage } from "./language-provider";

type Photo = { src: string; caption: string; frameTop?: boolean };

export function PhotoGallery({
  photos,
  variant,
}: {
  photos: readonly Photo[];
  variant: "lab" | "hardware" | "team" | "experience";
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const current = photos[index];
  const { language } = useLanguage();
  const t = copy(language);
  const multiple = photos.length > 1;
  if (!current) return null;

  function move(direction: number) {
    setIndex((i) => (i + direction + photos.length) % photos.length);
  }

  return (
    <>
      {photos.map(({ src, caption, frameTop }, i) => (
        <button
          key={src}
          type="button"
          className={"photo-thumb " + variant + "-photo"}
          aria-haspopup="dialog"
          onClick={() => {
            setIndex(i);
            dialog.current?.showModal();
          }}
        >
          <img
            className={frameTop ? "frame-top" : undefined}
            src={src}
            loading="lazy"
            alt={variant === "hardware" ? "" : caption}
          />
          {variant === "hardware" && <strong>{caption}</strong>}
          <span>
            <Expand size={16} />
          </span>
        </button>
      ))}
      <dialog
        ref={dialog}
        className="photo-viewer"
        aria-label={current.caption}
        onClick={(e) => {
          if (e.currentTarget === e.target) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (!multiple) return;
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <div className="viewer-head">
          <strong aria-live="polite">{current.caption}</strong>
          <button type="button" onClick={() => dialog.current?.close()} aria-label={t.close}>
            <X />
          </button>
        </div>
        <img
          className={current.frameTop ? "frame-top" : undefined}
          src={current.src}
          alt={current.caption}
          loading="lazy"
          draggable={false}
          onTouchStart={(e) => {
            const touch = e.touches[0];
            start.current = e.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
          }}
          onTouchEnd={(e) => {
            if (!multiple || !start.current) return;
            const dx = e.changedTouches[0].clientX - start.current.x;
            const dy = e.changedTouches[0].clientY - start.current.y;
            start.current = null;
            if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
          }}
        />
        {multiple && (
          <div className="photo-controls">
            <button type="button" onClick={() => move(-1)} aria-label={t.previousPhoto}>
              <ChevronLeft />
            </button>
            <span>
              {index + 1} / {photos.length}
            </span>
            <button type="button" onClick={() => move(1)} aria-label={t.nextPhoto}>
              <ChevronRight />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
