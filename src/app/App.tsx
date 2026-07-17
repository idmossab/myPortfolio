import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "motion/react";
import {
  Github, Linkedin, Mail, MapPin, Download,
  ChevronLeft, ChevronRight, Menu, X, Database, Cpu, Wrench,
  Server, Monitor, Send, Star, Globe, Terminal, ArrowUpRight,
  UserRound, Braces, FolderKanban, BriefcaseBusiness,
} from "lucide-react";

// ─── TECH LOGO SVGS ───────────────────────────────────────────────────────────

const TechSVG: Record<string, React.ReactElement> = {
  React: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <circle cx="22" cy="22" r="3.5" fill="currentColor" stroke="none" />
      <ellipse cx="22" cy="22" rx="19" ry="7.5" />
      <ellipse cx="22" cy="22" rx="19" ry="7.5" transform="rotate(60 22 22)" />
      <ellipse cx="22" cy="22" rx="19" ry="7.5" transform="rotate(120 22 22)" />
    </svg>
  ),
  JavaScript: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="3" y="3" width="38" height="38" rx="4" />
      <text x="22" y="30" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="monospace" fill="currentColor" stroke="none">JS</text>
    </svg>
  ),
  TypeScript: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="3" y="3" width="38" height="38" rx="4" />
      <text x="22" y="30" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="monospace" fill="currentColor" stroke="none">TS</text>
    </svg>
  ),
  HTML5: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <polygon points="22,2 40,8 35,42 22,46 9,42 4,8" />
      <text x="22" y="29" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="monospace" fill="currentColor" stroke="none">HTML5</text>
    </svg>
  ),
  CSS3: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <polygon points="22,2 40,8 35,42 22,46 9,42 4,8" />
      <text x="22" y="29" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="monospace" fill="currentColor" stroke="none">CSS3</text>
    </svg>
  ),
  "Node.js": (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <polygon points="22,2 40,12 40,32 22,42 4,32 4,12" />
      <text x="22" y="26" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="monospace" fill="currentColor" stroke="none">NODE</text>
    </svg>
  ),
  Python: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <path d="M15,4 C11,4 9,7 9,11 L9,20 L22,20 L22,24 L7,24 C5,24 3,26 3,30 L3,33 C3,37 5,40 9,40 L15,40 C19,40 22,37 22,33 L22,24" />
      <path d="M29,40 C33,40 35,37 35,33 L35,24 L22,24 L22,20 L37,20 C39,20 41,18 41,14 L41,11 C41,7 39,4 35,4 L29,4 C25,4 22,7 22,11 L22,20" />
      <circle cx="15" cy="12" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="29" cy="32" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  ),
  Go: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <circle cx="22" cy="22" r="19" />
      <text x="22" y="28" textAnchor="middle" fontSize="17" fontWeight="700" fontFamily="monospace" fill="currentColor" stroke="none">Go</text>
    </svg>
  ),
  PHP: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <ellipse cx="22" cy="22" rx="19" ry="12" />
      <text x="22" y="26" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace" fill="currentColor" stroke="none">php</text>
    </svg>
  ),
  Laravel: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7,38 L7,10 L20,5 L28,16 L40,12 L35,34 L20,40 Z" />
      <path d="M7,10 L20,16 L20,40" />
      <path d="M20,16 L40,12" />
    </svg>
  ),
  Docker: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="4" y="13" width="6" height="6" rx="1" />
      <rect x="12" y="13" width="6" height="6" rx="1" />
      <rect x="20" y="13" width="6" height="6" rx="1" />
      <rect x="20" y="6" width="6" height="6" rx="1" />
      <rect x="12" y="6" width="6" height="6" rx="1" />
      <rect x="28" y="13" width="6" height="6" rx="1" />
      <path d="M4,21 Q4,32 16,32 L32,32 Q40,32 40,25 Q40,21 36,20 C36,15 32,14 30,15" />
      <path d="M38,22 C43,22 44,17 41,15" strokeLinecap="round" />
    </svg>
  ),
  Git: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <circle cx="13" cy="9" r="4.5" />
      <circle cx="31" cy="9" r="4.5" />
      <circle cx="22" cy="35" r="4.5" />
      <line x1="13" y1="13.5" x2="13" y2="25" />
      <path d="M13,25 Q13,30 22,30" />
      <line x1="31" y1="13.5" x2="31" y2="25" />
      <path d="M31,25 Q31,30 22,30" />
    </svg>
  ),
  Linux: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <ellipse cx="22" cy="17" rx="11" ry="14" />
      <ellipse cx="22" cy="33" rx="14" ry="9" />
      <circle cx="18" cy="14" r="2" fill="currentColor" stroke="none" />
      <circle cx="26" cy="14" r="2" fill="currentColor" stroke="none" />
      <path d="M18,21 Q22,24 26,21" strokeLinecap="round" />
      <line x1="11" y1="40" x2="16" y2="34" strokeLinecap="round" />
      <line x1="33" y1="40" x2="28" y2="34" strokeLinecap="round" />
    </svg>
  ),
  MySQL: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <ellipse cx="22" cy="11" rx="15" ry="6" />
      <line x1="7" y1="11" x2="7" y2="33" />
      <line x1="37" y1="11" x2="37" y2="33" />
      <ellipse cx="22" cy="33" rx="15" ry="6" />
      <ellipse cx="22" cy="22" rx="15" ry="6" />
    </svg>
  ),
  PostgreSQL: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <ellipse cx="20" cy="11" rx="14" ry="6" />
      <line x1="6" y1="11" x2="6" y2="33" />
      <line x1="34" y1="11" x2="34" y2="33" />
      <ellipse cx="20" cy="33" rx="14" ry="6" />
      <path d="M34,11 C41,9 43,22 37,27" strokeLinecap="round" />
      <text x="20" y="26" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="600" fill="currentColor" stroke="none">PG</text>
    </svg>
  ),
  MongoDB: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <path d="M22,3 C22,3 9,16 9,27 C9,35 15,41 22,41 C29,41 35,35 35,27 C35,16 22,3 22,3 Z" />
      <line x1="22" y1="25" x2="22" y2="41" />
    </svg>
  ),
  OpenAI: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <path d="M22,7 L27,13 L34,10 L34,18 L41,22 L34,26 L34,34 L27,31 L22,37 L17,31 L10,34 L10,26 L3,22 L10,18 L10,10 L17,13 Z" />
      <circle cx="22" cy="22" r="5.5" />
    </svg>
  ),
  n8n: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="2" y="9" width="40" height="26" rx="9" />
      <text x="22" y="27" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace" fill="currentColor" stroke="none">n8n</text>
    </svg>
  ),
  Figma: (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="9" y="4" width="13" height="13" rx="6.5" />
      <rect x="22" y="4" width="13" height="13" rx="5" />
      <rect x="9" y="17" width="13" height="13" rx="5" />
      <circle cx="28.5" cy="23.5" r="6.5" />
      <rect x="9" y="30" width="13" height="13" rx="5" />
    </svg>
  ),
  "VS Code": (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M31,4 L11,20 L31,36 L41,30 L41,14 Z" />
      <path d="M31,4 L3,17 L11,20 L3,23 L31,36" />
      <line x1="3" y1="17" x2="11" y2="20" />
      <line x1="3" y1="23" x2="11" y2="20" />
    </svg>
  ),
};

