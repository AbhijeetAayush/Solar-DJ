"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  speed?: number;
  range?: number;
};

export function Parallax({ children, className, speed = 0.18, range = 72 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const view = window.innerHeight || 1;
      const center = rect.top + rect.height / 2 - view / 2;
      const shift = Math.max(-range, Math.min(range, -center * speed));
      const tilt = Math.max(-2.4, Math.min(2.4, (center / view) * 3));
      node.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0) rotateX(${tilt.toFixed(2)}deg)`;
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      node.style.transform = "";
    };
  }, [range, speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
