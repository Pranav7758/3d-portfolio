"use client";

import React from "react";

const tags = [
  "React",
  "Next.js",
  "TypeScript",
  "Supabase",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Framer Motion",
  "REST APIs",
  "Spring Boot",
  "Vercel",
  "Git & GitHub",
  "Figma",
  "OpenAI API",
  "Gemini AI",
  "JWT Auth",
  "shadcn/ui",
];

function TagRow({
  direction,
}: {
  direction: "left" | "right";
}) {
  const doubled = [...tags, ...tags];
  return (
    <div
      style={{
        overflow: "hidden",
        width: "100%",
      }}
    >
      <div
        className={
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }
        style={{
          display: "flex",
          gap: "0.75rem",
          width: "max-content",
        }}
      >
        {doubled.map((tag, i) => {
            const isAccent = i % 7 === 3;
            return (
              <span
                key={i}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  whiteSpace: "nowrap",
                  padding: "0.45rem 1.25rem",
                  border: `1px solid ${isAccent ? "rgba(255,107,53,0.35)" : "rgba(255,255,255,0.08)"}`,
                  borderRadius: "9999px",
                  background: isAccent ? "rgba(255,107,53,0.08)" : "rgba(255,255,255,0.03)",
                  color: isAccent ? "#ff9a6c" : "rgba(255,255,255,0.6)",
                  fontSize: "0.82rem",
                  fontWeight: 500,
                  letterSpacing: "0.02em",
                  fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
                  flexShrink: 0,
                }}
              >
                <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: isAccent ? "#ff6b35" : "rgba(255,255,255,0.2)", display: "inline-block", flexShrink: 0 }} />
                {tag}
              </span>
            );
          })}
      </div>
    </div>
  );
}

export default function TagScroll() {
  return (
    <section
      style={{
        background: "#0d0d0d",
        padding: "5rem 0",
        overflow: "hidden",
        position: "relative",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      {/* Fade edges */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2, background: "linear-gradient(90deg, #0d0d0d 0%, transparent 8%, transparent 92%, #0d0d0d 100%)" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
        <TagRow direction="left" />
        <TagRow direction="right" />
      </div>
    </section>
  );
}
