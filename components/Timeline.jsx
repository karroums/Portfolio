"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import { education, experience } from "@/content/site";

// Education + experience as one hover list: rows on the right,
// and the hovered entry's details render on a sticky "dossier"
// card to the left. On mobile the card is hidden and rows expand
// in place.
export default function Timeline() {
  const groups = [
    { label: "education", accent: "var(--accent-2)", items: education },
    { label: "experience", accent: "var(--accent)", items: experience },
  ];
  const flat = groups.flatMap((g) =>
    g.items.map((item) => ({ ...item, group: g.label, accent: g.accent }))
  );
  const [active, setActive] = useState(0);
  const sel = flat[active];

  let idx = -1; // running index across groups for the row list

  return (
    <section id="experience">
      <div className="wrap">
        <Reveal>
          <p className="sec-label">§ 03 / background</p>
          <h2 className="sec-title">education + experience</h2>
          <p className="sec-note">
            <span className="note-desktop">◢ hover an entry — the dossier updates on the left.</span>
            <span className="note-mobile">◢ tap an entry — it expands in place.</span>
          </p>
        </Reveal>

        <div className="bg-grid">
          {/* left: sticky dossier card */}
          <div className="detail-col">
            <div className="detail-sticky">
              <div className="dossier" style={{ "--acc": sel.accent }}>
                {/* blueprint corner ticks */}
                <span className="dt tl" /><span className="dt tr" />
                <span className="dt bl" /><span className="dt br" />

                <div className="dossier-head mono">
                  <span style={{ color: sel.accent }}>◢ {sel.group}</span>
                  <span className="dim">FILE {String(active + 1).padStart(2, "0")} / {String(flat.length).padStart(2, "0")}</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="dossier-body"
                  >
                    <div className="dossier-top">
                      <span className="monogram big mono" style={{ "--acc": sel.accent }}>{sel.code}</span>
                      <div>
                        <p className="mono years" style={{ color: sel.accent }}>{sel.years}</p>
                        <p className="mono org dim">{sel.org}</p>
                      </div>
                    </div>
                    <h3>{sel.title}</h3>
                    <p className="dim blurb">{sel.blurb}</p>
                    <div className="tags">
                      {sel.tags.map((t, i) => (
                        <motion.span
                          key={t}
                          className="tag"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.12 + i * 0.06 }}
                        >
                          {t}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* giant watermark index */}
                <span className="wm mono" aria-hidden="true">{String(active + 1).padStart(2, "0")}</span>

                {/* progress rail */}
                <div className="rail" aria-hidden="true">
                  {flat.map((f, i) => (
                    <span key={i} className={`rail-dot ${i === active ? "on" : ""}`} style={{ "--acc": f.accent }} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* right: the hover list */}
          <div className="rows-col">
            {groups.map((g) => (
              <div key={g.label}>
                <Reveal>
                  <p className="mono grp-head" style={{ color: g.accent }}>
                    ◢ {g.label} <span className="dim">/ {g.items.length}</span>
                  </p>
                </Reveal>
                {g.items.map((item) => {
                  idx += 1;
                  const i = idx;
                  const isActive = active === i;
                  return (
                    <Reveal key={item.org + item.title} delay={0.05}>
                      <button
                        type="button"
                        className={`row ${isActive ? "on" : ""}`}
                        style={{ "--row-accent": g.accent }}
                        onMouseEnter={() => setActive(i)}
                        onFocus={() => setActive(i)}
                        onClick={() => setActive(i)}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="rowHalo"
                            className="halo"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            aria-hidden="true"
                          />
                        )}
                        <span className="monogram mono" style={{ "--acc": g.accent }}>{item.code}</span>
                        <span className="row-main">
                          <span className="row-title">{item.title}</span>
                          <span className="row-org mono">{item.org}</span>
                        </span>
                        <span className="row-years mono dim">{item.years}</span>
                        <span className="row-arrow mono" aria-hidden="true">◀</span>

                        {/* mobile-only inline expansion */}
                        <span className="row-detail dim">
                          {item.blurb}
                          <span className="row-tags">
                            {item.tags.map((t) => (
                              <span key={t} className="tag">{t}</span>
                            ))}
                          </span>
                        </span>
                      </button>
                    </Reveal>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <style jsx>{`
          .bg-grid { display: grid; grid-template-columns: 0.95fr 1.05fr; gap: 48px; align-items: start; }
          .detail-sticky { position: sticky; top: 110px; }

          .dossier {
            position: relative;
            background: var(--panel);
            border: 1px solid var(--line);
            border-radius: 10px;
            padding: 26px 30px 34px;
            min-height: 360px;
            overflow: hidden;
            background-image:
              linear-gradient(color-mix(in srgb, var(--line) 40%, transparent) 1px, transparent 1px),
              linear-gradient(90deg, color-mix(in srgb, var(--line) 40%, transparent) 1px, transparent 1px);
            background-size: 32px 32px;
          }
          .dt { position: absolute; width: 10px; height: 10px; border-color: var(--acc); border-style: solid; border-width: 0; transition: border-color 0.3s; }
          .dt.tl { top: 8px; left: 8px; border-top-width: 1.5px; border-left-width: 1.5px; }
          .dt.tr { top: 8px; right: 8px; border-top-width: 1.5px; border-right-width: 1.5px; }
          .dt.bl { bottom: 8px; left: 8px; border-bottom-width: 1.5px; border-left-width: 1.5px; }
          .dt.br { bottom: 8px; right: 8px; border-bottom-width: 1.5px; border-right-width: 1.5px; }

          .dossier-head {
            display: flex; justify-content: space-between; align-items: baseline;
            font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;
            border-bottom: 1px dashed var(--line);
            padding-bottom: 12px; margin-bottom: 20px;
          }

          :global(#experience .dossier-body) { position: relative; z-index: 1; }
          .dossier-top { display: flex; align-items: center; gap: 16px; margin-bottom: 18px; }
          .monogram {
            display: inline-flex; align-items: center; justify-content: center;
            width: 44px; height: 44px; flex-shrink: 0;
            border: 1.5px solid var(--acc);
            border-radius: 8px;
            color: var(--acc);
            background: color-mix(in srgb, var(--acc) 10%, transparent);
            font-size: 13px; font-weight: 700; letter-spacing: 0.04em;
            position: relative; z-index: 1;
            transition: box-shadow 0.25s, transform 0.25s;
          }
          .monogram.big { width: 62px; height: 62px; font-size: 17px; box-shadow: 0 0 18px color-mix(in srgb, var(--acc) 25%, transparent); }
          .years { font-size: 13px; letter-spacing: 0.08em; }
          .dossier h3 { font-size: 23px; margin-top: 4px; line-height: 1.25; }
          .org { font-size: 12.5px; margin-top: 5px; }
          .blurb { font-size: 14.5px; margin-top: 16px; line-height: 1.65; }
          .tags { display: flex; gap: 6px; margin-top: 18px; flex-wrap: wrap; }

          .wm {
            position: absolute; right: 18px; bottom: -26px;
            font-size: 150px; font-weight: 700; line-height: 1;
            color: color-mix(in srgb, var(--acc) 10%, transparent);
            pointer-events: none;
            transition: color 0.3s;
          }
          .rail { position: absolute; left: 10px; top: 60px; bottom: 60px; display: flex; flex-direction: column; justify-content: center; gap: 10px; }
          .rail-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--line); transition: background 0.25s, transform 0.25s; }
          .rail-dot.on { background: var(--acc); transform: scale(1.6); box-shadow: 0 0 8px var(--acc); }

          .grp-head { font-size: 12px; text-transform: uppercase; letter-spacing: 0.14em; margin: 26px 0 6px; }
          .rows-col > div:first-child .grp-head { margin-top: 0; }

          .row {
            position: relative;
            display: grid;
            grid-template-columns: 44px 1fr auto 20px;
            align-items: center;
            gap: 16px;
            width: 100%;
            text-align: left;
            background: transparent;
            border: none;
            border-bottom: 1px solid var(--line);
            padding: 16px 10px;
            color: var(--ink);
            transition: padding-left 0.25s;
          }
          :global(#experience .halo) {
            position: absolute; inset: 2px 0;
            background: color-mix(in srgb, var(--row-accent) 7%, transparent);
            border-left: 3px solid var(--row-accent);
            border-radius: 0 8px 8px 0;
            pointer-events: none;
          }
          .row-main { display: flex; flex-direction: column; gap: 3px; min-width: 0; position: relative; z-index: 1; }
          .row-title { font-size: 17px; font-weight: 600; transition: color 0.2s; }
          .row-org { font-size: 12px; color: var(--ink-dim); }
          .row-years { font-size: 12px; white-space: nowrap; }
          .row-arrow { font-size: 11px; color: var(--row-accent); opacity: 0; transform: translateX(6px); transition: opacity 0.25s, transform 0.25s; }

          .row::after {
            content: "";
            position: absolute;
            left: 0; bottom: -1px;
            height: 1px; width: 0;
            background: var(--row-accent);
            transition: width 0.35s ease;
          }
          .row:hover::after, .row.on::after { width: 100%; }

          .row.on { padding-left: 18px; }
          .row.on .row-title { color: var(--row-accent); }
          .row.on .row-arrow { opacity: 1; transform: translateX(0); }
          .row.on .monogram { box-shadow: 0 0 14px color-mix(in srgb, var(--acc) 35%, transparent); transform: scale(1.06); }

          /* inline detail: mobile only */
          .row-detail { display: none; grid-column: 1 / -1; font-size: 13.5px; line-height: 1.6; }
          .row-tags { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 10px; }

          .note-mobile { display: none; }

          @media (max-width: 880px) {
            .bg-grid { grid-template-columns: 1fr; gap: 0; }
            .detail-col { display: none; }
            .note-desktop { display: none; }
            .note-mobile { display: inline; }
            .row { grid-template-columns: 38px 1fr auto; gap: 12px; }
            .monogram { width: 34px; height: 34px; font-size: 10.5px; }
            .row-arrow { display: none; }
            .row.on .row-detail { display: block; margin-top: 12px; }
          }
        `}</style>
      </div>
    </section>
  );
}
