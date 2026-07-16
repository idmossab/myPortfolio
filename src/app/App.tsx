import React, { useState, useEffect, useRef } from "react"
import { motion } from "motion/react"
import {
  Github, Linkedin, Mail, ExternalLink, Menu, X,
  ArrowRight, Download, Send, Star, ChevronLeft, ChevronRight,
  MapPin, Calendar, Cpu, Database, Terminal,
  Server, Globe, CheckCircle2, FileText
} from "lucide-react"

// ─── CSS ──────────────────────────────────────────────────────────────────────

function buildCSS(): string {
  const floatKFs = Array.from({ length: 20 }, (_, i) => {
    const dx = Math.round(Math.sin(i * 2.3 + 1) * 90)
    const dy = Math.round(Math.cos(i * 1.7 + 2) * 70)
    const dr = parseFloat((Math.sin(i * 3.1 + 3) * 18).toFixed(1))
    const dx2 = Math.round(-dx * 0.4)
    const dy2 = Math.round(-dy * 0.3)
    const dr2 = parseFloat((-dr * 0.6).toFixed(1))
    return `@keyframes fl${i}{0%,100%{transform:translate(0,0) rotate(0deg)}33%{transform:translate(${dx}px,${dy}px) rotate(${dr}deg)}66%{transform:translate(${dx2}px,${dy2}px) rotate(${dr2}deg)}}`
  }).join("")

  return (
    floatKFs +
    `
    @keyframes meshShift{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
    @keyframes blobA{0%,100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%;transform:translate(0,0) scale(1)}33%{border-radius:30% 60% 70% 40%/50% 60% 30% 60%;transform:translate(25px,-18px) scale(1.05)}66%{border-radius:50% 60% 30% 40%/40% 70% 30% 50%;transform:translate(-12px,14px) scale(0.95)}}
    @keyframes blobB{0%,100%{border-radius:40% 60% 70% 30%/40% 50% 60% 50%;transform:translate(0,0) scale(1)}33%{border-radius:70% 30% 40% 60%/30% 60% 40% 70%;transform:translate(-20px,12px) scale(0.95)}66%{border-radius:30% 70% 60% 40%/60% 30% 70% 30%;transform:translate(18px,-22px) scale(1.05)}}
    @keyframes spinSlow{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    @keyframes spinRev{from{transform:rotate(360deg)}to{transform:rotate(0deg)}}
    @keyframes gradText{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
    @keyframes beam{0%{opacity:0;transform:translateX(-200px) skewX(-20deg)}40%{opacity:1}100%{opacity:0;transform:translateX(200px) skewX(-20deg)}}
    @keyframes scanline{0%{transform:translateY(-100%)}100%{transform:translateY(100vh)}}
    @keyframes particleFade{0%,100%{opacity:0;transform:scale(0)}50%{opacity:0.6;transform:scale(1)}}
    @keyframes typing{from{width:0}to{width:100%}}
    @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
    @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
    @keyframes progressFill{from{width:0%}to{width:var(--w)}}
    @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
    @keyframes ring-pulse{0%{box-shadow:0 0 0 0 rgba(59,130,246,0.4)}70%{box-shadow:0 0 0 12px rgba(59,130,246,0)}100%{box-shadow:0 0 0 0 rgba(59,130,246,0)}}

    html{scroll-behavior:smooth}
    body{overflow-x:hidden;font-family:'Inter',sans-serif}
    ::-webkit-scrollbar{width:4px}
    ::-webkit-scrollbar-track{background:#0B0F19}
    ::-webkit-scrollbar-thumb{background:rgba(59,130,246,0.45);border-radius:2px}
    ::-webkit-scrollbar-thumb:hover{background:rgba(59,130,246,0.75)}

    .glass{background:rgba(255,255,255,0.04);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,0.08)}
    .glass-md{background:rgba(255,255,255,0.06);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border:1px solid rgba(255,255,255,0.1)}
    .glass-strong{background:rgba(15,20,40,0.7);backdrop-filter:blur(32px);-webkit-backdrop-filter:blur(32px);border:1px solid rgba(255,255,255,0.1)}

    .gradient-text{background:linear-gradient(135deg,#60A5FA 0%,#A78BFA 50%,#34D399 100%);background-size:300% 300%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:gradText 5s ease infinite}
    .gradient-text-static{background:linear-gradient(135deg,#3B82F6,#8B5CF6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}

    .btn-primary{background:linear-gradient(135deg,#3B82F6,#2563EB);color:#fff;border:none;transition:all 0.3s ease;position:relative;overflow:hidden}
    .btn-primary::after{content:"";position:absolute;inset:0;background:linear-gradient(135deg,#60A5FA,#3B82F6);opacity:0;transition:opacity 0.3s ease}
    .btn-primary:hover::after{opacity:1}
    .btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(59,130,246,0.45),0 0 60px rgba(59,130,246,0.15)}
    .btn-primary:active{transform:translateY(0)}
    .btn-primary span{position:relative;z-index:1}

    .btn-outline{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.15);color:#F1F5F9;transition:all 0.3s ease}
    .btn-outline:hover{background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.25);transform:translateY(-2px);box-shadow:0 8px 25px rgba(0,0,0,0.3)}

    .btn-ghost{background:transparent;border:1px solid rgba(59,130,246,0.3);color:#60A5FA;transition:all 0.3s ease}
    .btn-ghost:hover{background:rgba(59,130,246,0.1);border-color:rgba(59,130,246,0.5);transform:translateY(-2px);box-shadow:0 8px 25px rgba(59,130,246,0.2)}

    .card-hover{transition:all 0.35s cubic-bezier(0.25,0.46,0.45,0.94)}
    .card-hover:hover{transform:translateY(-6px);border-color:rgba(59,130,246,0.3) !important;box-shadow:0 20px 60px rgba(0,0,0,0.4),0 0 40px rgba(59,130,246,0.1)}

    .skill-bar-fill{height:100%;border-radius:999px;background:linear-gradient(90deg,#3B82F6,#8B5CF6);animation:progressFill 1.2s cubic-bezier(0.25,0.46,0.45,0.94) forwards;width:0%}

    .timeline-dot{animation:ring-pulse 2.5s ease-out infinite}
    .nav-link{position:relative}
    .nav-link::after{content:"";position:absolute;bottom:-4px;left:0;width:0;height:2px;background:linear-gradient(90deg,#3B82F6,#8B5CF6);border-radius:1px;transition:width 0.3s ease}
    .nav-link.active::after,.nav-link:hover::after{width:100%}

    .project-card{position:relative;overflow:hidden;transition:all 0.35s cubic-bezier(0.25,0.46,0.45,0.94)}
    .project-card:hover{transform:translateY(-8px);box-shadow:0 30px 70px rgba(0,0,0,0.5),0 0 50px rgba(59,130,246,0.12)}
    .project-card:hover .project-image{transform:scale(1.04)}
    .project-image{transition:transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)}
    .project-card:hover .project-overlay{opacity:1}
    .project-overlay{position:absolute;inset:0;background:rgba(11,15,25,0.85);backdrop-filter:blur(8px);opacity:0;transition:opacity 0.35s ease;display:flex;align-items:center;justify-content:center;gap:1rem}

    .testimonial-card{transition:all 0.4s ease}
    .input-field{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);color:#F1F5F9;border-radius:0.75rem;padding:0.75rem 1rem;width:100%;transition:all 0.3s ease;font-family:'Inter',sans-serif}
    .input-field:focus{outline:none;border-color:rgba(59,130,246,0.5);background:rgba(59,130,246,0.05);box-shadow:0 0 0 3px rgba(59,130,246,0.15)}
    .input-field::placeholder{color:rgba(148,163,184,0.5)}

    .section-badge{background:rgba(59,130,246,0.1);border:1px solid rgba(59,130,246,0.2);color:#60A5FA;font-family:'Inter',monospace;font-size:0.75rem;letter-spacing:0.15em;text-transform:uppercase;padding:0.35rem 0.85rem;border-radius:999px;display:inline-flex;align-items:center;gap:0.4rem}

    .glow-dot{width:6px;height:6px;border-radius:50%;background:#3B82F6;box-shadow:0 0 8px #3B82F6,0 0 16px rgba(59,130,246,0.5);animation:ring-pulse 2s ease-out infinite}

    .floating-logo{position:absolute;pointer-events:none;user-select:none;font-family:'Inter',monospace;font-size:0.65rem;font-weight:600;letter-spacing:0.05em;padding:0.3rem 0.65rem;border-radius:999px;border:1px solid;white-space:nowrap}

    .hero-ring-1{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:340px;height:340px;border-radius:50%;border:1px solid rgba(59,130,246,0.15);animation:spinSlow 40s linear infinite}
    .hero-ring-2{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:240px;height:240px;border-radius:50%;border:1px solid rgba(139,92,246,0.2);animation:spinRev 28s linear infinite}
    .hero-ring-3{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:440px;height:440px;border-radius:50%;border:1px dashed rgba(59,130,246,0.08);animation:spinSlow 60s linear infinite}

    @media (max-width: 768px) {
      .hero-ring-1{width:250px;height:250px}
      .hero-ring-2{width:170px;height:170px}
      .hero-ring-3{width:320px;height:320px}
    }
  `
  )
}

