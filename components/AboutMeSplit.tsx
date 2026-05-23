"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

const stats: StatItem[] = [
  { value: 4, suffix: "+", label: "Live Projects", sublabel: "Production deployed" },
  { value: 8, suffix: "+", label: "Technologies", sublabel: "Across full stack" },
  { value: 2, suffix: "+", label: "Internships", sublabel: "HCL & Vistara ERP" },
  { value: 8, suffix: ".12", label: "CGPA", sublabel: "Sanjivani University" },
];

function useCountUp(target: number, duration: number, triggered: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!triggered) return;
    let start: number | null = null;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [triggered, target, duration]);
  return count;
}

function StatCard({ stat, triggered, index }: { stat: StatItem; triggered: boolean; index: number }) {
  const count = useCountUp(stat.value, 2000, triggered);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={triggered ? { opacity: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      style={{
        background: "#0d0d0d",
        padding: "2rem 1.75rem",
      }}
    >
      <div style={{
        fontSize: "clamp(2.8rem, 5vw, 4rem)",
        fontWeight: 800,
        color: "#ffffff",
        lineHeight: 1,
        letterSpacing: "-0.045em",
        fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
        marginBottom: "0.5rem",
      }}>
        {count}<span style={{ color: "#ff6b35" }}>{stat.suffix}</span>
      </div>
      <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-plus-jakarta-sans), sans-serif" }}>
        {stat.label}
      </p>
      <p style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.25)", marginTop: "0.2rem", fontFamily: "var(--font-plus-jakarta-sans), sans-serif" }}>
        {stat.sublabel}
      </p>
    </motion.div>
  );
}

export default function AboutMeSplit() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ background: "#0d0d0d", padding: "7rem 1.5rem 8rem", position: "relative", overflow: "hidden" }}
    >
      <div className="glow-orb" style={{ width: "700px", height: "700px", background: "rgba(255,107,53,0.05)", top: "-5%", left: "-20%" }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Top row: label + section number */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={triggered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}
        >
          <p className="section-label">About</p>
          <span style={{ fontSize: "0.65rem", fontWeight: 700, color: "rgba(255,255,255,0.12)", letterSpacing: "0.15em", fontFamily: "var(--font-plus-jakarta-sans), sans-serif" }}>01 / 04</span>
        </motion.div>

        {/* Thin rule */}
        <div style={{ height: "1px", background: "rgba(255,255,255,0.07)", marginBottom: "3.5rem" }} />

        {/* Big heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={triggered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: "clamp(2.8rem, 7vw, 6rem)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            color: "#ffffff",
            lineHeight: 1.0,
            marginBottom: "4rem",
            fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
          }}
        >
          Building real<br />products,{" "}
          <span style={{
            background: "linear-gradient(135deg, #ff6b35, #ff9a6c)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>end to end.</span>
        </motion.h2>

        {/* Stats row */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "1px",
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "1.25rem",
          overflow: "hidden",
          marginBottom: "5rem",
        }}>
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} triggered={triggered} index={i} />
          ))}
        </div>

        {/* Two-col story */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "3.5rem",
        }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={triggered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "flex", flexDirection: "column", gap: "1rem", color: "rgba(255,255,255,0.5)", fontSize: "0.95rem", lineHeight: 1.85, fontFamily: "var(--font-plus-jakarta-sans), sans-serif" }}
          >
            <p>I&apos;m Pranav Borse — a CS student at Sanjivani University (CGPA 8.12) with a diploma background. I build full-stack web applications from scratch, ship them to production, and make them actually useful.</p>
            <p>My stack centers around React, Next.js, TypeScript, and Supabase — equally comfortable on the backend with Node.js, Express, PostgreSQL, and Spring Boot.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={triggered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "flex", flexDirection: "column", gap: "1rem", color: "rgba(255,255,255,0.5)", fontSize: "0.95rem", lineHeight: 1.85, fontFamily: "var(--font-plus-jakarta-sans), sans-serif" }}
          >
            <p>Worked in enterprise environments at <span style={{ color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>HCL Technologies</span> and built live SaaS as a Full Stack Intern at <span style={{ color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>Vistara ERP</span>.</p>
            <p>Competed at <span style={{ color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>IIT Guwahati</span> &amp; <span style={{ color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>IIT Gandhinagar</span>. Certified by NPTEL IIT Madras &amp; MeitY FutureSkills Prime.</p>
            <p style={{ color: "rgba(255,107,53,0.6)", fontSize: "0.82rem", fontStyle: "italic", borderLeft: "2px solid rgba(255,107,53,0.25)", paddingLeft: "0.85rem" }}>
              Every project here is live. Every skill here is earned.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