// ─── FLOATING LOGO CONFIG ─────────────────────────────────────────────────────

const LOGOS_CONFIG = [
  { name: "React",       x: 7,  y: 14, size: 54, depth: 0.3, dur: 22, del: 0,  dir: 0 },
  { name: "JavaScript", x: 88, y: 18, size: 44, depth: 0.5, dur: 28, del: 3,  dir: 1 },
  { name: "TypeScript", x: 4,  y: 54, size: 42, depth: 0.4, dur: 20, del: 6,  dir: 2 },
  { name: "HTML5",      x: 91, y: 60, size: 48, depth: 0.6, dur: 26, del: 1,  dir: 3 },
  { name: "CSS3",       x: 14, y: 82, size: 40, depth: 0.2, dur: 33, del: 9,  dir: 0 },
  { name: "Node.js",    x: 83, y: 76, size: 52, depth: 0.7, dur: 19, del: 4,  dir: 1 },
  { name: "Python",     x: 3,  y: 34, size: 46, depth: 0.35,dur: 25, del: 12, dir: 2 },
  { name: "Go",         x: 94, y: 40, size: 50, depth: 0.5, dur: 23, del: 2,  dir: 3 },
  { name: "PHP",        x: 23, y: 8,  size: 44, depth: 0.25,dur: 30, del: 7,  dir: 0 },
  { name: "Laravel",    x: 77, y: 89, size: 48, depth: 0.45,dur: 21, del: 5,  dir: 1 },
  { name: "Docker",     x: 71, y: 5,  size: 56, depth: 0.6, dur: 27, del: 10, dir: 2 },
  { name: "Git",        x: 9,  y: 91, size: 42, depth: 0.3, dur: 24, del: 14, dir: 3 },
  { name: "Linux",      x: 89, y: 50, size: 50, depth: 0.55,dur: 18, del: 16, dir: 0 },
  { name: "MySQL",      x: 29, y: 93, size: 44, depth: 0.4, dur: 29, del: 6,  dir: 1 },
  { name: "PostgreSQL", x: 4,  y: 70, size: 48, depth: 0.35,dur: 22, del: 11, dir: 2 },
  { name: "MongoDB",    x: 90, y: 30, size: 46, depth: 0.5, dur: 25, del: 15, dir: 3 },
  { name: "OpenAI",     x: 55, y: 4,  size: 54, depth: 0.45,dur: 20, del: 3,  dir: 0 },
  { name: "n8n",        x: 60, y: 95, size: 42, depth: 0.3, dur: 28, del: 8,  dir: 1 },
  { name: "Figma",      x: 40, y: 7,  size: 48, depth: 0.6, dur: 23, del: 13, dir: 2 },
  { name: "VS Code",    x: 49, y: 92, size: 52, depth: 0.4, dur: 26, del: 5,  dir: 3 },
];

// ─── DATA ─────────────────────────────────────────────────────────────────────

const skillCategories = [
  {
    category: "Frontend",
    icon: <Monitor size={18} />,
    gradient: "linear-gradient(135deg, #3B82F6, #22D3EE)",
    items: ["HTML", "CSS", "JavaScript"],
  },
  {
    category: "Backend",
    icon: <Server size={18} />,
    gradient: "linear-gradient(135deg, #8B5CF6, #A78BFA)",
    items: ["PHP", "Laravel", "Go"],
  },
  {
    category: "Database",
    icon: <Database size={18} />,
    gradient: "linear-gradient(135deg, #10B981, #34D399)",
    items: ["MySQL", "PostgreSQL"],
  },
  {
    category: "Automation & AI",
    icon: <Cpu size={18} />,
    gradient: "linear-gradient(135deg, #F59E0B, #FBBF24)",
    items: ["n8n", "OpenAI API", "Webhooks", "AI Agents"],
  },
  {
    category: "Tools",
    icon: <Wrench size={18} />,
    gradient: "linear-gradient(135deg, #EC4899, #F472B6)",
    items: ["Git", "Docker", "Linux", "Figma", "VS Code"],
  },
];

