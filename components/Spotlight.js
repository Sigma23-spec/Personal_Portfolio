"use client";

import { useEffect, useRef } from "react";

// Poore page par mouse ke peeche halki teal roshni + upar scroll progress bar
export default function Spotlight() {
  const glow = useRef(null);
  const bar = useRef(null);

  useEffect(() => {
    let raf = 0;
    let mx = -999;
    let my = -999;
    const paint = () => {
      raf = 0;
      if (glow.current) glow.current.style.transform = `translate3d(${mx - 300}px, ${my - 300}px, 0)`;
      if (bar.current) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      queue();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", queue, { passive: true });
    queue();
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", queue);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={bar} className="scroll-progress" />
      <div ref={glow} className="spotlight" aria-hidden="true" />
    </>
  );
}
