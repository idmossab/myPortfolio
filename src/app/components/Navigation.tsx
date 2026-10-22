import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { profile } from "../../content/portfolio";
const links = ["Home", "Projects", "About", "Contact"];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let scheduled = false;
    const update = () => {
      let current = "home";
      for (const label of links) {
        const id = label.toLowerCase();
        if (
          (document.getElementById(id)?.getBoundingClientRect().top ??
            Infinity) <= 180
        )
          current = id;
      }
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 8)
        current = "contact";
      setActive(current);
      scheduled = false;
    };
    const schedule = () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(update);
      }
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const resize = () => {
      if (innerWidth > 700) setOpen(false);
    };
    addEventListener("keydown", key);
    addEventListener("resize", resize);
    return () => {
      removeEventListener("keydown", key);
      removeEventListener("resize", resize);
    };
  }, [open]);
  return (
    <header className="site-header">
      <a
        className="brand"
        href="#home"
        aria-label={`${profile.name}, Home`}
        onClick={() => setOpen(false)}
      >
        <BrandMark />
        <span>{profile.name}</span>
      </a>
      <nav
        id="main-navigation"
        className={`navigation ${open ? "is-open" : ""}`}
        aria-label="Main navigation"
      >
        {links.map((label) => (
          <a
            key={label}
            href={`#${label.toLowerCase()}`}
            aria-current={
              active === label.toLowerCase() ? "location" : undefined
            }
            onClick={() => setOpen(false)}
          >
            {active === label.toLowerCase() && (
              <motion.span
                className="nav-active"
                layoutId="navigation-active"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
            <span className="nav-text">{label}</span>
          </a>
        ))}
      </nav>
      <a className="header-contact" href="#contact">
        <span className="arrow-circle">
          <ArrowUpRight size={20} aria-hidden="true" />
        </span>
        <span>Let’s talk</span>
      </a>
      <button
        className="menu-toggle"
        ref={toggle}
        aria-controls="main-navigation"
        aria-expanded={open}
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
        <span>{open ? "Close" : "Menu"}</span>
      </button>
    </header>
  );
}