const projects = [
  {
    title: "AI Automation Platform",
    description: "End-to-end workflow automation using n8n, OpenAI, and custom webhooks. Saves clients 500+ hours monthly.",
    tech: ["n8n", "OpenAI", "Node.js", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=640&h=360&fit=crop&auto=format",
  },
  {
    title: "SaaS Analytics Dashboard",
    description: "Full-stack analytics platform with real-time visualization, user segmentation, and automated reporting.",
    tech: ["Laravel", "Vue.js", "MySQL", "Redis"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=640&h=360&fit=crop&auto=format",
  },
  {
    title: "E-Commerce Engine",
    description: "High-performance e-commerce solution with AI-powered recommendations and real-time inventory.",
    tech: ["Go", "React", "PostgreSQL", "Docker"],
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=640&h=360&fit=crop&auto=format",
  },
  {
    title: "AI Chat Interface",
    description: "Custom GPT-powered conversational interface with persistent memory, tool use, and multi-model routing.",
    tech: ["Python", "OpenAI API", "FastAPI", "React"],
    image: "https://images.unsplash.com/photo-1676299081847-824916de030a?w=640&h=360&fit=crop&auto=format",
  },
  {
    title: "Real-time Collaboration",
    description: "WebSocket document editor with operational transformation, conflict resolution, and version history.",
    tech: ["Go", "WebSockets", "React", "Redis"],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=640&h=360&fit=crop&auto=format",
  },
  {
    title: "DevOps Pipeline Manager",
    description: "CI/CD visualization and orchestration tool with Kubernetes integration and rollback capabilities.",
    tech: ["Docker", "K8s", "React", "Go"],
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=640&h=360&fit=crop&auto=format",
  },
];

const experiences = [
  {
    role: "Senior Software Developer & AI Engineer",
    company: "TechVision Labs",
    period: "2022 — Present",
    description: "Leading AI automation pipeline development and full-stack architecture. Integrating LLM-powered workflows that save clients 500+ hours per month.",
  },
  {
    role: "Full Stack Developer",
    company: "Digital Horizons",
    period: "2020 — 2022",
    description: "Built and scaled multiple SaaS products with Laravel and Vue.js. Reduced deployment time by 60% through comprehensive Docker containerization.",
  },
  {
    role: "Backend Developer",
    company: "Nexus Solutions",
    period: "2018 — 2020",
    description: "Developed high-throughput REST APIs and optimized database schemas. Improved test coverage from 20% to 85% with automated testing suites.",
  },
  {
    role: "Junior Web Developer",
    company: "Creative Studio Maroc",
    period: "2016 — 2018",
    description: "Built responsive websites for regional clients. Introduced Git-based workflows and modern frontend tooling across the team.",
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO, TechVision Labs",
    initials: "SC",
    gradient: "linear-gradient(135deg, #3B82F6, #22D3EE)",
    text: "Mossab delivered an AI automation system that cut our manual processing time by 80%. His deep understanding of both backend architecture and AI tooling is genuinely rare in the industry.",
  },
  {
    name: "James Whitfield",
    role: "Founder, Digital Horizons",
    initials: "JW",
    gradient: "linear-gradient(135deg, #8B5CF6, #A78BFA)",
    text: "Working with Mossab was a turning point for our platform. He rebuilt our entire backend in Go, dropping average response times from 800ms to under 50ms. An exceptional engineer.",
  },
  {
    name: "Amira Benali",
    role: "Product Manager, Nexus Solutions",
    initials: "AB",
    gradient: "linear-gradient(135deg, #10B981, #34D399)",
    text: "Mossab has an extraordinary ability to translate complex business requirements into elegant technical solutions. The automation workflows scaled beautifully under load.",
  },
  {
    name: "Carlos Mendez",
    role: "Lead Engineer, CloudBase",
    initials: "CM",
    gradient: "linear-gradient(135deg, #F59E0B, #FBBF24)",
    text: "Outstanding developer with a rare blend of AI expertise and solid software engineering fundamentals. The n8n workflows he built save our team hundreds of hours each month.",
  },
];

// ─── CURSOR GLOW ──────────────────────────────────────────────────────────────

function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -400, y: -400, tx: -400, ty: -400 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
    };
    window.addEventListener("mousemove", move, { passive: true });
    let raf: number;
    const tick = () => {
      pos.current.x += (pos.current.tx - pos.current.x) * 0.08;
      pos.current.y += (pos.current.ty - pos.current.y) * 0.08;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${pos.current.x - 200}px, ${pos.current.y - 200}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed z-[5] top-0 left-0"
      style={{
        width: 400,
        height: 400,
        background: "radial-gradient(circle, rgba(99,102,241,0.13) 0%, rgba(124,58,237,0.06) 40%, transparent 70%)",
        borderRadius: "50%",
      }}
    />
  );
}

// ─── FLOATING LOGOS ───────────────────────────────────────────────────────────

function FloatingLogos() {
  const outerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mouse = useRef({ x: 0, y: 0, cx: 0, cy: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    let raf: number;
    const tick = () => {
      mouse.current.cx += (mouse.current.x - mouse.current.cx) * 0.04;
      mouse.current.cy += (mouse.current.y - mouse.current.cy) * 0.04;
      outerRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = LOGOS_CONFIG[i].depth;
        const tx = mouse.current.cx * d * 28;
        const ty = mouse.current.cy * d * 18;
        el.style.transform = `translate(${tx}px, ${ty}px)`;
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const ANIM_NAMES = ["lgFloat0", "lgFloat1", "lgFloat2", "lgFloat3"];

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {LOGOS_CONFIG.map((cfg, i) => (
        <div
          key={cfg.name}
          ref={(el) => { outerRefs.current[i] = el; }}
          className="absolute will-change-transform"
          style={{ left: `${cfg.x}%`, top: `${cfg.y}%` }}
        >
          <div
            className="text-white"
            style={{
              width: cfg.size,
              height: cfg.size,
              opacity: 0.09 + (i % 4) * 0.015,
              animation: `${ANIM_NAMES[cfg.dir]} ${cfg.dur}s ease-in-out infinite`,
              animationDelay: `${cfg.del}s`,
              filter: "drop-shadow(0 0 6px rgba(99,102,241,0.4))",
            }}
          >
            {TechSVG[cfg.name]}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── AURORA BACKGROUND ────────────────────────────────────────────────────────

function AuroraBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Aurora layers */}
      <div
        className="absolute rounded-full opacity-[0.18] blur-[80px]"
        style={{
          width: 700, height: 700,
          top: "-10%", left: "-15%",
          background: "radial-gradient(circle, #4F46E5 0%, #7C3AED 40%, transparent 70%)",
          animation: "aurora1 18s ease-in-out infinite",
        }}
      />
      <div
        className="absolute rounded-full opacity-[0.14] blur-[100px]"
        style={{
          width: 600, height: 600,
          top: "30%", right: "-10%",
          background: "radial-gradient(circle, #2563EB 0%, #4F46E5 40%, transparent 70%)",
          animation: "aurora2 22s ease-in-out infinite",
          animationDelay: "6s",
        }}
      />
      <div
        className="absolute rounded-full opacity-[0.12] blur-[120px]"
        style={{
          width: 500, height: 500,
          bottom: "-5%", left: "30%",
          background: "radial-gradient(circle, #7C3AED 0%, #06B6D4 40%, transparent 70%)",
          animation: "aurora3 26s ease-in-out infinite",
          animationDelay: "12s",
        }}
      />
      <div
        className="absolute rounded-full opacity-[0.10] blur-[90px]"
        style={{
          width: 450, height: 450,
          top: "55%", left: "5%",
          background: "radial-gradient(circle, #0EA5E9 0%, #6366F1 40%, transparent 70%)",
          animation: "aurora1 30s ease-in-out infinite reverse",
          animationDelay: "4s",
        }}
      />

      {/* Mesh gradient overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(ellipse at 20% 20%, rgba(99,102,241,1) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(124,58,237,1) 0%, transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(6,182,212,0.5) 0%, transparent 60%)",
        }}
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Noise texture via SVG */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.025]">
        <filter id="noise-filter">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-filter)" />
      </svg>
    </div>
  );
}

// ─── PARTICLES ────────────────────────────────────────────────────────────────

const PARTICLES = Array.from({ length: 36 }, (_, i) => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 1 + Math.random() * 2,
  dur: 12 + Math.random() * 20,
  del: Math.random() * 15,
  anim: i % 4,
}));

function Particles() {
  return (
    <div className="fixed inset-0 z-[2] pointer-events-none overflow-hidden">
      {PARTICLES.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: 0.15 + Math.random() * 0.2,
            animation: `particle${p.anim} ${p.dur}s ease-in-out infinite`,
            animationDelay: `${p.del}s`,
            boxShadow: `0 0 ${p.size * 2}px rgba(99,102,241,0.8)`,
          }}
        />
      ))}
    </div>
  );
}

