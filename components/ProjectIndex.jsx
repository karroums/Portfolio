"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { projectFolders } from "@/content/site";
import PartViewport from "./PartViewport";
import { catalog } from "./catalog";

// /projects — the expanded index, styled like a CAD part catalog.
// Every project from every folder in content/site.js becomes a uniform
// viewport tile (image up top, navy title plate below) linking to its
// own page at /projects/<slug>. Add items to projectFolders and they
// show up here automatically. Give any item an
// `image: "/projects/whatever.png"` (drop files in /public/projects/)
// and it replaces the wireframe placeholder.
export default function ProjectIndex() {
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? catalog : catalog.filter((e) => e.folderId === filter);

  return (
    <main id="index">
      {/* slim header — same identity mark as the main nav */}
      <header className="bar">
        <Link href="/" className="mono brand">
          <span className="gear-spin amber">⚙</span> salwa<span className="dim">.sldprt</span>
        </Link>
        <span className="mono dim path">~/projects — part catalog</span>
        <Link href="/#projects" className="mono back">◀ back to the drawing sheet</Link>
      </header>

      <section style={{ borderTop: "none", paddingTop: 64 }}>
        <div className="wrap">
          <p className="sec-label">§ all of it / no formalities</p>
          <h2 className="sec-title">every project.</h2>
          <p className="sec-note">
            ◢ the full assembly — {catalog.length} parts and counting. every tile opens its own page.
          </p>

          {/* command-manager style filter tabs */}
          <div className="cmdbar mono" role="tablist" aria-label="filter projects by folder">
            <button
              type="button"
              className={`ftab ${filter === "all" ? "on" : ""}`}
              onClick={() => setFilter("all")}
            >
              all parts <b>{catalog.length}</b>
            </button>
            {projectFolders.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`ftab ${filter === f.id ? "on" : ""}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}/ <b>{f.items.length}</b>
              </button>
            ))}
            <span className="cmd-note dim">ISO VIEW · SHADED W/ EDGES</span>
          </div>

          <motion.div layout className="grid">
            <AnimatePresence mode="popLayout">
              {shown.map((e, i) => (
                <motion.article
                  layout
                  key={e.slug}
                  id={e.slug}
                  className="tile"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                >
                  <Link href={`/projects/${e.slug}`} className="tile-link">
                    <PartViewport entry={e} />
                    <div className="plate">
                      <h3>{e.title}</h3>
                      <span className="mono plate-sub">{e.year} · {e.kind}</span>
                    </div>
                    <span className="mono open-hint" aria-hidden="true">⤢ open part</span>
                  </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          <p className="mono dim outro">
            // end of catalog — more parts get filed here as they ship.{" "}
            <Link href="/#projects" className="amber">back to the main sheet ◀</Link>
          </p>
        </div>
      </section>

      <style jsx>{`
        /* NOTE: motion.* and next/link elements need :global() — styled-jsx
           only scopes plain DOM elements. */
        .bar {
          position: sticky; top: 0; z-index: 50;
          display: flex; align-items: center; gap: 18px;
          padding: 22px clamp(24px, 4vw, 56px);
          background: color-mix(in srgb, var(--bg) 85%, transparent);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--line);
        }
        :global(#index .brand) { font-size: 19px; white-space: nowrap; }
        .path { flex: 1; font-size: 12.5px; letter-spacing: 0.05em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        :global(#index .back) {
          font-size: 13px; padding: 8px 16px;
          border: 1px solid var(--line); border-radius: 6px;
          color: var(--ink-dim); white-space: nowrap;
          transition: border-color 0.2s, color 0.2s;
        }
        :global(#index .back:hover) { border-color: var(--accent); color: var(--accent); }

        /* filter tabs, command-manager style */
        .cmdbar {
          display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
          border: 1px solid var(--line);
          border-radius: 10px 10px 0 0;
          border-bottom: 2px solid var(--accent-2);
          padding: 10px 14px;
          margin-bottom: 24px;
          background: linear-gradient(180deg, var(--panel), color-mix(in srgb, var(--panel) 60%, var(--bg)));
        }
        .ftab {
          background: transparent;
          border: 1px solid transparent;
          border-radius: 6px;
          color: var(--ink-dim);
          font-size: 12.5px;
          padding: 8px 14px;
          letter-spacing: 0.04em;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .ftab b { color: var(--accent-2); font-weight: 400; margin-left: 5px; }
        .ftab:hover { border-color: var(--line); color: var(--ink); }
        .ftab.on { border-color: var(--accent-2); color: var(--ink); background: color-mix(in srgb, var(--accent-2) 12%, transparent); }
        .cmd-note { margin-left: auto; font-size: 10px; letter-spacing: 0.18em; white-space: nowrap; }

        /* ——— the uniform tile grid ——— */
        :global(#index .grid) {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(262px, 1fr));
          gap: 18px;
          align-items: stretch;
        }
        :global(#index .tile) {
          position: relative;
          border: 1px solid var(--line);
          border-radius: 10px;
          overflow: hidden;
          background: var(--panel);
          transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
        }
        :global(#index .tile:hover) {
          transform: translateY(-4px);
          border-color: var(--accent-2);
          box-shadow: 0 16px 44px rgba(0, 0, 0, 0.45), 0 0 0 1px var(--accent-2);
        }
        :global(#index .tile-link) { display: flex; flex-direction: column; height: 100%; }
        :global(#index .tile:hover .vp img),
        :global(#index .tile:hover .vp .ph) { transform: scale(1.05); }

        /* the navy title plate, same height on every tile */
        .plate {
          display: flex; flex-direction: column; justify-content: center; gap: 3px;
          text-align: center;
          min-height: 76px;
          flex: 1;
          padding: 12px 14px;
          background: linear-gradient(180deg, #2b4270, #223354);
          border-top: 2px solid color-mix(in srgb, var(--accent-2) 55%, transparent);
        }
        .plate h3 {
          font-size: 16.5px;
          font-weight: 700;
          color: #f2f5fa;
          line-height: 1.25;
        }
        .plate-sub { font-size: 10.5px; letter-spacing: 0.1em; color: #93a9cf; text-transform: uppercase; }

        .open-hint {
          position: absolute;
          top: calc((100% - 76px) / 2);
          left: 50%;
          transform: translate(-50%, -50%) scale(0.9);
          font-size: 12px; letter-spacing: 0.12em;
          color: #eef3f8;
          background: rgba(20, 30, 44, 0.8);
          padding: 8px 16px;
          border-radius: 999px;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.2s, transform 0.2s;
        }
        :global(#index .tile:hover) .open-hint { opacity: 1; transform: translate(-50%, -50%) scale(1); }

        :global(#index .outro) { margin-top: 40px; font-size: 12.5px; }

        @media (max-width: 700px) {
          .path { display: none; }
          :global(#index .grid) { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
          .cmd-note { display: none; }
        }

        @media (max-width: 480px) {
          .bar { padding: 14px 16px; gap: 12px; }
          :global(#index .brand) { font-size: 16px; }
          :global(#index .back) { font-size: 11.5px; padding: 7px 12px; }
          .cmdbar { padding: 8px 10px; gap: 6px; }
          .ftab { font-size: 11.5px; padding: 6px 10px; }
          :global(#index .grid) { grid-template-columns: repeat(2, 1fr); gap: 10px; }
          .plate { min-height: 62px; padding: 10px 10px; }
          .plate h3 { font-size: 13.5px; }
          .plate-sub { font-size: 9px; }
        }
      `}</style>
    </main>
  );
}
