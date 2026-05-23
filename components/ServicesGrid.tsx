"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface Project {
  title: string;
  description: string;
  bullets: string[];
  stack: string[];
  href: string;
}

const projects: Project[] = [
  {
    title: "HireMatrix",
    description: "AI Powered Intelligent Assessment Platform",
    bullets: [
      "Eliminated fake applications using AI-driven assessments & candidate evaluation",
      "MCQ, subjective & coding assessments with plagiarism detection and smart scoring",
      "Analytics & benchmark reports for faster recruiter decision-making",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "OpenAI"],
    href: "#",
  },
  {
    title: "Virtual Setu",
    description: "AI Based Digital Document Platform",
    bullets: [
      "Centralized digital identity solving fragmented government document storage",
      "QR sharing, PIN security & Gemini AI for smart document workflows",
      "Reduced document retrieval time by over 70%",
    ],
    stack: ["React", "Supabase", "Gemini AI", "PostgreSQL"],
    href: "#",
  },
  {
    title: "AniCircle",
    description: "Social Anime Tracking Platform",
    bullets: [
      "Structured watchlists and social discovery for organized anime tracking",
      "Notification systems & external anime data integrations for real-time updates",
      "Improved tracking accuracy & engagement by over 40%",
    ],
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    href: "#",
  },
  {
    title: "Smart Waste Management",
    description: "AI Based Waste Reporting Platform",
    bullets: [
      "Citizens report illegal waste dumping via geo-tagged image uploads",
      "AI detection, real-time tracking, scrap marketplace & donation workflows",
      "Worker task verification using QR scanning & live location tracking",
    ],
    stack: ["React", "Node.js", "Supabase", "AI Detection"],
    href: "#",
  },
];

function ProjectCard({ project, index, triggered }: { project: Project; index: number; triggered: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={triggered ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: 0.1 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        background: hovered
          ? "linear-gradient(135deg, rgba(255,107,53,0.06) 0%, rgba(255,255,255,0.03) 100%)"
          : "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)",
        border: `1px solid ${hovered ? "rgba(255,107,53,0.35)" : "rgba(255,255,255,0.07)"}`,
        borderRadius: "1.5rem",
        padding: "2rem",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
        cursor: "default",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
        overflow: "hidden",
      }}
    >
      {/* Top shimmer line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "1px",
        background: hovered
          ? "linear-gradient(90deg, transparent, rgba(255,107,53,0.7), transparent)"
          : "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
        transition: "background 0.35s ease",
      }} />

      {/* Index + Live badge */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{
          fontSize: "0.65rem",
          fontWeight: 800,
          color: "rgba(255,107,53,0.5)",
          letterSpacing: "0.15em",
          fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
        }}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <span style={{
          fontSize: "0.6rem",
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#ff6b35",
          background: "rgba(255,107,53,0.1)",
          border: "1px solid rgba(255,107,53,0.25)",
          borderRadius: "999px",
          padding: "0.2rem 0.65rem",
          fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
        }}>
          ● Live
        </span>
      </div>

      {/* Title + description */}
      <div>
        <h3 style={{
          fontSize: "1.25rem",
          fontWeight: 700,
          color: "#ffffff",
          letterSpacing: "-0.03em",
          lineHeight: 1.2,
          marginBottom: "0.4rem",
          fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
        }}>
          {project.title}
        </h3>
        <p style={{
          fontSize: "0.8rem",
          color: "rgba(255,255,255,0.35)",
          fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
          letterSpacing: "0.01em",
        }}>
          {project.description}
        </p>
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "rgba(255,255,255,0.06)" }} />

      {/* Bullets */}
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.6rem", flexGrow: 1 }}>
        {project.bullets.map((b, i) => (
          <li key={i} style={{
            fontSize: "0.83rem",
            color: "rgba(255,255,255,0.5)",
            lineHeight: 1.65,
            paddingLeft: "1.1rem",
            position: "relative",
            fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
          }}>
            <span style={{
              position: "absolute", left: 0, top: "0.5em",
              width: "4px", height: "4px", borderRadius: "50%",
              background: "rgba(255,107,53,0.7)", display: "inline-block",
            }} />
            {b}
          </li>
        ))}
      </ul>

      {/* Stack pills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
        {project.stack.map((tech) => (
          <span key={tech} style={{
            fontSize: "0.68rem",
            fontWeight: 600,
            color: hovered ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.4)",
            background: hovered ? "rgba(255,107,53,0.08)" : "rgba(255,255,255,0.05)",
            border: `1px solid ${hovered ? "rgba(255,107,53,0.2)" : "rgba(255,255,255,0.08)"}`,
            borderRadius: "6px",
            padding: "0.2rem 0.55rem",
            fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
            transition: "all 0.3s ease",
          }}>
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function ServicesGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setTriggered(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} style={{ background: "#0d0d0d", padding: "8rem 1.5rem", position: "relative", overflow: "hidden" }}>
      {/* Glow */}
      <div className="glow-orb" style={{ width: "700px", height: "700px", background: "rgba(255,107,53,0.05)", top: "20%", right: "-20%" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={triggered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "4rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
            <p className="section-label">Projects</p>
            <span style={{ fontSize: "0.65rem", fontWeight: 700, color: "rgba(255,255,255,0.12)", letterSpacing: "0.15em", fontFamily: "var(--font-plus-jakarta-sans), sans-serif" }}>02 / 04</span>
          </div>
          <div style={{ height: "1px", background: "rgba(255,255,255,0.07)", marginBottom: "3.5rem" }} />
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
            <h2 style={{
              fontSize: "clamp(2.8rem, 7vw, 6rem)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: "#ffffff",
              lineHeight: 1.0,
              fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
            }}>
              Things I&apos;ve<br />
              <span style={{ background: "linear-gradient(135deg, #ff6b35, #ff9a6c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Built</span>
            </h2>
            <p style={{
              fontSize: "0.78rem", color: "rgba(255,255,255,0.25)",
              fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
              paddingBottom: "0.75rem", letterSpacing: "0.05em",
            }}>
              {projects.length} projects · All live in production
            </p>
          </div>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "1.25rem",
        }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} triggered={triggered} />
          ))}
        </div>
      </div>
    </section>
  );
}
