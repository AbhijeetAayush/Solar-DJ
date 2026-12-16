"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const HouseStory = dynamic(() => import("@/components/house-story").then((mod) => mod.HouseStory), {
  ssr: false,
});

export function HouseGate() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver !== "function") {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setReady(true);
        observer.disconnect();
      },
      { rootMargin: "280px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{ready ? <HouseStory /> : <div className="house-scroll" aria-hidden="true" />}</div>;
}
