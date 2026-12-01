"use client";

import { useEffect, useRef, useState } from "react";

export default function SkillBar({ name, level, delay = 0 }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="skillbar">
      <div className="flex justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="font-display font-bold text-[var(--teal-2)]">{level}%</span>
      </div>
      <div className="skillbar-track">
        <div className="skillbar-fill" style={{ width: on ? `${level}%` : 0, transitionDelay: `${delay}s` }} />
      </div>
    </div>
  );
}
