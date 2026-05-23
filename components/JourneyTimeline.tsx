"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  type: "education" | "internship" | "achievement" | "current";
}

const items: TimelineItem[] = [
  {
    year: "Jul 2021",
    title: "Diploma — K.B.H. Polytechnic",
    description: "Diploma in Computer Science & Engineering. Graduated with 87%. Built the foundation in programming, networks, and systems.",
    type: "education",
  },
  {
    year: "Aug 2024",
    title: "B.Tech — Sanjivani University",
    description: "Bachelor of Technology in CS Engineering. Maintaining CGPA 8.12/10 while shipping live production projects simultaneously.",
    type: "education",
  },
  {
    year: "May–Jul 2025",
    title: "Software Dev Trainee — HCL Technologies",
    description: "Built backend modules with Spring Boot & MySQL. Implemented secure CRUD APIs, authentication flows, and validation logic at enterprise scale.",
    type: "internship",
  },
  {
    year: "Oct 2025 – Present",
    title: "Full Stack Intern — Vistara ERP",
    description: "QR-based digital transport (SwiftPass). Built full-stack portals with React, Express & Supabase. Live GPS tracking, fare deductions, role-based auth.",
    type: "internship",
  },
  {
    year: "2025",
    title: "IIT Guwahati & IIT Gandhinagar",
    description: "Competed in Micromouse at Techniche IIT Guwahati and CodeVersity Hackathon at IIT Gandhinagar. Pathfinding algorithms and full-stack problem-solving under pressure.",
    type: "achievement",
  },
  {
    year: "2026",
    title: "4 Live Projects. 2 Internships. Building more.",
    description: "HireMatrix, Virtual Setu, AniCircle, Smart Waste — all deployed. Certified by NPTEL IIT Madras & MeitY FutureSkills Prime.",
    type: "current",
  },
];

const typeConfig = {
  education:   { label: "Education",   color: "#60a5fa", bg: "rgba(96,165,250,0.08)",  border: "rgba(96,165,250,0.2)"  },
  internship:  { label: "Internship",  color: "#ff6b35", bg: "rgba(255,107,53,0.08)", border: "rgba(255,107,53,0.2)"  },
  achievement: { label: "Achievement", color: "#a78bfa", bg: "rgba(167,139,250,0.08)", border: "rgba(167,139,250,0.2)" },
  current:     { label: "Now",         color: "#34d399", bg: "rgba(52,211,153,0.08)",  border: "rgba(52,211,153,0.2)"  },
};

function TimelineEntry({ item, index, triggered }: { item: TimelineItem; index: number; triggered: boolean }) {
  const isLeft = index % 2 === 0;
  const cfg = typeConfig[item.type];

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "1fr 56px 1fr",
      alignItems: "center",
      marginBottom: "2.5rem",
    }}>
      {/* Left slot */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={triggered ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ paddingRight: "2rem", visibility: isLeft ? "visible" : "hidden" }}
      >
        {isLeft && <TimelineCard item={item} cfg={cfg} />}
      </motion.div>

      {/* Center connector */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={triggered ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.15 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            width: "14px", height: "14px", borderRadius: "50%",
            background: cfg.color,
            boxShadow: `0 0 12px ${cfg.color}60`,
            border: `2px solid ${cfg.border}`,
            flexShrink: 0,
          }}
        />
      </div>

      {/* Right slot */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={triggered ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ paddingLeft: "2rem", visibility: !isLeft ? "visible" : "hidden" }}
      >
        {!isLeft && <TimelineCard item={item} cfg={cfg} />}
      </motion.div>
    </div>
  );
}

function TimelineCard({ item, cfg }: { item: TimelineItem; cfg: typeof typeConfig["education"] }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
      border: `1px solid rgba(255,255,255,0.07)`,
      borderRadius: "1.25rem",
      padding: "1.5rem",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "2px",
        background: `linear-gradient(90deg, transparent, ${cfg.color}60, transparent)`,
      }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem" }}>
        <span style={{
          fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.08em",
          color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}`,
          borderRadius: "999px", padding: "0.18rem 0.6rem",
          fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
        }}>{cfg.label}</span>
        <span style={{
          fontSize: "0.65rem", fontWeight: 600, color: "rgba(255,255,255,0.3)",
          fontFamily: "var(--font-plus-jakarta-sans), sans-serif", letterSpacing: "0.04em",
        }}>{item.year}</span>
      </div>
      <h3 style={{
        fontSize: "0.95rem", fontWeight: 700, color: "#ffffff",
        letterSpacing: "-0.02em", lineHeight: 1.3, marginBottom: "0.6rem",
        fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
      }}>{item.title}</h3>
      <p style={{
        fontSize: "0.8rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.65,
        fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
      }}>{item.description}</p>
    </div>
  );
}

export default function JourneyTimeline() {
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
      <div className="glow-orb" style={{ width: "500px", height: "500px", background: "rgba(96,165,250,0.04)", top: "30%", left: "-15%" }} />

      <div style={{ maxWidth: "960px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={triggered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "5rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
            <p className="section-label">Journey</p>
            <span style={{ fontSize: "0.65rem", fontWeight: 700, color: "rgba(255,255,255,0.12)", letterSpacing: "0.15em", fontFamily: "var(--font-plus-jakarta-sans), sans-serif" }}>03 / 04</span>
          </div>
          <div style={{ height: "1px", background: "rgba(255,255,255,0.07)", marginBottom: "3.5rem" }} />
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem", marginBottom: "2.5rem" }}>
            <h2 style={{
              fontSize: "clamp(2.8rem, 7vw, 6rem)", fontWeight: 800,
              letterSpacing: "-0.04em", color: "#ffffff", lineHeight: 1.0,
              fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
            }}>
              Education,{" "}
              <span style={{ background: "linear-gradient(135deg, #ff6b35, #ff9a6c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Experience</span>
              {" "}&amp; Milestones
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", paddingBottom: "0.5rem" }}>
              {(Object.entries(typeConfig) as [keyof typeof typeConfig, typeof typeConfig["education"]][]).map(([, cfg]) => (
                <span key={cfg.label} style={{
                  fontSize: "0.62rem", fontWeight: 600, color: cfg.color,
                  background: cfg.bg, border: `1px solid ${cfg.border}`,
                  borderRadius: "999px", padding: "0.18rem 0.65rem",
                  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
                }}>{cfg.label}</span>
              ))}
            </div>
          </div>
        </motion.div>

        <div style={{ position: "relative" }}>
          {/* Centre line */}
          <div style={{
            position: "absolute", left: "50%", top: 0, bottom: 0,
            width: "1px", transform: "translateX(-50%)",
            background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.08) 10%, rgba(255,255,255,0.08) 90%, transparent)",
          }} />
          {items.map((item, i) => (
            <TimelineEntry key={item.title} item={item} index={i} triggered={triggered} />
          ))}
        </div>
      </div>
    </section>
  );
}
