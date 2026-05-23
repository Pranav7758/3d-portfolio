"use client";

import React, { useRef } from "react";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import TagScroll from "@/components/TagScroll";
import AboutMeSplit from "@/components/AboutMeSplit";
import ServicesGrid from "@/components/ServicesGrid";
import JourneyTimeline from "@/components/JourneyTimeline";
import Courses from "@/components/Courses";
import Footer from "@/components/Footer";

function Divider() {
  return (
    <div style={{
      width: "100%",
      height: "1px",
      background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.07) 30%, rgba(255,107,53,0.15) 50%, rgba(255,255,255,0.07) 70%, transparent 100%)",
    }} />
  );
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <main style={{ background: "#0d0d0d", minHeight: "100vh" }}>
      {/* Hero scroll section — 500vh tall */}
      <div
        ref={heroRef}
        style={{ position: "relative", height: "500vh" }}
      >
        <ScrollyCanvas heroRef={heroRef} />
        <Overlay heroRef={heroRef} />
      </div>

      {/* Below-hero sections */}
      <TagScroll />
      <AboutMeSplit />
      <Divider />
      <ServicesGrid />
      <Divider />
      <JourneyTimeline />
      <Divider />
      <Courses />
      <Footer />
    </main>
  );
}
