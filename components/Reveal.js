"use client";

import { useEffect, useRef } from "react";

// Scroll par element fade-in hota hai. variant: up | left | right | zoom
export default function Reveal({ children, delay = 0, className = "", variant = "up", as: Tag = "div" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal reveal-${variant} ${className}`} style={{ "--d": `${delay}s` }}>
      {children}
    </Tag>
  );
}
