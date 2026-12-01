"use client";

// Mouse ke saath glow follow karta hai + halka 3D tilt (tilt={true} par)
export default function CardGlow({ children, className = "", tilt = false, ...rest }) {
  function onMove(e) {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (tilt) {
      el.style.setProperty("--rx", `${(y / r.height - 0.5) * -8}deg`);
      el.style.setProperty("--ry", `${(x / r.width - 0.5) * 8}deg`);
    }
  }
  function onLeave(e) {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  }
  return (
    <div className={`card ${tilt ? "tilt" : ""} ${className}`} onMouseMove={onMove} onMouseLeave={onLeave} {...rest}>
      {children}
    </div>
  );
}
