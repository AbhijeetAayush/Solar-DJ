"use client";

import { useEffect, useRef, useState, type PointerEvent, type FocusEvent } from "react";

type Slide = {
  src: string;
  width: number;
  height: number;
  alt: string;
  line: string;
  position: string;
};

const slides: Slide[] = [
  {
    src: "/photos/reel-house.webp",
    width: 1600,
    height: 900,
    alt: "A contemporary house with a deep timber roof, glass walls, and a stone ground floor.",
    line: "A modern house. Glass, timber, stone.",
    position: "center",
  },
  {
    src: "/photos/reel-flat.webp",
    width: 1600,
    height: 2000,
    alt: "A flat-roofed plaster house with a short run of dark modules along the parapet.",
    line: "Modules set on a flat roof.",
    position: "center 78%",
  },
  {
    src: "/photos/reel-module.webp",
    width: 1600,
    height: 2400,
    alt: "Dark solar modules meeting the edge of a tiled roof against a white wall.",
    line: "The module, close to the roof.",
    position: "center",
  },
  {
    src: "/photos/reel-estate.webp",
    width: 1600,
    height: 900,
    alt: "An aerial view of a large roof covered in solar modules, beside a pool and trees.",
    line: "A large roof, covered.",
    position: "center",
  },
];

const HOLD_MS = 7200;
const AUTO_MS = 5600;

export function FirmReel() {
  const scroller = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const holdUntil = useRef(0);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [index, setIndex] = useState(0);

  const scrollToIndex = (next: number, hold: boolean) => {
    const el = scroller.current;
    if (!el) return;
    const count = slides.length;
    const target = ((next % count) + count) % count;
    const child = el.children[target] as HTMLElement | undefined;
    if (!child) return;
    if (hold) holdUntil.current = performance.now() + HOLD_MS;
    setIndex(target);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: child.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  };

  const go = (next: number) => scrollToIndex(next, true);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const onScroll = () => {
      const width = el.clientWidth || 1;
      const next = Math.min(slides.length - 1, Math.max(0, Math.round(el.scrollLeft / width)));
      setIndex((current) => (current === next ? current : next));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = media.matches;
    const onChange = () => {
      reduce = media.matches;
    };
    media.addEventListener("change", onChange);
    const id = window.setInterval(() => {
      if (reduce || paused.current || document.hidden || drag.current || performance.now() < holdUntil.current) return;
      const el = scroller.current;
      if (!el) return;
      const width = el.clientWidth || 1;
      const current = Math.round(el.scrollLeft / width);
      const next = (current + 1) % slides.length;
      const child = el.children[next] as HTMLElement | undefined;
      if (!child) return;
      setIndex(next);
      el.scrollTo({ left: child.offsetLeft, behavior: "smooth" });
    }, AUTO_MS);
    return () => {
      window.clearInterval(id);
      media.removeEventListener("change", onChange);
    };
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    holdUntil.current = performance.now() + HOLD_MS;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const el = scroller.current;
    if (!el) return;
    drag.current = { x: event.clientX, left: el.scrollLeft, moved: false };
    el.classList.add("reel-dragging");
    el.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = scroller.current;
    const state = drag.current;
    if (!el || !state) return;
    const delta = event.clientX - state.x;
    if (Math.abs(delta) > 4) state.moved = true;
    el.scrollLeft = state.left - delta;
  };

  const endDrag = () => {
    const el = scroller.current;
    const state = drag.current;
    drag.current = null;
    if (!el) return;
    el.classList.remove("reel-dragging");
    if (!state?.moved) return;
    const width = el.clientWidth || 1;
    const nearest = Math.min(slides.length - 1, Math.max(0, Math.round(el.scrollLeft / width)));
    const child = el.children[nearest] as HTMLElement | undefined;
    if (child) el.scrollTo({ left: child.offsetLeft, behavior: "smooth" });
  };

  const slide = slides[index] ?? slides[0];

  return (
    <div
      className="firm-reel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Photographs of the work"
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
      onFocus={() => {
        paused.current = true;
      }}
      onBlur={(event: FocusEvent<HTMLDivElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) paused.current = false;
      }}
      onKeyDown={(event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        go(event.key === "ArrowRight" ? index + 1 : index - 1);
      }}
    >
      <div className="reel-frame">
        <div
          className="reel-track"
          ref={scroller}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {slides.map((item, itemIndex) => (
            <figure
              className="reel-slide"
              key={item.src}
              aria-hidden={itemIndex === index ? undefined : true}
            >
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading={itemIndex === 0 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                style={{ objectPosition: item.position }}
              />
            </figure>
          ))}
        </div>
      </div>
      <div className="reel-foot">
        <p className="reel-line" aria-live="polite">
          {slide?.line}
        </p>
        <div className="reel-controls">
          <button type="button" className="reel-step" onClick={() => go(index - 1)}>
            Previous
          </button>
          <div className="reel-ticks">
            {slides.map((item, itemIndex) => (
              <button
                type="button"
                className="reel-tick"
                key={item.src}
                aria-current={itemIndex === index ? "true" : undefined}
                aria-label={item.line}
                onClick={() => go(itemIndex)}
              />
            ))}
          </div>
          <button type="button" className="reel-step" onClick={() => go(index + 1)}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
