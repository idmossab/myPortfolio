import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../content/portfolio';
const links = ['Home', 'Projects', 'About', 'Contact'];
export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => {
      let current = 'home';
      for (const name of links) {
        const id = name.toLowerCase(); const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 160) current = id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 12) current = 'contact';
      setActive(current);
    };
    update(); addEventListener('scroll', update, { passive: true }); addEventListener('resize', update);
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); menuButton.current?.focus(); } };
    const resize = () => { if (innerWidth > 700) setOpen(false); };
    addEventListener('keydown', key); addEventListener('resize', resize);
    return () => { removeEventListener('keydown', key); removeEventListener('resize', resize); };
  }, [open]);
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" onClick={() => setOpen(false)}>Mossab Id<span aria-hidden="true">.</span></a>
      <button className="menu-toggle" ref={menuButton} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '−' : '+'}</span></button>
      <nav id="main-navigation" aria-label="Main navigation" className={open ? 'navigation is-open' : 'navigation'}>{links.map(label => <a key={label} href={`#${label.toLowerCase()}`} aria-current={active === label.toLowerCase() ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}</nav>
      <a className="header-github" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
    </header>
  );
}
