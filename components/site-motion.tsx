"use client";

import { useEffect } from "react";
import { animate, stagger } from "animejs";

function prime(node: HTMLElement) {
  node.style.transform = "translateY(12px)";
}

export function SiteMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const cleanups: Array<() => void> = [];
    const heroBits = document.querySelectorAll<HTMLElement>(".hero > div, .hero > .visit-link");
    heroBits.forEach(prime);
    const heroPlay = animate(heroBits, {
      translateY: ["12px", "0px"],
      delay: stagger(120),
      duration: 800,
      ease: "outCubic",
    });
    cleanups.push(() => heroPlay.revert());

    const blocks = [...document.querySelectorAll<HTMLElement>(".reveal")];
    const seen = new WeakSet<HTMLElement>();
    const targetsOf = (block: HTMLElement) =>
      block.classList.contains("cards") ? [...block.querySelectorAll<HTMLElement>(":scope > .card")] : [block];

    blocks.forEach((block) => targetsOf(block).forEach(prime));

    const play = (block: HTMLElement) => {
      if (seen.has(block)) return;
      seen.add(block);
      animate(targetsOf(block), {
        translateY: ["12px", "0px"],
        delay: stagger(80),
        duration: 760,
        ease: "outCubic",
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          play(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    blocks.forEach((block) => {
      const rect = block.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) play(block);
      else observer.observe(block);
    });
    cleanups.push(() => observer.disconnect());

    return () => {
      for (const cleanup of cleanups) cleanup();
    };
  }, []);

  return null;
}