// ─── LIGHT TRAILS ─────────────────────────────────────────────────────────────

function LightTrails() {
  return (
    <div className="fixed inset-0 z-[2] pointer-events-none overflow-hidden">
      {[
        { x1: "10%", y1: "0%",  x2: "40%",  y2: "100%", del: 0,  dur: 8  },
        { x1: "70%", y1: "0%",  x2: "95%",  y2: "100%", del: 3,  dur: 11 },
        { x1: "85%", y1: "20%", x2: "55%",  y2: "100%", del: 6,  dur: 9  },
        { x1: "30%", y1: "0%",  x2: "5%",   y2: "80%",  del: 9,  dur: 13 },
        { x1: "50%", y1: "10%", x2: "80%",  y2: "90%",  del: 12, dur: 10 },
        { x1: "15%", y1: "30%", x2: "45%",  y2: "100%", del: 15, dur: 12 },
      ].map((t, i) => (
        <svg key={i} className="absolute inset-0 w-full h-full" style={{ overflow: "visible" }}>
          <defs>
            <linearGradient id={`tg${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(99,102,241,0)" />
              <stop offset="45%" stopColor="rgba(99,102,241,0.38)" />
              <stop offset="100%" stopColor="rgba(124,58,237,0)" />
            </linearGradient>
          </defs>
          <line
            x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
            stroke={`url(#tg${i})`}
            strokeWidth="1"
            style={{
              animation: `trailFade ${t.dur}s ease-in-out infinite`,
              animationDelay: `${t.del}s`,
            }}
          />
        </svg>
      ))}
    </div>
  );
}

// ─── LOADING SCREEN ───────────────────────────────────────────────────────────

function LoadingScreen({ done }: { done: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: done ? 0 : 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ background: "#0B0F19", pointerEvents: done ? "none" : "all" }}
    >
      {/* Animated logo */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col items-center gap-6"
      >
        <div className="relative">
          <div
            className="text-6xl font-black bg-clip-text text-transparent"
            style={{ backgroundImage: "linear-gradient(135deg, #60A5FA, #A78BFA, #F472B6)" }}
          >
            M.
          </div>
          <div
            className="absolute inset-0 rounded-full blur-2xl opacity-50"
            style={{ background: "radial-gradient(circle, #4F46E5, transparent)", transform: "scale(2)" }}
          />
        </div>

        {/* Progress bar */}
        <div className="w-48 h-px rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="h-full rounded-full"
            style={{ backgroundImage: "linear-gradient(90deg, #4F46E5, #7C3AED, #60A5FA)" }}
          />
        </div>

        <p className="text-white/30 text-xs tracking-[0.3em] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          Loading...
        </p>
      </motion.div>
    </motion.div>
  );
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-blue-400 tracking-widest uppercase mb-4" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
      {children}
    </div>
  );
}

function MagneticButton({
  children,
  className = "",
  style,
  href,
  type,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({ x: (e.clientX - cx) * 0.28, y: (e.clientY - cy) * 0.28 });
  }, []);

  const onLeave = useCallback(() => setOffset({ x: 0, y: 0 }), []);

  const sharedStyle: React.CSSProperties = {
    transform: `translate(${offset.x}px, ${offset.y}px)`,
    transition: "transform 0.35s cubic-bezier(0.23,1,0.32,1)",
    ...style,
  };

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={className}
        style={sharedStyle}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type || "button"}
      className={className}
      style={sharedStyle}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

function TiltCard({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 50 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * -12;
    const gx = ((e.clientX - rect.left) / rect.width) * 100;
    const gy = ((e.clientY - rect.top) / rect.height) * 100;
    setTilt({ x: rx, y: ry, gx, gy });
  };

  const onLeave = () => setTilt({ x: 0, y: 0, gx: 50, gy: 50 });

  return (
    <div
      ref={ref}
      className={`transition-all duration-200 ${className}`}
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transformStyle: "preserve-3d",
        ...style,
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* Glow follow */}
      <div
        className="absolute inset-0 rounded-[20px] pointer-events-none opacity-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(99,102,241,0.15) 0%, transparent 60%)`,
          opacity: tilt.x !== 0 || tilt.y !== 0 ? 1 : 0,
        }}
      />
      {children}
    </div>
  );
}

// ─── ABSTRACT ILLUSTRATION ────────────────────────────────────────────────────

