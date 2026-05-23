"use client";

import React, { useEffect, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

interface OverlayProps {
  heroRef: React.RefObject<HTMLDivElement | null>;
}

export default function Overlay({ heroRef }: OverlayProps) {
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  // Hide entire overlay once hero has scrolled out of view
  const [heroVisible, setHeroVisible] = useState(true);
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [heroRef]);

  // Phase 1: Ghost watermark 0.00–0.22
  const phase1Opacity = useTransform(scrollYProgress, [0, 0.08, 0.16, 0.22], [1, 1, 0.6, 0]);

  // Phase 2: Name intro 0.22–0.50
  const phase2Opacity = useTransform(scrollYProgress, [0.22, 0.32, 0.43, 0.50], [0, 1, 1, 0]);
  const phase2Y = useTransform(scrollYProgress, [0.22, 0.50], [50, -50]);

  // Phase 3: Role statement 0.50–0.76
  const phase3Opacity = useTransform(scrollYProgress, [0.50, 0.60, 0.68, 0.76], [0, 1, 1, 0]);
  const phase3Scale = useTransform(scrollYProgress, [0.50, 0.76], [0.94, 1.04]);

  // Phase 4: Main headline 0.76–1.00
  const phase4Opacity = useTransform(scrollYProgress, [0.76, 0.86, 0.95, 1.00], [0, 1, 1, 0]);
  const phase4Y = useTransform(scrollYProgress, [0.76, 1.00], [40, -20]);

  if (!heroVisible) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 10,
      }}
    >
      {/* Phase 1 — Ghost watermark */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: phase1Opacity,
        }}
      >
        <span
          style={{
            fontSize: "clamp(4rem, 18vw, 18rem)",
            fontWeight: 900,
            background: "linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "-0.05em",
            whiteSpace: "nowrap",
            userSelect: "none",
            fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
          }}
        >
          PRANAV BORSE
        </span>
      </motion.div>

      {/* Phase 2 — Name intro */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: phase2Opacity,
          y: phase2Y,
          padding: "0 1.5rem",
          textAlign: "center",
        }}
      >
        {/* Label */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.6rem",
          marginBottom: "1.5rem",
        }}>
          <div style={{ width: "32px", height: "1px", background: "rgba(255,107,53,0.7)" }} />
          <span style={{
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#ff6b35",
            fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
          }}>Full Stack Developer</span>
          <div style={{ width: "32px", height: "1px", background: "rgba(255,107,53,0.7)" }} />
        </div>

        <h1
          style={{
            fontSize: "clamp(3.5rem, 11vw, 10rem)",
            fontWeight: 800,
            letterSpacing: "-0.045em",
            color: "#ffffff",
            lineHeight: 0.95,
            marginBottom: "1.5rem",
            fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
          }}
        >
          Pranav<br />
          <span style={{
            background: "linear-gradient(135deg, #ff6b35 0%, #ff9a6c 50%, #ffffff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>Borse.</span>
        </h1>

        <p style={{
          fontSize: "clamp(0.7rem, 1.2vw, 0.85rem)",
          fontWeight: 500,
          color: "rgba(255,255,255,0.35)",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
        }}>
          React · Next.js · TypeScript · Supabase
        </p>
      </motion.div>

      {/* Phase 3 — Role statement */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: phase3Opacity,
          scale: phase3Scale,
          padding: "0 2rem",
          textAlign: "center",
        }}
      >
        <p style={{
          fontSize: "clamp(0.7rem, 1vw, 0.8rem)",
          fontWeight: 700,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.3)",
          marginBottom: "1.5rem",
          fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
        }}>4 live projects · 2 internships · IIT competitions</p>
        <h2
          style={{
            fontSize: "clamp(2.5rem, 7.5vw, 7.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            color: "#ffffff",
            lineHeight: 1.0,
            fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
          }}
        >
          Building products<br />
          <span style={{
            background: "linear-gradient(135deg, #ff6b35, #ff9a6c)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>that actually ship.</span>
        </h2>
      </motion.div>

      {/* Phase 4 — Final CTA headline */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: phase4Opacity,
          y: phase4Y,
          padding: "0 2rem",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "clamp(2rem, 6vw, 6rem)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            color: "#ffffff",
            lineHeight: 1.05,
            marginBottom: "2rem",
            fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
          }}
        >
          From idea to production —<br />
          <span style={{
            background: "linear-gradient(135deg, #ff6b35, #ff9a6c)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>I build the full stack.</span>
        </h2>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}>
          {["React", "Next.js", "TypeScript", "Supabase", "Node.js", "PostgreSQL"].map(t => (
            <span key={t} style={{
              fontSize: "0.72rem",
              fontWeight: 600,
              color: "rgba(255,255,255,0.35)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
            }}>{t}</span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