const PORTFOLIO_CSS = buildCSS()

// ─── DATA ─────────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: "#", icon: <FileText size={14} /> },
]

const FLOATING_LOGOS = [
  { name: "HTML", color: "#E34F26", x: 5, y: 12, dur: 25, delay: 0, idx: 0 },
  { name: "CSS", color: "#1572B6", x: 88, y: 8, dur: 28, delay: -5, idx: 1 },
  { name: "JS", color: "#F7DF1E", x: 14, y: 74, dur: 22, delay: -10, idx: 2 },
  { name: "TypeScript", color: "#3178C6", x: 79, y: 65, dur: 30, delay: -3, idx: 3 },
  { name: "PHP", color: "#777BB4", x: 50, y: 4, dur: 26, delay: -8, idx: 4 },
  { name: "Laravel", color: "#FF2D20", x: 21, y: 42, dur: 24, delay: -15, idx: 5 },
  { name: "Go", color: "#00ADD8", x: 68, y: 44, dur: 32, delay: -2, idx: 6 },
  { name: "Python", color: "#3776AB", x: 41, y: 86, dur: 27, delay: -12, idx: 7 },
  { name: "React", color: "#61DAFB", x: 91, y: 79, dur: 29, delay: -7, idx: 8 },
  { name: "Node.js", color: "#339933", x: 35, y: 20, dur: 23, delay: -18, idx: 9 },
  { name: "Docker", color: "#2496ED", x: 61, y: 26, dur: 31, delay: -4, idx: 10 },
  { name: "Git", color: "#F05032", x: 7, y: 51, dur: 25, delay: -9, idx: 11 },
  { name: "Linux", color: "#FCC624", x: 83, y: 36, dur: 28, delay: -14, idx: 12 },
  { name: "MySQL", color: "#4479A1", x: 46, y: 56, dur: 26, delay: -6, idx: 13 },
  { name: "PostgreSQL", color: "#336791", x: 17, y: 61, dur: 24, delay: -20, idx: 14 },
  { name: "MongoDB", color: "#47A248", x: 73, y: 11, dur: 29, delay: -11, idx: 15 },
  { name: "OpenAI", color: "#00A67E", x: 94, y: 49, dur: 33, delay: -1, idx: 16 },
  { name: "n8n", color: "#EA4B71", x: 37, y: 71, dur: 21, delay: -16, idx: 17 },
  { name: "Figma", color: "#F24E1E", x: 54, y: 39, dur: 27, delay: -13, idx: 18 },
  { name: "VS Code", color: "#007ACC", x: 27, y: 89, dur: 30, delay: -22, idx: 19 },
]

