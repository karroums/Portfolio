"use client";
import { site } from "@/content/site";
import Clock from "./Clock";
import RoverBot from "./RoverBot";

// Slim top bar: identity on the left, live clock + availability on the right,
// and a little rover that paces the bar in between.
export default function Nav() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "color-mix(in srgb, var(--bg) 85%, transparent)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div
        className="wrap"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "22px 24px",
          gap: 16,
        }}
      >
        <a href="#intro" className="mono" style={{ fontSize: 19 }}>
          <span className="gear-spin amber">⚙</span> salwa<span className="dim">.sldprt</span>
        </a>
        <Clock />
      </div>
      <RoverBot />
    </header>
  );
}
