"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["About", "about"],
  ["Specialization", "specialization"],
  ["Apps", "apps"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Projects", "projects"],
];

export default function Navbar({ name, initials }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [first, ...rest] = name.split(" ");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach(([, id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className={`nav ${scrolled || open ? "scrolled" : ""}`}>
      <div className="container-x flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="logo-mark font-display">{initials}</span>
          <span className="font-display text-lg font-bold tracking-tight">
            {first}{" "}
            <span className="text-[var(--teal-2)]">{rest.join(" ")}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={`link ${active === id ? "active" : ""}`}>
              {label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary !py-2.5">
            Hire Me
          </a>
        </nav>

        <button
          className="grid h-11 w-11 place-items-center lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="container-x flex max-h-[calc(100dvh-72px)] flex-col gap-4 overflow-y-auto pb-6 lg:hidden">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="link text-base" onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary justify-center" onClick={() => setOpen(false)}>
            Hire Me
          </a>
        </nav>
      )}
    </header>
  );
}