type SkillCategory = "Frontend" | "Backend" | "Database" | "AI & Automation" | "Tools"
const SKILL_CATEGORIES: SkillCategory[] = ["Frontend", "Backend", "Database", "AI & Automation", "Tools"]

const SKILLS: Record<SkillCategory, { name: string; level: number }[]> = {
  Frontend: [
    { name: "HTML5 / CSS3", level: 96 },
    { name: "JavaScript (ES2024)", level: 92 },
    { name: "TypeScript", level: 87 },
    { name: "React", level: 90 },
    { name: "Tailwind CSS", level: 88 },
    { name: "Figma", level: 80 },
  ],
  Backend: [
    { name: "PHP / Laravel", level: 92 },
    { name: "Python", level: 87 },
    { name: "Go", level: 78 },
    { name: "Node.js", level: 84 },
    { name: "REST & GraphQL", level: 90 },
    { name: "FastAPI", level: 82 },
  ],
  Database: [
    { name: "MySQL", level: 90 },
    { name: "PostgreSQL", level: 86 },
    { name: "MongoDB", level: 82 },
    { name: "Redis", level: 75 },
  ],
  "AI & Automation": [
    { name: "OpenAI / GPT-4", level: 92 },
    { name: "LangChain", level: 84 },
    { name: "n8n Workflows", level: 90 },
    { name: "Prompt Engineering", level: 88 },
    { name: "AI Agents & RAG", level: 82 },
  ],
  Tools: [
    { name: "Docker / Compose", level: 87 },
    { name: "Git / GitHub", level: 94 },
    { name: "Linux / CLI", level: 85 },
    { name: "CI/CD Pipelines", level: 80 },
    { name: "VS Code", level: 96 },
  ],
}

const PROJECTS = [
  {
    title: "AI Automation Platform",
    desc: "Intelligent automation workflows using n8n and GPT-4 that reduced manual business processes by 80%. Integrates 40+ external APIs with smart error recovery.",
    tech: ["Python", "OpenAI", "n8n", "Docker", "FastAPI"],
    gradient: "from-blue-900 via-blue-800 to-violet-900",
    accent: "#3B82F6",
    year: "2024",
  },
  {
    title: "E-Commerce Platform",
    desc: "Full-stack solution with real-time inventory, Stripe payments, and an admin dashboard serving 50k+ monthly active users.",
    tech: ["Laravel", "React", "MySQL", "Stripe", "Redis"],
    gradient: "from-violet-900 via-purple-900 to-pink-900",
    accent: "#8B5CF6",
    year: "2023",
  },
  {
    title: "DevOps Dashboard",
    desc: "Real-time infrastructure monitoring with automated alerting and performance analytics across 60+ microservices in production.",
    tech: ["Go", "React", "PostgreSQL", "Docker", "Grafana"],
    gradient: "from-cyan-900 via-teal-900 to-blue-900",
    accent: "#06B6D4",
    year: "2023",
  },
  {
    title: "Intelligent Chatbot SDK",
    desc: "Multi-provider AI chatbot framework with persistent context memory and custom training pipeline handling 10k+ daily conversations.",
    tech: ["Node.js", "TypeScript", "OpenAI", "MongoDB", "Socket.io"],
    gradient: "from-orange-900 via-red-900 to-pink-900",
    accent: "#F97316",
    year: "2024",
  },
]

const EXPERIENCE = [
  {
    title: "Senior Software Developer",
    company: "TechVision Inc.",
    period: "Jan 2023 — Present",
    location: "Remote",
    desc: "Lead architecture and development of a microservices SaaS platform. Integrated AI automation pipelines that cut operational costs by 60% and built a real-time analytics engine processing 5M events/day.",
    skills: ["Go", "React", "PostgreSQL", "Docker", "OpenAI"],
    current: true,
  },
  {
    title: "Full Stack Developer",
    company: "Innovate Labs",
    period: "Mar 2021 — Dec 2022",
    location: "Hybrid",
    desc: "Built scalable web applications serving 100k+ users. Implemented automated CI/CD pipelines reducing deployment time by 70% and led a team of 4 developers.",
    skills: ["Laravel", "React", "MySQL", "Docker", "Redis"],
    current: false,
  },
  {
    title: "Software Developer",
    company: "Digital Agency Pro",
    period: "Jun 2019 — Feb 2021",
    location: "On-site",
    desc: "Delivered custom web solutions for 20+ clients across e-commerce and SaaS verticals. Specialized in Laravel and modern JavaScript with pixel-perfect UI implementation.",
    skills: ["PHP", "Laravel", "JavaScript", "MySQL", "Vue.js"],
    current: false,
  },
]

