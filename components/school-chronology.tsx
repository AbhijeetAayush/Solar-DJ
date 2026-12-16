"use client";

import { useEffect, useRef, useState } from "react";

export type ChronologyStep = {
  year: string;
  title: string;
  body: string;
  source: string;
  sourceHref?: string;
};

export function SchoolChronology({ steps }: { steps: ChronologyStep[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const view = window.innerHeight || 1;
      const travel = Math.max(rect.height - view * 0.45, 1);
      const progress = Math.min(1, Math.max(0, (view * 0.42 - rect.top) / travel));
      root.style.setProperty("--chrono-fill", progress.toFixed(3));

      let next = 0;
      itemRefs.current.forEach((item, index) => {
        if (!item) return;
        if (item.getBoundingClientRect().top < view * 0.58) next = index;
      });
      if (next !== activeRef.current) {
        activeRef.current = next;
        setActive(next);
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [steps.length]);

  return (
    <div className="chrono" ref={rootRef}>
      <span className="chrono-rail" aria-hidden="true">
        <span className="chrono-fill" />
      </span>
      {steps.map((step, index) => (
        <article
          key={step.title}
          className="chrono-step"
          data-on={index === active ? "true" : "false"}
          ref={(node) => {
            itemRefs.current[index] = node;
          }}
        >
          <button
            type="button"
            className="chrono-switch"
            onClick={() => itemRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "center" })}
          >
            <span className="chrono-year">{step.year}</span>
            <span className="chrono-node" aria-hidden="true" />
            <span className="chrono-title">{step.title}</span>
          </button>
          <div className="chrono-body">
            <p>{step.body}</p>
            <p className="source">
              {step.sourceHref ? <a href={step.sourceHref}>{step.source}</a> : step.source}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
