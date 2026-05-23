"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const certifications = [
  {
    title: "Introduction to Large Language Models (LLMs)",
    issuer: "NPTEL — IIT Madras",
    color: "#ff6b35",
  },
  {
    title: "Generative AI Literacy",
    issuer: "FutureSkills Prime — MeitY & NASSCOM",
    color: "#22c55e",
  },
];

const achievements = [
  "Built and deployed 4 full-stack web applications with live production URLs and public repositories",
  "Competed at Techniche, IIT Guwahati — Micromouse pathfinding competition",
  "Competed at CodeVersity Hackathon, IIT Gandhinagar — technical problem solving",
  "Interned at HCL Technologies — enterprise backend development with Spring Boot & MySQL",
  "Full Stack Intern at Vistara ERP — built QR-based transport system with live GPS tracking",
  "Applied gamification, state management, and UX optimization to improve product engagement",
];

const skillGroups = [
  {
    label: "Languages",
    skills: ["JavaScript", "TypeScript", "C", "SQL", "HTML", "CSS"],
  },
  {
    label: "Frontend",
    skills: ["React", "Next.js", "Vite", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Zustand", "React Query"],
  },
  {
    label: "Backend & DB",
    skills: ["Node.js", "Express.js", "Spring Boot", "Supabase", "PostgreSQL", "REST APIs", "JWT Auth"],
  },
  {
    label: "Tools",
    skills: ["Git", "GitHub", "Vercel", "Postman", "VS Code", "OpenAI API", "Gemini API", "Supabase Storage"],
  },
];

const groupColors = ["#ff6b35", "#60a5fa", "#a78bfa", "#34d399"];

export default function Courses() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setTriggered(true); observer.disconnect(); } },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} style={{ background: "#0d0d0d", padding: "8rem 1.5rem", position: "relative", overflow: "hidden" }}>
      <div className="glow-orb" style={{ width: "600px", height: "600px", background: "rgba(167,139,250,0.04)", bottom: "10%", right: "-20%" }} />
      <div className="glow-orb" style={{ width: "400px", height: "400px", background: "rgba(255,107,53,0.04)", top: "5%", left: "-10%" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* — TECH STACK — */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={triggered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "3.5rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
            <p className="section-label">Skills & Achievements</p>
            <span style={{ fontSize: "0.65rem", fontWeight: 700, color: "rgba(255,255,255,0.12)", letterSpacing: "0.15em", fontFamily: "var(--font-plus-jakarta-sans), sans-serif" }}>04 / 04</span>
          </div>
          <div style={{ height: "1px", background: "rgba(255,255,255,0.07)", marginBottom: "3.5rem" }} />
          <h2 style={{
            fontSize: "clamp(2.8rem, 7vw, 6rem)", fontWeight: 800,
            letterSpacing: "-0.04em", color: "#ffffff", lineHeight: 1.0,
            fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
          }}>
            Tech Stack &amp;{" "}
            <span style={{ background: "linear-gradient(135deg, #ff6b35, #ff9a6c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Credentials</span>
          </h2>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1rem", marginBottom: "6rem",
        }}>
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 30 }}
              animate={triggered ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.05 + gi * 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "relative",
                background: "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "1.25rem",
                padding: "1.5rem",
                overflow: "hidden",
              }}
            >
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                background: `linear-gradient(90deg, transparent, ${groupColors[gi % groupColors.length]}50, transparent)`,
              }} />
              <p style={{
                fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.14em",
                textTransform: "uppercase", color: groupColors[gi % groupColors.length],
                marginBottom: "1rem", fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
              }}>{group.label}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {group.skills.map((s) => (
                  <span key={s} style={{
                    fontSize: "0.75rem", fontWeight: 500,
                    color: "rgba(255,255,255,0.65)",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.09)",
                    borderRadius: "6px", padding: "0.22rem 0.55rem",
                    fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
                  }}>{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* — ACHIEVEMENTS + CERTS — */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "4rem",
        }}>
          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={triggered ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="section-label">Achievements</p>
            <h3 style={{
              fontSize: "clamp(1.35rem, 3vw, 2rem)", fontWeight: 800,
              letterSpacing: "-0.03em", color: "#ffffff", marginBottom: "2rem",
              fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
            }}>What I&apos;ve Done</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {achievements.map((a, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  animate={triggered ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    display: "flex", gap: "0.85rem", alignItems: "flex-start",
                    padding: "0.85rem 1rem",
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    borderRadius: "0.75rem",
                  }}
                >
                  <div style={{
                    width: "5px", height: "5px", borderRadius: "50%",
                    background: "#ff6b35", flexShrink: 0, marginTop: "0.45em",
                  }} />
                  <p style={{
                    fontSize: "0.83rem", color: "rgba(255,255,255,0.55)",
                    lineHeight: 1.65, fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
                  }}>{a}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={triggered ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="section-label">Certifications</p>
            <h3 style={{
              fontSize: "clamp(1.35rem, 3vw, 2rem)", fontWeight: 800,
              letterSpacing: "-0.03em", color: "#ffffff", marginBottom: "2rem",
              fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
            }}>Credentials</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={triggered ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: "relative",
                    background: "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
                    border: "1px solid rgba(255,255,255,0.07)",
                    borderRadius: "1rem",
                    padding: "1.5rem",
                    overflow: "hidden",
                  }}
                >
                  <div style={{
                    position: "absolute", top: 0, left: 0, bottom: 0, width: "3px",
                    background: `linear-gradient(to bottom, ${cert.color}, ${cert.color}40)`,
                  }} />
                  <div style={{ paddingLeft: "0.75rem" }}>
                    <p style={{
                      fontSize: "0.55rem", fontWeight: 700, letterSpacing: "0.14em",
                      textTransform: "uppercase", color: cert.color, marginBottom: "0.4rem",
                      fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
                    }}>Certified</p>
                    <p style={{
                      fontSize: "0.95rem", fontWeight: 700, color: "#ffffff",
                      letterSpacing: "-0.02em", lineHeight: 1.3, marginBottom: "0.4rem",
                      fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
                    }}>{cert.title}</p>
                    <p style={{
                      fontSize: "0.75rem", color: "rgba(255,255,255,0.35)",
                      fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
                    }}>{cert.issuer}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