const TESTIMONIALS = [
  {
    text: "Mossab is an exceptional developer. His ability to integrate AI into our existing workflows completely transformed our operations. The automation platform he built saves us 400+ hours every single month — it's been a game-changer.",
    name: "Sarah Johnson",
    title: "CTO @ TechVision Inc.",
    rating: 5,
  },
  {
    text: "Working with Mossab was an absolute pleasure. He delivered our complex e-commerce platform ahead of schedule with outstanding quality. His technical depth and attention to detail are unlike anything I've seen in a freelancer.",
    name: "Michael Chen",
    title: "Product Manager @ ShopFlow",
    rating: 5,
  },
  {
    text: "Mossab's expertise in AI automation is truly world-class. He built a chatbot that now handles 90% of our customer inquiries automatically with incredible accuracy. Our support costs dropped by 65% in the first month.",
    name: "Layla Rahman",
    title: "CEO @ AutomateHQ",
    rating: 5,
  },
]

const ORBIT_BADGES = [
  { name: "React", color: "#61DAFB", angle: -90 },
  { name: "Python", color: "#3776AB", angle: -18 },
  { name: "OpenAI", color: "#00A67E", angle: 54 },
  { name: "Docker", color: "#2496ED", angle: 126 },
  { name: "n8n", color: "#EA4B71", angle: 198 },
  { name: "Go", color: "#00ADD8", angle: 270 },
]

// ─── UTILS ────────────────────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] } },
}

const stagger = (delay = 0.1) => ({
  hidden: {},
  show: { transition: { staggerChildren: delay } },
})

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-badge mb-5 mx-auto w-fit">
      <span className="glow-dot" />
      {children}
    </div>
  )
}