function AbstractOrb() {
  return (
    <div className="relative w-full aspect-square max-w-[460px] mx-auto select-none">
      <div
        className="absolute inset-0 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #4F46E5 0%, #7C3AED 40%, transparent 70%)" }}
      />
      <svg viewBox="0 0 480 480" className="w-full h-full relative z-10" style={{ animation: "floatY 7s ease-in-out infinite" }}>
        <defs>
          <radialGradient id="sph" cx="36%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#818CF8" />
            <stop offset="42%" stopColor="#4338CA" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </radialGradient>
          <radialGradient id="orb1" cx="38%" cy="32%" r="62%">
            <stop offset="0%" stopColor="#C4B5FD" /><stop offset="100%" stopColor="#7C3AED" />
          </radialGradient>
          <radialGradient id="orb2" cx="38%" cy="32%" r="62%">
            <stop offset="0%" stopColor="#93C5FD" /><stop offset="100%" stopColor="#2563EB" />
          </radialGradient>
          <radialGradient id="orb3" cx="38%" cy="32%" r="62%">
            <stop offset="0%" stopColor="#F9A8D4" /><stop offset="100%" stopColor="#DB2777" />
          </radialGradient>
          <linearGradient id="rg1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4F46E5" stopOpacity="0" />
            <stop offset="30%" stopColor="#818CF8" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#7C3AED" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rg2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
            <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rg3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#DB2777" stopOpacity="0" />
            <stop offset="50%" stopColor="#F472B6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#DB2777" stopOpacity="0" />
          </linearGradient>
          <filter id="fg">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <circle cx="240" cy="240" r="215" fill="none" stroke="#4F46E5" strokeWidth="1" strokeOpacity="0.12" strokeDasharray="3 8" />
        <circle cx="240" cy="240" r="140" fill="url(#sph)" />
        <g style={{ transformOrigin: "240px 240px", animation: "spinSlow 22s linear infinite" }}>
          <ellipse cx="240" cy="240" rx="200" ry="58" fill="none" stroke="url(#rg1)" strokeWidth="2.5" transform="rotate(-28 240 240)" />
          <circle cx="426" cy="260" r="16" fill="url(#orb1)" filter="url(#fg)" transform="rotate(-28 240 240)" />
        </g>
        <g style={{ transformOrigin: "240px 240px", animation: "spinSlow 17s linear infinite reverse" }}>
          <ellipse cx="240" cy="240" rx="178" ry="50" fill="none" stroke="url(#rg2)" strokeWidth="2" transform="rotate(22 240 240)" />
          <circle cx="65" cy="228" r="12" fill="url(#orb2)" filter="url(#fg)" transform="rotate(22 240 240)" />
        </g>
        <g style={{ transformOrigin: "240px 240px", animation: "spinSlow 28s linear infinite" }}>
          <ellipse cx="240" cy="240" rx="155" ry="44" fill="none" stroke="url(#rg3)" strokeWidth="1.5" transform="rotate(60 240 240)" />
          <circle cx="240" cy="64" r="10" fill="url(#orb3)" filter="url(#fg)" transform="rotate(60 240 240)" />
        </g>
        <ellipse cx="200" cy="193" rx="42" ry="24" fill="white" fillOpacity="0.1" transform="rotate(-30 200 193)" />
        <ellipse cx="210" cy="198" rx="16" ry="8" fill="white" fillOpacity="0.18" transform="rotate(-30 210 198)" />
        {[
          { cx: 205, cy: 268, r: 5, color: "#C4B5FD" },
          { cx: 278, cy: 222, r: 4, color: "#93C5FD" },
          { cx: 258, cy: 302, r: 6, color: "#A78BFA" },
          { cx: 195, cy: 230, r: 3.5, color: "#F9A8D4" },
          { cx: 285, cy: 272, r: 4, color: "#86EFAC" },
        ].map((n, i) => (
          <circle key={i} cx={n.cx} cy={n.cy} r={n.r} fill={n.color} fillOpacity="0.95" filter="url(#fg)" />
        ))}
        <line x1="205" y1="268" x2="278" y2="222" stroke="#818CF8" strokeWidth="1" strokeOpacity="0.3" />
        <line x1="278" y1="222" x2="258" y2="302" stroke="#818CF8" strokeWidth="1" strokeOpacity="0.3" />
        <line x1="258" y1="302" x2="205" y2="268" stroke="#818CF8" strokeWidth="1" strokeOpacity="0.3" />
        <line x1="195" y1="230" x2="278" y2="222" stroke="#818CF8" strokeWidth="1" strokeOpacity="0.2" />
        <line x1="285" y1="272" x2="258" y2="302" stroke="#818CF8" strokeWidth="1" strokeOpacity="0.2" />
        {[
          [108, 118, 3.5, "#818CF8"], [372, 145, 3, "#60A5FA"], [395, 355, 4, "#A78BFA"],
          [88, 362, 3, "#F472B6"], [325, 78, 3.5, "#34D399"], [148, 405, 3, "#60A5FA"],
        ].map(([cx, cy, r, color], i) => (
          <circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill={color as string} fillOpacity="0.5" filter="url(#fg)" />
        ))}
      </svg>
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

