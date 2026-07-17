"use client";
import { site } from "@/content/site";
import Clock from "./Clock";
import RoverBot from "./RoverBot";

// Slim top bar: identity on the left, live clock + availability on the right,
// and a little rover that paces the bar in between.
export default function Nav() {
  return (
    <header className="topbar">
      <div className="wrap inner">
        <a href="#intro" className="mono brand">
          <span className="gear-spin amber">⚙</span> salwa<span className="dim">.sldprt</span>
        </a>
        <Clock />
      </div>
      <RoverBot />

      <style jsx>{`
        .topbar {
          position: sticky;
          top: 0;
          z-index: 50;
          background: color-mix(in srgb, var(--bg) 85%, transparent);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--line);
        }
        .inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 22px 24px;
        }
        .brand { font-size: 19px; white-space: nowrap; }

        @media (max-width: 760px) {
          .inner { padding: 16px 18px; gap: 10px; }
          .brand { font-size: 16px; }
        }
        @media (max-width: 480px) {
          .inner { padding: 13px 16px; }
        }
      `}</style>
    </header>
  );
}