function SectionHeading({ label, title, subtitle }: { label: string; title: React.ReactNode; subtitle?: string }) {
  return (
    <motion.div
      className="text-center mb-14"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={stagger(0.12)}
    >
      <motion.div variants={fadeUp}>
        <SectionBadge>{label}</SectionBadge>
      </motion.div>
      <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p variants={fadeUp} className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}

// ─── FLOATING BACKGROUND ─────────────────────────────────────────────────────

function FloatingBackground({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {/* Gradient mesh */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 20% 20%, rgba(59,130,246,0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 80%, rgba(139,92,246,0.07) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 50% 50%, rgba(6,182,212,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Animated blobs */}
      <div
        className="absolute rounded-full blur-3xl opacity-20"
        style={{
          width: 500,
          height: 500,
          left: "10%",
          top: "20%",
          background: "radial-gradient(circle, #3B82F6, transparent 70%)",
          animation: "blobA 18s ease-in-out infinite",
          transform: `translate(${mouseX * 0.4}px, ${mouseY * 0.4}px)`,
          transition: "transform 0.8s ease",
        }}
      />
      <div
        className="absolute rounded-full blur-3xl opacity-15"
        style={{
          width: 600,
          height: 600,
          right: "5%",
          bottom: "10%",
          background: "radial-gradient(circle, #8B5CF6, transparent 70%)",
          animation: "blobB 22s ease-in-out infinite",
          transform: `translate(${mouseX * -0.3}px, ${mouseY * -0.3}px)`,
          transition: "transform 0.8s ease",
        }}
      />
      <div
        className="absolute rounded-full blur-2xl opacity-10"
        style={{
          width: 300,
          height: 300,
          left: "55%",
          top: "35%",
          background: "radial-gradient(circle, #06B6D4, transparent 70%)",
          animation: "blobA 14s ease-in-out infinite reverse",
        }}
      />

      {/* Light beam */}
      <div
        className="absolute opacity-5"
        style={{
          width: "2px",
          height: "40vh",
          top: "10%",
          left: "30%",
          background: "linear-gradient(180deg, transparent, #3B82F6, transparent)",
          animation: "float 6s ease-in-out infinite",
          filter: "blur(1px)",
        }}
      />

      {/* Floating tech logos */}
      <div
        style={{
          transform: `translate(${mouseX * 0.15}px, ${mouseY * 0.15}px)`,
          transition: "transform 1s ease",
          position: "absolute",
          inset: 0,
        }}
      >
        {FLOATING_LOGOS.map((logo) => (
          <div
            key={logo.name}
            className="floating-logo"
            style={{
              left: `${logo.x}%`,
              top: `${logo.y}%`,
              color: logo.color,
              borderColor: `${logo.color}25`,
              backgroundColor: `${logo.color}08`,
              boxShadow: `0 0 12px ${logo.color}18, inset 0 0 8px ${logo.color}08`,
              opacity: 0.55,
              animation: `fl${logo.idx} ${logo.dur}s ease-in-out ${logo.delay}s infinite`,
              filter: "blur(0.3px)",
            }}
          >
            {logo.name}
          </div>
        ))}
      </div>

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-3"
        style={{
          backgroundImage: "linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
    </div>
  )
}

// ─── HERO ILLUSTRATION ───────────────────────────────────────────────────────

function HeroIllustration() {
  const CX = 200, CY = 200, R = 140

  return (
    <div className="relative w-full flex items-center justify-center" style={{ height: 420 }}>
      {/* Glow halos */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-72 h-72 rounded-full blur-3xl" style={{ background: "radial-gradient(circle, rgba(59,130,246,0.18), transparent 70%)" }} />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-48 h-48 rounded-full blur-2xl" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.14), transparent 70%)" }} />
      </div>

      {/* Rings */}
      <div className="hero-ring-3" />
      <div className="hero-ring-1" />
      <div className="hero-ring-2" />

      {/* Terminal card */}
      <div
        className="absolute glass-md rounded-2xl overflow-hidden"
        style={{
          width: 500,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 60px rgba(59,130,246,0.2), 0 0 120px rgba(59,130,246,0.06)",
        }}
      >
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.03)" }}>
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
          <span className="ml-2 text-xs text-slate-500 font-mono">portfolio.ts</span>
        </div>
        {/* Code */}
        <div className="p-4 font-mono text-xs space-y-1.5 text-left">
          <div>
            <span className="text-violet-400">const </span>
            <span className="text-blue-300">dev</span>
            <span className="text-white"> = </span>
            <span className="text-yellow-400">{"{"}</span>
          </div>
          <div className="pl-3">
            <span className="text-green-400">name</span>
            <span className="text-white">: </span>
            <span className="text-orange-300">"Mossab"</span>
            <span className="text-white">,</span>
          </div>
          <div className="pl-3">
            <span className="text-green-400">role</span>
            <span className="text-white">: </span>
            <span className="text-orange-300">"AI Engineer"</span>
            <span className="text-white">,</span>
          </div>
          <div className="pl-3">
            <span className="text-green-400">status</span>
            <span className="text-white">: </span>
            <span className="text-emerald-400">✓ available</span>
            <span className="text-white">,</span>
          </div>
          <div className="pl-3">
            <span className="text-green-400">passion</span>
            <span className="text-white">: </span>
            <span className="text-orange-300">"automation"</span>
          </div>
          <div>
            <span className="text-yellow-400">{"}"}</span>
          </div>
          <div className="flex items-center gap-1.5 pt-1">
            <span className="w-2 h-4 bg-blue-400 rounded-sm" style={{ animation: "blink 1.1s step-end infinite" }} />
          </div>
        </div>
      </div>

      {/* Orbiting badges */}
      {ORBIT_BADGES.map(({ name, color, angle }) => {
        const rad = (angle * Math.PI) / 180
        const x = CX + R * Math.cos(rad)
        const y = CY + R * Math.sin(rad)
        const leftPct = (x / 400) * 100
        const topPct = (y / 400) * 100
        return (
          <div
            key={name}
            className="absolute glass rounded-full px-2.5 py-1 text-xs font-mono whitespace-nowrap font-semibold"
            style={{
              zIndex: -1,
              left: `${leftPct}%`,
              top: `${topPct}%`,
              transform: "translate(-50%, -50%)",
              color,
              borderColor: `${color}30`,
              boxShadow: `0 0 14px ${color}30`,
              fontSize: "0.7rem",
              animation: "float 4s ease-in-out infinite",
              animationDelay: `${(angle / 60) * 0.5}s`,
            }}
          >
            {name}
          </div>
        )
      })}
    </div>
  )
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

function Navbar({ activeSection }: { activeSection: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  const handleNav = (href: string) => {
    setOpen(false)
    if (href.startsWith("#")) {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(11,15,25,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
        boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.3)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => handleNav("#home")}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
            style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)" }}
          >
            M
          </div>
          <span className="font-semibold text-white tracking-tight">Mossab<span className="gradient-text-static">.</span></span>
        </motion.div>

        {/* Desktop nav */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hidden md:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNav(item.href)}
              className={`nav-link px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-1.5 ${
                activeSection === item.label.toLowerCase()
                  ? "text-white active"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </motion.nav>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-3">
          <motion.a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNav("#contact") }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="hidden md:flex btn-primary px-4 py-2 rounded-xl text-sm font-semibold items-center gap-2"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight size={14} />
          </motion.a>
          <button
            className="md:hidden glass rounded-lg p-2 text-slate-300 hover:text-white transition-colors"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass-strong border-t border-white/5 px-6 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNav(item.href)}
              className="flex items-center gap-2 w-full text-left px-3 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 transition-all text-sm font-medium"
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </motion.div>
      )}
    </header>
  )
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-4rem)] py-16">
          {/* Text */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger(0.15)}
            className="space-y-6"
          >
            <motion.div variants={fadeUp}>
              <div className="section-badge w-fit mb-6">
                <span className="glow-dot" />
                Available for freelance & full-time
              </div>
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-none">
              <span className="text-white block mb-2">Hi, I&apos;m</span>
              <span className="gradient-text">Mossab</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-xl md:text-2xl font-semibold text-slate-300">
              Software Developer &amp; <span className="gradient-text-static">AI Automation Engineer</span>
            </motion.p>

            <motion.p variants={fadeUp} className="text-slate-400 text-base md:text-lg leading-relaxed max-w-lg">
              I build intelligent systems that bridge software engineering with AI automation — delivering products that are fast, scalable, and genuinely transformative.
            </motion.p>

            {/* Stats */}
            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-4 py-2 max-w-sm">
              {[
                { val: "5+", label: "Years Exp." },
                { val: "40+", label: "Projects" },
                { val: "20+", label: "Clients" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl font-bold gradient-text-static">{s.val}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-2">
              <button
                className="btn-primary px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
                onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                <span>View Projects</span>
                <ArrowRight size={16} />
              </button>
              <button className="btn-outline px-6 py-3 rounded-xl font-semibold flex items-center gap-2">
                <Download size={16} />
                Download CV
              </button>
              <button
                className="btn-ghost px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Mail size={16} />
                Contact
              </button>
            </motion.div>

            {/* Social */}
            <motion.div variants={fadeUp} className="flex items-center gap-4 pt-2">
              {[
                { icon: <Github size={18} />, href: "#", label: "GitHub" },
                { icon: <Linkedin size={18} />, href: "#", label: "LinkedIn" },
                { icon: <Mail size={18} />, href: "#", label: "Email" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/30 transition-all duration-300"
                  style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  {s.icon}
                </a>
              ))}
              <span className="text-slate-600 text-sm ml-1">@mossab.dev</span>
            </motion.div>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="hidden lg:block"
          >
            <HeroIllustration />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
        >
          <span className="text-xs text-slate-600 tracking-widest uppercase font-mono">scroll</span>
          <div className="w-px h-8" style={{ background: "linear-gradient(180deg, rgba(59,130,246,0.6), transparent)" }} />
        </motion.div>
      </div>
    </section>
  )
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────

function About() {
  const timeline = [
    { year: "2019", label: "B.Sc. Computer Science", sub: "University of Technology", icon: "🎓" },
    { year: "2019", label: "First Dev Role", sub: "Digital Agency Pro", icon: "💼" },
    { year: "2021", label: "Full Stack Engineer", sub: "Innovate Labs", icon: "⚡" },
    { year: "2023", label: "AI Integration Focus", sub: "Self-directed research", icon: "🤖" },
    { year: "2023", label: "Senior Developer", sub: "TechVision Inc.", icon: "🚀" },
  ]

  return (
    <section id="about" className="py-28 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="About Me"
          title={<>Who I <span className="gradient-text">am</ span></>}
          subtitle="A passionate developer who lives at the intersection of elegant code and intelligent automation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Avatar + stats */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger(0.1)}
            className="space-y-6"
          >
            {/* Avatar card */}
            <motion.div variants={fadeUp} className="glass rounded-2xl p-8 flex flex-col items-center text-center card-hover">
              <div
                className="w-28 h-28 rounded-2xl mb-5 flex items-center justify-center text-4xl font-bold text-white relative"
                style={{ background: "linear-gradient(135deg, #1e3a5f, #2d1f4e)", border: "2px solid rgba(59,130,246,0.3)", boxShadow: "0 0 40px rgba(59,130,246,0.2)" }}
              >
                M
                <div
                  className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-400 border-2"
                  style={{ borderColor: "#0B0F19" }}
                  title="Available"
                />
              </div>
              <h3 className="text-xl font-bold text-white">Mossab</h3>
              <p className="text-slate-400 text-sm mt-1">Software Developer &amp; AI Automation Engineer</p>
              <div className="flex items-center gap-1.5 mt-3 text-slate-500 text-sm">
                <MapPin size={13} />
                <span>Remote — Worldwide</span>
              </div>
              <div className="w-full mt-5 pt-5 grid grid-cols-3 gap-3" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                {[{ val: "5+", label: "Years" }, { val: "40+", label: "Projects" }, { val: "20+", label: "Clients" }].map((s) => (
                  <div key={s.label}>
                    <div className="text-xl font-bold gradient-text-static">{s.val}</div>
                    <div className="text-xs text-slate-500">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Badges */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
              {["Problem Solver", "Clean Code Advocate", "AI Enthusiast", "Open Source Contributor", "Agile Developer", "System Architect"].map((t) => (
                <span key={t} className="glass px-3 py-1.5 rounded-xl text-xs text-slate-300 font-medium border border-white/8">
                  {t}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Bio + Timeline */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger(0.1)}
            className="space-y-6"
          >
            <motion.div variants={fadeUp} className="glass rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-semibold text-white">Bio</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                I&apos;m a full-stack developer and AI automation engineer with 5+ years of experience building production-grade software. My expertise spans the entire stack — from pixel-perfect frontends to robust distributed backends and intelligent AI systems.
              </p>
              <p className="text-slate-400 leading-relaxed text-sm">
                I specialize in designing automation platforms that connect APIs, AI models, and business logic into seamless workflows — turning complexity into elegant, scalable solutions that save thousands of hours.
              </p>
            </motion.div>

            {/* Timeline */}
            <motion.div variants={fadeUp} className="glass rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-5">Journey</h3>
              <div className="relative space-y-0">
                {/* Vertical line */}
                <div
                  className="absolute left-4 top-2 bottom-2 w-px"
                  style={{ background: "linear-gradient(180deg, #3B82F6, #8B5CF6, transparent)" }}
                />
                {timeline.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    className="flex gap-4 pb-5 last:pb-0 relative"
                    style={{ transitionDelay: `${i * 0.06}s` }}
                  >
                    <div
                      className="w-8 h-8 rounded-full glass flex items-center justify-center text-sm shrink-0 relative z-10"
                      style={{ border: "1px solid rgba(59,130,246,0.35)" }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-mono text-blue-400">{item.year}</span>
                      </div>
                      <div className="text-sm font-semibold text-white">{item.label}</div>
                      <div className="text-xs text-slate-500">{item.sub}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ─── SKILLS ───────────────────────────────────────────────────────────────────

const SKILL_ICONS: Record<SkillCategory, React.ReactNode> = {
  Frontend: <Globe size={16} />,
  Backend: <Server size={16} />,
  Database: <Database size={16} />,
  "AI & Automation": <Cpu size={16} />,
  Tools: <Terminal size={16} />,
}

function Skills() {
  const [active, setActive] = useState<SkillCategory>("Frontend")
  const skills = SKILLS[active]

  return (
    <section id="skills" className="py-28 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Expertise"
          title={<>My <span className="gradient-text">Skills</span></>}
          subtitle="A carefully honed toolkit spanning frontend craft, backend systems, AI engineering, and DevOps."
        />

        {/* Tab selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300"
              style={
                active === cat
                  ? { background: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))", border: "1px solid rgba(59,130,246,0.4)", color: "#fff" }
                  : { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#94A3B8" }
              }
            >
              {SKILL_ICONS[cat]}
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skill cards */}
        <motion.div
          key={active}
          initial="hidden"
          animate="show"
          variants={stagger(0.07)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={fadeUp}
              className="glass rounded-2xl p-5 card-hover group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">{skill.name}</span>
                <span className="text-xs font-mono text-slate-500">{skill.level}%</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${skill.level}%`,
                    background: "linear-gradient(90deg, #3B82F6, #8B5CF6)",
                    boxShadow: "0 0 8px rgba(59,130,246,0.5)",
                  }}
                />
              </div>
              <div className="mt-3 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-1 flex-1 rounded-full"
                    style={{
                      background: i < Math.round(skill.level / 20)
                        ? "linear-gradient(90deg, #3B82F6, #8B5CF6)"
                        : "rgba(255,255,255,0.06)",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ─── PROJECTS ─────────────────────────────────────────────────────────────────

function Projects() {
  return (
    <section id="projects" className="py-28 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Work"
          title={<>Featured <span className="gradient-text">Projects</span></>}
          subtitle="A selection of projects where engineering meets intelligence."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={stagger(0.12)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {PROJECTS.map((project) => (
            <motion.div
              key={project.title}
              variants={fadeUp}
              className="project-card glass rounded-2xl overflow-hidden group"
            >
              {/* Image/gradient header */}
              <div
                className={`relative h-44 bg-gradient-to-br ${project.gradient} project-image overflow-hidden`}
              >
                {/* Abstract decoration */}
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 70% 30%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(255,255,255,0.08) 0%, transparent 40%)" }} />
                <div className="absolute top-4 left-4 glass rounded-xl px-3 py-1 text-xs font-mono text-white/70">{project.year}</div>
                {/* Floating code snippets */}
                <div className="absolute bottom-4 right-4 font-mono text-xs opacity-40 text-right leading-relaxed">
                  <div style={{ color: project.accent }}>{`{ AI + Code }`}</div>
                  <div className="text-white/50">→ automation</div>
                </div>
                {/* Hover overlay */}
                <div className="project-overlay">
                  <a href="#" className="glass px-4 py-2 rounded-xl text-sm font-semibold text-white flex items-center gap-2 hover:border-blue-400/30 transition-colors" style={{ border: "1px solid rgba(255,255,255,0.15)" }}>
                    <Github size={15} />
                    GitHub
                  </a>
                  <a href="#" className="px-4 py-2 rounded-xl text-sm font-semibold text-white flex items-center gap-2 transition-colors" style={{ background: `linear-gradient(135deg, ${project.accent}88, ${project.accent}44)`, border: `1px solid ${project.accent}40` }}>
                    <ExternalLink size={15} />
                    Live Demo
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium"
                      style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)", color: "#93C5FD" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <a href="#" className="btn-outline px-7 py-3 rounded-xl font-semibold inline-flex items-center gap-2 text-sm">
            View All Projects
            <ArrowRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

// ─── EXPERIENCE ───────────────────────────────────────────────────────────────

function Experience() {
  return (
    <section id="experience" className="py-28 px-6 md:px-10">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          label="Career"
          title={<>Work <span className="gradient-text">Experience</span></>}
          subtitle="Building impactful products at the frontier of software and AI."
        />

        <div className="relative">
          {/* Center line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px"
            style={{
              background: "linear-gradient(180deg, #3B82F6 0%, #8B5CF6 50%, rgba(139,92,246,0.2) 100%)",
              transform: "translateX(-50%)",
            }}
          />

          <div className="space-y-10">
            {EXPERIENCE.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`relative flex ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-6 md:gap-0`}
              >
                {/* Dot */}
                <div
                  className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full border-2 border-blue-400 top-6 z-10"
                  style={{
                    background: exp.current ? "#3B82F6" : "#1a2035",
                    transform: "translateX(-50%)",
                    boxShadow: exp.current ? "0 0 12px rgba(59,130,246,0.6), 0 0 24px rgba(59,130,246,0.3)" : "none",
                  }}
                />

                <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="glass rounded-2xl p-6 card-hover">
                    {exp.current && (
                      <div className="section-badge w-fit mb-3 text-xs" style={{ fontSize: "0.65rem", padding: "0.2rem 0.6rem" }}>
                        <span className="glow-dot" style={{ width: 5, height: 5 }} />
                        Current
                      </div>
                    )}
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-base font-bold text-white">{exp.title}</h3>
                    </div>
                    <div className="text-blue-400 font-semibold text-sm mb-1">{exp.company}</div>
                    <div className="flex flex-wrap gap-3 text-xs text-slate-500 mb-3">
                      <span className="flex items-center gap-1"><Calendar size={11} />{exp.period}</span>
                      <span className="flex items-center gap-1"><MapPin size={11} />{exp.location}</span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.skills.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono"
                          style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", color: "#C4B5FD" }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

function Testimonials() {
  const [idx, setIdx] = useState(0)
  const prev = () => setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setIdx((i) => (i + 1) % TESTIMONIALS.length)
  const t = TESTIMONIALS[idx]

  return (
    <section className="py-28 px-6 md:px-10">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          label="Testimonials"
          title={<>What Clients <span className="gradient-text">Say</span></>}
        />

        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-md rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
          style={{ boxShadow: "0 0 80px rgba(59,130,246,0.08), inset 0 0 80px rgba(139,92,246,0.03)" }}
        >
          {/* Glow bg */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(59,130,246,0.06), transparent)" }} />

          <div className="relative">
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>

            <p className="text-slate-200 text-lg md:text-xl leading-relaxed mb-8 italic">
              &ldquo;{t.text}&rdquo;
            </p>

            <div className="flex items-center justify-center gap-3">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold"
                style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)" }}
              >
                {t.name[0]}
              </div>
              <div className="text-left">
                <div className="font-semibold text-white text-sm">{t.name}</div>
                <div className="text-slate-500 text-xs">{t.title}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <button onClick={prev} className="glass w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white transition-colors card-hover">
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === idx ? 24 : 8,
                  height: 8,
                  background: i === idx ? "linear-gradient(90deg, #3B82F6, #8B5CF6)" : "rgba(255,255,255,0.15)",
                }}
              />
            ))}
          </div>
          <button onClick={next} className="glass w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white transition-colors card-hover">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })
  const [sent, setSent] = useState(false)

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="py-28 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Contact"
          title={<>Let&apos;s <span className="gradient-text">Connect</span></>}
          subtitle="Have a project in mind or just want to say hi? I&apos;d love to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Info */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger(0.1)}
            className="lg:col-span-2 space-y-5"
          >
            {[
              { icon: <Mail size={18} />, label: "Email", val: "mossab@example.com", color: "#3B82F6" },
              { icon: <Github size={18} />, label: "GitHub", val: "github.com/mossab", color: "#8B5CF6" },
              { icon: <Linkedin size={18} />, label: "LinkedIn", val: "linkedin.com/in/mossab", color: "#06B6D4" },
              { icon: <MapPin size={18} />, label: "Location", val: "Remote — Worldwide", color: "#10B981" },
            ].map((item) => (
              <motion.div key={item.label} variants={fadeUp} className="glass rounded-2xl p-5 flex items-center gap-4 card-hover">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${item.color}18`, border: `1px solid ${item.color}30`, color: item.color }}
                >
                  {item.icon}
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">{item.label}</div>
                  <div className="text-sm font-medium text-slate-200">{item.val}</div>
                </div>
              </motion.div>
            ))}

            <motion.div variants={fadeUp} className="glass rounded-2xl p-5">
              <div className="text-sm font-semibold text-white mb-3">Current Status</div>
              <div className="flex items-center gap-2">
                <div className="glow-dot" />
                <span className="text-sm text-slate-300">Open to freelance &amp; full-time</span>
              </div>
              <div className="mt-2 text-xs text-slate-500">Response time: within 24 hours</div>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-8" style={{ boxShadow: "0 0 60px rgba(59,130,246,0.06)" }}>
              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 size={48} className="text-green-400 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-slate-400">Thanks for reaching out. I&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1.5 font-medium">Name</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handle}
                        placeholder="Your name"
                        required
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1.5 font-medium">Email</label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handle}
                        placeholder="your@email.com"
                        required
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5 font-medium">Subject</label>
                    <input
                      name="subject"
                      value={form.subject}
                      onChange={handle}
                      placeholder="What's this about?"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5 font-medium">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handle}
                      placeholder="Tell me about your project or idea..."
                      required
                      rows={5}
                      className="input-field resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-primary w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2"
                  >
                    <span>Send Message</span>
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-8 px-6 md:px-10" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-xs"
            style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)" }}
          >
            M
          </div>
          <span className="text-sm font-semibold text-white">Mossab<span className="gradient-text-static">.</span></span>
        </div>

        <p className="text-slate-600 text-xs text-center">
          © {new Date().getFullYear()} Mossab · Built with <span className="gradient-text-static font-semibold">React</span> &amp; <span className="gradient-text-static font-semibold">TypeScript</span>
        </p>

        <div className="flex items-center gap-3">
          {[
            { icon: <Github size={16} />, href: "#" },
            { icon: <Linkedin size={16} />, href: "#" },
            { icon: <Mail size={16} />, href: "#" },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              className="w-8 h-8 glass rounded-lg flex items-center justify-center text-slate-500 hover:text-white transition-all duration-300"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [mouseX, setMouseX] = useState(0)
  const [mouseY, setMouseY] = useState(0)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMouseX((e.clientX / window.innerWidth - 0.5) * 30)
      setMouseY((e.clientY / window.innerHeight - 0.5) * 30)
    }
    window.addEventListener("mousemove", handleMouse, { passive: true })
    return () => window.removeEventListener("mousemove", handleMouse)
  }, [])

  useEffect(() => {
    const sections = ["home", "about", "skills", "projects", "experience", "contact"]
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { threshold: 0.3, rootMargin: "-60px 0px -30% 0px" }
    )
    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <style>{PORTFOLIO_CSS}</style>
      <div
        className="min-h-screen relative"
        style={{ background: "#0B0F19", color: "#F1F5F9", fontFamily: "'Inter', sans-serif" }}
      >
        <FloatingBackground mouseX={mouseX} mouseY={mouseY} />

        <div className="relative" style={{ zIndex: 1 }}>
          <Navbar activeSection={activeSection} />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Testimonials />
          <Contact />
          <Footer />
        </div>
      </div>
    </>
  )
}