function Navbar({ loaded }: { loaded: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<string | null>(null);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const sectionIds = ["about", "skills", "projects", "experience", "contact"];

    const updateActiveLink = () => {
      const readingLine = window.innerHeight * 0.4;
      let currentSection: string | null = null;

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= readingLine) {
          currentSection = id;
        }
      });

      setActiveLink(currentSection ? currentSection.charAt(0).toUpperCase() + currentSection.slice(1) : null);
    };

    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    window.addEventListener("resize", updateActiveLink);
    return () => {
      window.removeEventListener("scroll", updateActiveLink);
      window.removeEventListener("resize", updateActiveLink);
    };
  }, []);

  const links = [
    { label: "About", icon: UserRound },
    { label: "Skills", icon: Braces },
    { label: "Projects", icon: FolderKanban },
    { label: "Experience", icon: BriefcaseBusiness },
    { label: "Contact", icon: Mail },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={loaded ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3 border-b border-white/5" : "py-6"}`}
      style={scrolled ? { background: "rgba(11,15,25,0.82)", backdropFilter: "blur(24px) saturate(1.5)" } : {}}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-xl font-black tracking-tight">
          <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #60A5FA, #A78BFA)" }}>
            Mossab.
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {links.map(({ label, icon: Icon }) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              onClick={() => setActiveLink(label)}
              aria-current={activeLink === label ? "page" : undefined}
              className={`flex items-center gap-1.5 text-sm transition-colors duration-200 ${activeLink === label ? "text-white" : "text-white/50 hover:text-white/80"}`}
            >
              <Icon size={14} strokeWidth={1.8} />
              {label}
            </a>
          ))}
        </div>

        <MagneticButton
          href="#contact"
          className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium text-white"
          style={{ backgroundImage: "linear-gradient(135deg, #4F46E5, #7C3AED)" }}
        >
          Hire Me
        </MagneticButton>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white/60 hover:text-white transition-colors">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 border-b border-white/10 px-6 py-5 flex flex-col gap-4" style={{ background: "rgba(11,15,25,0.96)", backdropFilter: "blur(24px)" }}>
          {links.map(({ label, icon: Icon }) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              onClick={() => { setActiveLink(label); setMenuOpen(false); }}
              aria-current={activeLink === label ? "page" : undefined}
              className={`flex items-center gap-2 py-1 text-sm transition-colors ${activeLink === label ? "text-white" : "text-white/60 hover:text-white/80"}`}
            >
              <Icon size={15} strokeWidth={1.8} />
              {label}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function HeroSection({ loaded }: { loaded: boolean }) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-6 w-full py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/30 text-xs text-emerald-400" style={{ background: "rgba(16,185,129,0.08)", fontFamily: "'JetBrains Mono', monospace" }}>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for new projects
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
              className="text-5xl sm:text-6xl lg:text-[5.5rem] font-black leading-[1.04] tracking-tight"
            >
              Hi, I&apos;m{" "}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #60A5FA 0%, #A78BFA 55%, #F472B6 100%)" }}>
                Mossab.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="text-sm text-white/40 tracking-[0.2em]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Software Developer &nbsp;&middot;&nbsp; AI Automation Engineer
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.75 }}
              className="text-white/58 text-lg leading-relaxed max-w-[460px]"
            >
              I build modern web applications, AI automations, and scalable digital solutions that help businesses move faster and smarter.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.88 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <MagneticButton
                href="#projects"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-sm shadow-lg shadow-indigo-500/20"
                style={{ backgroundImage: "linear-gradient(135deg, #4F46E5, #7C3AED)" }}
              >
                View Projects <ArrowUpRight size={15} />
              </MagneticButton>
              <MagneticButton
                href="#"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm text-white/75 border border-white/12"
                style={{ background: "rgba(255,255,255,0.05)" }}
              >
                <Download size={15} /> Download CV
              </MagneticButton>
              <MagneticButton
                href="#contact"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm text-white/75 border border-white/12"
                style={{ background: "rgba(255,255,255,0.05)" }}
              >
                Contact Me
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="flex gap-8 pt-4 border-t border-white/8"
            >
              {[
                { value: "8+", label: "Years Experience" },
                { value: "50+", label: "Projects Delivered" },
                { value: "30+", label: "Happy Clients" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-black bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #60A5FA, #A78BFA)" }}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/35 mt-0.5" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={loaded ? { opacity: 1, scale: 1, rotate: 0 } : {}}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <AbstractOrb />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────

function AnimatedBar({ pct, gradient }: { pct: number; gradient: string }) {
  return (
    <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
      <motion.div
        className="h-full rounded-full"
        initial={{ width: "0%" }}
        whileInView={{ width: `${pct}%` }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        style={{ backgroundImage: gradient }}
      />
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-16">
          <SectionLabel>About Me</SectionLabel>
          <h2 className="text-4xl sm:text-5xl font-black">The story <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #60A5FA, #A78BFA)" }}>behind the code</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="lg:col-span-2 flex flex-col gap-5">
            <div className="relative w-full aspect-square rounded-[24px] overflow-hidden" style={{ background: "linear-gradient(135deg, #1E1B4B 0%, #312E81 50%, #4C1D95 100%)" }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-8xl font-black bg-clip-text text-transparent select-none" style={{ backgroundImage: "linear-gradient(135deg, #60A5FA, #A78BFA, #F472B6)" }}>M</span>
              </div>
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 30% 70%, rgba(96,165,250,0.3) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(167,139,250,0.3) 0%, transparent 50%)" }} />
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-blue-400/35 rounded-tl-xl" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-purple-400/35 rounded-br-xl" />
            </div>

            <div className="rounded-[20px] border border-white/10 p-5" style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)" }}>
              <div className="flex flex-col gap-3.5">
                {[
                  { icon: <MapPin size={14} />, label: "Morocco — Remote Worldwide" },
                  { icon: <Mail size={14} />, label: "mossab@example.com" },
                  { icon: <Globe size={14} />, label: "mossab.dev" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-white/60">
                    <span className="text-blue-400 shrink-0">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[20px] border border-white/10 p-5" style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)" }}>
              <p className="text-xs text-white/35 uppercase tracking-widest mb-4" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Languages</p>
              <div className="flex flex-col gap-3.5">
                {[
                  { lang: "Arabic", level: "Native", pct: 100, g: "linear-gradient(90deg, #4F46E5, #7C3AED)" },
                  { lang: "French", level: "Fluent", pct: 88, g: "linear-gradient(90deg, #3B82F6, #22D3EE)" },
                  { lang: "English", level: "Professional", pct: 82, g: "linear-gradient(90deg, #8B5CF6, #A78BFA)" },
                ].map((l) => (
                  <div key={l.lang}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm text-white/80">{l.lang}</span>
                      <span className="text-xs text-blue-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{l.level}</span>
                    </div>
                    <AnimatedBar pct={l.pct} gradient={l.g} />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="lg:col-span-3 flex flex-col gap-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-4 leading-snug">Building the future,<br />one commit at a time.</h3>
              <p className="text-white/58 leading-relaxed mb-4">
                I&apos;m a Software Developer and AI Automation Engineer with over 8 years of experience building production-grade web applications and intelligent automation systems. My work sits at the intersection of clean software engineering and cutting-edge AI.
              </p>
              <p className="text-white/58 leading-relaxed">
                Based in Morocco, I work with clients globally — from early-stage startups to established companies — helping them build faster, automate smarter, and scale with confidence.
              </p>
            </div>

            <div>
              <p className="text-xs text-white/35 uppercase tracking-widest mb-4" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Education</p>
              <div className="flex flex-col gap-4">
                {[
                  { degree: "B.Sc. Computer Science", school: "Université Mohammed V, Rabat", year: "2016" },
                  { degree: "AI & ML Specialization", school: "Coursera / DeepLearning.AI", year: "2021" },
                ].map((edu) => (
                  <div key={edu.degree} className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 shrink-0" style={{ boxShadow: "0 0 8px rgba(96,165,250,0.6)" }} />
                    <div>
                      <p className="font-semibold text-sm text-white/90">{edu.degree}</p>
                      <p className="text-xs text-white/45 mt-0.5">{edu.school} · {edu.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { title: "Web Development", desc: "Full-stack apps with modern frameworks" },
                { title: "AI Automation", desc: "Intelligent workflows & LLM integrations" },
                { title: "API Design", desc: "RESTful & GraphQL scalable backends" },
                { title: "DevOps & Infra", desc: "Docker, CI/CD & cloud deployments" },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="rounded-[20px] border border-white/10 p-4 transition-all duration-300 hover:border-white/20 hover:-translate-y-0.5"
                  style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)" }}
                >
                  <p className="font-semibold text-sm text-white/90 mb-1">{item.title}</p>
                  <p className="text-xs text-white/45 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── SKILLS ───────────────────────────────────────────────────────────────────

function SkillsSection() {
  return (
    <section id="skills" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-16">
          <SectionLabel>Skills</SectionLabel>
          <h2 className="text-4xl sm:text-5xl font-black">Tools & <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #60A5FA, #A78BFA)" }}>technologies</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => (
            <motion.div key={cat.category} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.08 }} viewport={{ once: true }}>
              <TiltCard className="relative rounded-[20px] border border-white/10 h-full overflow-hidden" style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(24px)" }}>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0" style={{ background: cat.gradient }}>
                      {cat.icon}
                    </div>
                    <h3 className="font-semibold text-white/90">{cat.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <motion.span
                        key={item}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium border border-white/10 text-white/65 cursor-default"
                        style={{ background: "rgba(255,255,255,0.05)", fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.45 }} viewport={{ once: true }}>
            <div className="rounded-[20px] border border-dashed border-white/10 p-6 h-full" style={{ background: "rgba(255,255,255,0.02)" }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/10" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <Terminal size={18} className="text-white/30" />
                </div>
                <h3 className="font-semibold text-white/30">Currently Learning</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Rust", "WebAssembly", "LangChain", "RAG Systems"].map((item) => (
                  <span key={item} className="px-3 py-1.5 rounded-lg text-xs border border-white/6 text-white/25" style={{ background: "rgba(255,255,255,0.02)", fontFamily: "'JetBrains Mono', monospace" }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── PROJECTS ─────────────────────────────────────────────────────────────────

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      <TiltCard className="relative rounded-[20px] border border-white/10 overflow-hidden flex flex-col h-full" style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(24px)" }}>
        <div className="relative h-48 overflow-hidden bg-[#131827] shrink-0">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 opacity-75 group-hover:opacity-95"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(11,15,25,0.85) 0%, transparent 60%)" }} />
          <div className="absolute top-3 right-3 flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500/60" />
            <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
            <div className="w-2 h-2 rounded-full bg-green-500/60" />
          </div>
        </div>

        <div className="p-5 flex flex-col gap-3 flex-1">
          <h3 className="font-bold text-base text-white/92">{project.title}</h3>
          <p className="text-sm text-white/52 leading-relaxed flex-1">{project.description}</p>

          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span key={t} className="px-2.5 py-1 rounded-lg text-xs border border-indigo-500/20 text-indigo-300/85" style={{ background: "rgba(99,102,241,0.1)", fontFamily: "'JetBrains Mono', monospace" }}>
                {t}
              </span>
            ))}
          </div>

          <div className="flex gap-2 pt-1">
            <MagneticButton
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-white"
              style={{ backgroundImage: "linear-gradient(135deg, #4F46E5, #7C3AED)" }}
            >
              <Globe size={12} /> Live Demo
            </MagneticButton>
            <MagneticButton
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-white/65 border border-white/10"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <Github size={12} /> GitHub
            </MagneticButton>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-16">
          <SectionLabel>Projects</SectionLabel>
          <h2 className="text-4xl sm:text-5xl font-black">Featured <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #60A5FA, #A78BFA)" }}>work</span></h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => <ProjectCard key={project.title} project={project} index={i} />)}
        </div>
      </div>
    </section>
  );
}

// ─── EXPERIENCE ───────────────────────────────────────────────────────────────

function ExperienceSection() {
  return (
    <section id="experience" className="py-28 relative">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-16">
          <SectionLabel>Experience</SectionLabel>
          <h2 className="text-4xl sm:text-5xl font-black">Career <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #60A5FA, #A78BFA)" }}>journey</span></h2>
        </motion.div>

        <div className="flex flex-col gap-0">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              viewport={{ once: true }}
              className={`relative flex gap-6 ${i < experiences.length - 1 ? "pb-8" : ""}`}
            >
              <div className="flex flex-col items-center shrink-0">
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.12 + 0.2 }}
                  viewport={{ once: true }}
                  className="w-4 h-4 rounded-full border-2 border-blue-400 mt-5 z-10"
                  style={{ background: "#0B0F19", boxShadow: "0 0 16px rgba(96,165,250,0.7)" }}
                />
                {i < experiences.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0, originY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    transition={{ duration: 0.8, delay: i * 0.12 + 0.4, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="flex-1 w-px mt-2"
                    style={{ background: "linear-gradient(to bottom, rgba(96,165,250,0.4), rgba(167,139,250,0.15))", transformOrigin: "top" }}
                  />
                )}
              </div>

              <div
                className="flex-1 rounded-[20px] border border-white/10 p-6 mb-0 transition-all duration-300 hover:border-white/20 hover:-translate-y-0.5"
                style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(24px)" }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                  <div>
                    <h3 className="font-bold text-base text-white/92">{exp.role}</h3>
                    <p className="text-blue-400 text-sm font-medium mt-0.5">{exp.company}</p>
                  </div>
                  <span className="text-xs text-white/35 shrink-0" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{exp.period}</span>
                </div>
                <p className="text-sm text-white/55 leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const count = testimonials.length;
  const prev = () => setCurrent((c) => (c - 1 + count) % count);
  const next = () => setCurrent((c) => (c + 1) % count);
  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-28 relative">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-16">
          <SectionLabel>Testimonials</SectionLabel>
          <h2 className="text-4xl sm:text-5xl font-black">What clients <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #60A5FA, #A78BFA)" }}>say</span></h2>
        </motion.div>

        <div className="rounded-[24px] border border-white/10 p-8 sm:p-12 text-center relative overflow-hidden" style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(24px)" }}>
          <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(circle at 50% 0%, rgba(99,102,241,0.4), transparent 60%)" }} />

          <div className="relative z-10">
            <div className="flex justify-center gap-1 mb-7">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }} viewport={{ once: true }}>
                  <Star size={16} className="fill-yellow-400 text-yellow-400" />
                </motion.div>
              ))}
            </div>

            <motion.blockquote key={`q${current}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="text-lg sm:text-xl text-white/75 leading-relaxed mb-9 max-w-2xl mx-auto">
              &ldquo;{t.text}&rdquo;
            </motion.blockquote>

            <motion.div key={`a${current}`} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-base font-bold text-white" style={{ backgroundImage: t.gradient }}>
                {t.initials}
              </div>
              <p className="font-semibold text-white/90">{t.name}</p>
              <p className="text-sm text-white/45">{t.role}</p>
            </motion.div>
          </div>
        </div>

        <div className="flex justify-center items-center gap-4 mt-8">
          <MagneticButton
            onClick={prev}
            className="w-10 h-10 rounded-full border border-white/12 flex items-center justify-center text-white/50 hover:text-white hover:border-white/25 transition-all duration-200"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <ChevronLeft size={18} />
          </MagneticButton>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? 24 : 8,
                  height: 8,
                  background: i === current ? "linear-gradient(135deg, #60A5FA, #A78BFA)" : "rgba(255,255,255,0.2)",
                }}
              />
            ))}
          </div>

          <MagneticButton
            onClick={next}
            className="w-10 h-10 rounded-full border border-white/12 flex items-center justify-center text-white/50 hover:text-white hover:border-white/25 transition-all duration-200"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <ChevronRight size={18} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    }, 1400);
  };

  const inputBase = "w-full px-4 py-3 rounded-xl text-sm text-white/88 placeholder-white/28 outline-none transition-all duration-200 border";

  return (
    <section id="contact" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-16">
          <SectionLabel>Contact</SectionLabel>
          <h2 className="text-4xl sm:text-5xl font-black">
            Let&apos;s <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #60A5FA, #A78BFA)" }}>work together</span>
          </h2>
          <p className="mt-4 text-white/48 max-w-md mx-auto text-sm leading-relaxed">Have a project in mind? I&apos;d love to hear about it. I&apos;ll get back to you within 24 hours.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="lg:col-span-3">
            <div className="rounded-[24px] border border-white/10 p-7 sm:p-9" style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(24px)" }}>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className={inputBase} style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.1)" }} onFocus={(e) => { e.target.style.borderColor = "rgba(99,102,241,0.55)"; }} onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; }} />
                  <input type="email" placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className={inputBase} style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.1)" }} onFocus={(e) => { e.target.style.borderColor = "rgba(99,102,241,0.55)"; }} onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; }} />
                </div>
                <input type="text" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required className={inputBase} style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.1)" }} onFocus={(e) => { e.target.style.borderColor = "rgba(99,102,241,0.55)"; }} onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; }} />
                <textarea placeholder="Tell me about your project..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={6} className={`${inputBase} resize-none`} style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.1)" }} onFocus={(e) => { e.target.style.borderColor = "rgba(99,102,241,0.55)"; }} onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; }} />
                <MagneticButton
                  type="submit"
                  disabled={sending || sent}
                  className="flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white text-sm mt-1 disabled:opacity-60"
                  style={{ backgroundImage: "linear-gradient(135deg, #4F46E5, #7C3AED)" }}
                >
                  {sent ? "Message sent!" : sending ? <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" /> : <><Send size={15} /> Send Message</>}
                </MagneticButton>
              </form>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="lg:col-span-2 flex flex-col gap-4">
            {[
              { icon: <Mail size={19} />, label: "Email", value: "mossab@example.com", href: "mailto:mossab@example.com", gradient: "linear-gradient(135deg, #3B82F6, #22D3EE)" },
              { icon: <Github size={19} />, label: "GitHub", value: "github.com/mossab", href: "#", gradient: "linear-gradient(135deg, #8B5CF6, #A78BFA)" },
              { icon: <Linkedin size={19} />, label: "LinkedIn", value: "linkedin.com/in/mossab", href: "#", gradient: "linear-gradient(135deg, #0EA5E9, #38BDF8)" },
              { icon: <MapPin size={19} />, label: "Location", value: "Morocco — Remote Worldwide", href: null, gradient: "linear-gradient(135deg, #10B981, #34D399)" },
            ].map((item, i) => (
              <motion.div key={item.label} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                <div className="rounded-[20px] border border-white/10 p-5 transition-all duration-300 hover:border-white/20 hover:-translate-y-0.5" style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(24px)" }}>
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0" style={{ backgroundImage: item.gradient }}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-white/35 uppercase tracking-widest mb-0.5" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-sm text-white/75 hover:text-white transition-colors">{item.value}</a>
                      ) : (
                        <p className="text-sm text-white/75">{item.value}</p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="rounded-[20px] p-5 border border-emerald-500/20 flex items-center gap-3" style={{ background: "rgba(16,185,129,0.06)" }}>
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <div>
                <p className="text-sm font-semibold text-white/90">Currently Available</p>
                <p className="text-xs text-white/45 mt-0.5">Open to full-time & freelance projects</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-10 border-t border-white/6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          <span className="text-xl font-black bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #60A5FA, #A78BFA)" }}>
            Mossab.
          </span>
          <p className="text-sm text-white/25" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            © {new Date().getFullYear()} Mossab. Crafted with care.
          </p>
          <div className="flex items-center gap-2.5">
            {[
              { icon: <Github size={17} />, href: "#", label: "GitHub" },
              { icon: <Linkedin size={17} />, href: "#", label: "LinkedIn" },
              { icon: <Mail size={17} />, href: "mailto:mossab@example.com", label: "Email" },
            ].map((s) => (
              <MagneticButton key={s.label} href={s.href} className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/45 hover:text-white hover:border-white/25 transition-all duration-200" style={{ background: "rgba(255,255,255,0.04)" }}>
                {s.icon}
              </MagneticButton>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen text-white overflow-x-hidden" style={{ background: "#0B0F19", fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');

        /* Float directions for logos */
        @keyframes lgFloat0 {
          0%,100% { transform: translate(0,0) rotate(0deg); }
          25%      { transform: translate(20px,-28px) rotate(8deg); }
          50%      { transform: translate(40px,-42px) rotate(15deg); }
          75%      { transform: translate(22px,-20px) rotate(7deg); }
        }
        @keyframes lgFloat1 {
          0%,100% { transform: translate(0,0) rotate(0deg); }
          25%      { transform: translate(-22px,-26px) rotate(-9deg); }
          50%      { transform: translate(-44px,-38px) rotate(-16deg); }
          75%      { transform: translate(-24px,-18px) rotate(-8deg); }
        }
        @keyframes lgFloat2 {
          0%,100% { transform: translate(0,0) rotate(0deg); }
          25%      { transform: translate(18px,26px) rotate(10deg); }
          50%      { transform: translate(36px,44px) rotate(18deg); }
          75%      { transform: translate(20px,22px) rotate(9deg); }
        }
        @keyframes lgFloat3 {
          0%,100% { transform: translate(0,0) rotate(0deg); }
          25%      { transform: translate(-20px,24px) rotate(-10deg); }
          50%      { transform: translate(-38px,40px) rotate(-17deg); }
          75%      { transform: translate(-22px,20px) rotate(-9deg); }
        }

        /* Aurora orb animations */
        @keyframes aurora1 {
          0%,100% { transform: translate(0,0) scale(1); }
          33%      { transform: translate(80px,-60px) scale(1.12); }
          66%      { transform: translate(-50px,40px) scale(0.9); }
        }
        @keyframes aurora2 {
          0%,100% { transform: translate(0,0) scale(1); }
          33%      { transform: translate(-70px,50px) scale(1.08); }
          66%      { transform: translate(60px,-40px) scale(0.92); }
        }
        @keyframes aurora3 {
          0%,100% { transform: translate(0,0) scale(1); }
          50%      { transform: translate(-60px,-50px) scale(1.1); }
        }

        /* Sphere / orb animations */
        @keyframes floatY {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-22px); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        /* Particle animations */
        @keyframes particle0 {
          0%,100% { transform: translate(0,0); opacity: 0.15; }
          50%      { transform: translate(30px,-40px); opacity: 0.35; }
        }
        @keyframes particle1 {
          0%,100% { transform: translate(0,0); opacity: 0.2; }
          50%      { transform: translate(-25px,35px); opacity: 0.4; }
        }
        @keyframes particle2 {
          0%,100% { transform: translate(0,0); opacity: 0.18; }
          50%      { transform: translate(40px,20px); opacity: 0.3; }
        }
        @keyframes particle3 {
          0%,100% { transform: translate(0,0); opacity: 0.12; }
          50%      { transform: translate(-35px,-30px); opacity: 0.28; }
        }

        /* Light trails */
        @keyframes trailFade {
          0%,100% { opacity: 0; }
          30%,70%  { opacity: 1; }
        }

        /* Scrollbar */
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0B0F19; }
        ::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.4); border-radius: 2px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(99,102,241,0.65); }
        * { scrollbar-width: thin; scrollbar-color: rgba(99,102,241,0.4) #0B0F19; }

        .group-hover\\:scale-108:hover { transform: scale(1.08); }

        /* Underline on nav links */
        .nav-link-underline { position: relative; }
        .nav-link-underline::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: #60A5FA;
          transition: width 0.3s ease;
        }
        .nav-link-underline:hover::after { width: 100%; }
      `}</style>

      <LoadingScreen done={loaded} />
      <AuroraBackground />
      <FloatingLogos />
      <Particles />
      <LightTrails />
      <CursorGlow />

      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <Navbar loaded={loaded} />
        <HeroSection loaded={loaded} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <TestimonialsSection />
        <ContactSection />
        <Footer />
      </motion.div>
    </div>
  );
}
