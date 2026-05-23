"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

const socials = [
  { href: "https://linkedin.com/in/pranav-borse", icon: <LinkedInIcon />, label: "LinkedIn" },
  { href: "https://github.com/Pranav7758",        icon: <GitHubIcon />,   label: "GitHub"   },
  { href: "mailto:borsepranav700@gmail.com",       icon: <MailIcon />,     label: "Email"    },
];

function SocialBtn({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        width: "44px", height: "44px", borderRadius: "10px",
        background: hovered ? "rgba(255,107,53,0.12)" : "rgba(255,255,255,0.04)",
        border: `1px solid ${hovered ? "rgba(255,107,53,0.4)" : "rgba(255,255,255,0.08)"}`,
        color: hovered ? "#ff6b35" : "rgba(255,255,255,0.4)",
        transition: "all 0.25s ease",
        textDecoration: "none",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
      }}
    >
      {icon}
    </a>
  );
}

export default function Footer() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-100px" });

  return (
    <>
      {/* ── BIG CTA SECTION ── */}
      <section
        ref={ctaRef}
        style={{
          background: "#0d0d0d",
          padding: "8rem 1.5rem 10rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Radial glow behind CTA */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse 80% 60% at 50% 80%, rgba(255,107,53,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        {/* Top border line */}
        <div style={{
          position: "absolute", top: 0, left: "10%", right: "10%", height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
        }} />

        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="section-label"
            style={{ justifyContent: "center" }}
          >
            Get in Touch
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: "#ffffff",
              lineHeight: 1.05,
              marginBottom: "1.5rem",
              fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
            }}
          >
            Let&apos;s build something{" "}
            <span style={{
              background: "linear-gradient(135deg, #ff6b35, #ff9a6c)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>real.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "1.05rem",
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.7,
              marginBottom: "3rem",
              maxWidth: "520px",
              margin: "0 auto 3rem",
              fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
            }}
          >
            Open to full-time roles, freelance projects, and collaborations.
            Drop me a message and I&apos;ll get back within 24 hours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}
          >
            <a
              href="mailto:borsepranav700@gmail.com"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                padding: "0.85rem 2rem",
                background: "#ff6b35",
                color: "#ffffff",
                borderRadius: "999px",
                textDecoration: "none",
                fontSize: "0.9rem",
                fontWeight: 700,
                letterSpacing: "0.02em",
                fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
                transition: "opacity 0.2s, transform 0.2s",
                boxShadow: "0 0 32px rgba(255,107,53,0.3)",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = "0.88"; (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.03)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = "1"; (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)"; }}
            >
              <MailIcon /> borsepranav700@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/pranav-borse"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                padding: "0.85rem 2rem",
                background: "rgba(255,255,255,0.05)",
                color: "rgba(255,255,255,0.75)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "999px",
                textDecoration: "none",
                fontSize: "0.9rem",
                fontWeight: 600,
                letterSpacing: "0.02em",
                fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.3)"; (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.12)"; (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.75)"; }}
            >
              <LinkedInIcon /> LinkedIn
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER BAR ── */}
      <footer style={{
        background: "#080808",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "2.5rem 1.5rem",
      }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
        }}>
          {/* Brand */}
          <div>
            <p style={{
              fontSize: "0.9rem", fontWeight: 700, color: "#ffffff",
              letterSpacing: "-0.02em", marginBottom: "0.2rem",
              fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
            }}>Pranav Borse</p>
            <p style={{
              fontSize: "0.72rem", color: "rgba(255,255,255,0.25)",
              fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
            }}>Full Stack Developer · React · Next.js · TypeScript · Supabase</p>
          </div>

          {/* Socials */}
          <div style={{ display: "flex", gap: "0.65rem" }}>
            {socials.map(s => <SocialBtn key={s.label} {...s} />)}
          </div>

          {/* Copyright */}
          <p style={{
            fontSize: "0.72rem", color: "rgba(255,255,255,0.2)",
            fontFamily: "var(--font-plus-jakarta-sans), sans-serif",
          }}>
            © 2026 Pranav Borse
          </p>
        </div>
      </footer>
    </>
  );
}
