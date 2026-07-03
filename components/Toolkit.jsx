"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { toolkit } from "@/content/site";

const TONES = {
  amber: "var(--accent)",
  blue: "var(--accent-2)",
  red: "#ff6b5e",
};

// Certification rendered as a QC inspection stamp that slams onto
// the sheet when scrolled into view.
function Stamp({ s, i }) {
  const ink = TONES[s.tone] || "var(--accent)";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 2.2, rotate: -20 }}
      whileInView={{ opacity: 1, scale: 1, rotate: -6 + i * 5 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 320, damping: 17, delay: 0.15 + i * 0.22 }}
      className="stamp mono"
      style={{ "--ink": ink }}
    >
      <span className="s-ring">
        <span className="s-short">{s.short}</span>
        <span className="s-cert">CERTIFIED</span>
      </span>
      <span className="s-title">{s.title}</span>
      <span className="s-org">{s.org}</span>

      <style jsx>{`
        /* motion.* elements don't get styled-jsx scope classes — use :global */
        :global(#toolkit .stamp) { display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; color: var(--ink); }
        .s-ring {
          width: 104px; height: 104px; border-radius: 50%;
          border: 2.5px double var(--ink);
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
          box-shadow: inset 0 0 0 3px transparent, inset 0 0 0 4px color-mix(in srgb, var(--ink) 45%, transparent);
          background: color-mix(in srgb, var(--ink) 6%, transparent);
        }
        .s-short { font-size: 22px; font-weight: 700; letter-spacing: 0.08em; color: var(--ink); }
        .s-cert { font-size: 8px; letter-spacing: 0.34em; color: var(--ink); opacity: 0.8; }
        .s-title { font-size: 12.5px; color: var(--ink); max-width: 150px; line-height: 1.3; }
        .s-org { font-size: 10px; color: var(--ink-dim); letter-spacing: 0.06em; }
      `}</style>
    </motion.div>
  );
}

export default function Toolkit() {
  return (
    <section id="toolkit">
      <div className="wrap">
        <Reveal>
          <p className="sec-label">§ 05 / toolkit & credentials</p>
          <h2 className="sec-title">bill of materials.</h2>
          <p className="sec-note">◢ everything on the bench — inspected, stamped, and calibrated.</p>
        </Reveal>

        <div className="tk-grid">
          {/* left: the BOM table */}
          <Reveal>
            <div className="bom">
              <div className="bom-head mono">
                <span className="amber">{toolkit.bomTitle}</span>
                <span className="legend dim">{toolkit.legend}</span>
              </div>
              <div className="bom-cols mono dim">
                <span>ITEM</span>
                <span>DESCRIPTION</span>
                <span>QTY</span>
              </div>
              {toolkit.groups.map((g, gi) => (
                <motion.div
                  key={g.area}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: gi * 0.09, duration: 0.4 }}
                  className="bom-row"
                >
                  <div className="bom-line mono">
                    <span className="bom-no blue">{String(gi + 1).padStart(2, "0")}</span>
                    <span className="bom-desc">{g.area}</span>
                    <span className="bom-qty dim">{g.items.length}</span>
                  </div>
                  <div className="bom-items">
                    {g.items.map((item) => (
                      <span key={item.name} className={`bom-chip mono ${item.hot ? "hot" : ""}`}>
                        {item.hot && <span className="star">★</span>}
                        {item.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </Reveal>

          {/* right: QC stamps + language calibration */}
          <div className="qc">
            <Reveal delay={0.1}>
              <p className="mono amber qc-head">◢ quality control — certifications</p>
            </Reveal>
            <div className="stamps">
              {toolkit.stamps.map((s, i) => (
                <Stamp key={s.title} s={s} i={i} />
              ))}
            </div>

            <Reveal delay={0.15}>
              <p className="mono amber qc-head" style={{ marginTop: 48 }}>◢ calibration — languages</p>
              <div className="langs">
                {toolkit.languages.map((l, i) => (
                  <div key={l.name} className="lang mono">
                    <span className="l-name">{l.name}</span>
                    <span className="l-bar">
                      <motion.span
                        className="l-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${l.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.12, duration: 0.7, ease: "easeOut" }}
                      />
                    </span>
                    <span className="l-level dim">{l.level}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <style jsx>{`
          .tk-grid { display: grid; grid-template-columns: 1.35fr 1fr; gap: 56px; align-items: start; }

          .bom { border: 1.5px solid var(--line); background: color-mix(in srgb, var(--bg-soft) 70%, transparent); }
          .bom-head { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap; padding: 12px 18px; border-bottom: 1.5px solid var(--line); font-size: 12px; letter-spacing: 0.12em; }
          .legend { font-size: 10px; letter-spacing: 0.06em; }
          .bom-cols { display: grid; grid-template-columns: 56px 1fr 44px; gap: 14px; padding: 8px 18px; border-bottom: 1px solid var(--line); font-size: 9.5px; letter-spacing: 0.14em; }
          /* motion.* elements don't get styled-jsx scope classes — use :global */
          :global(#toolkit .bom-row) { border-bottom: 1px solid var(--line); padding: 14px 18px 16px; transition: background 0.2s; }
          :global(#toolkit .bom-row:last-child) { border-bottom: none; }
          :global(#toolkit .bom-row:hover) { background: color-mix(in srgb, var(--accent) 4%, transparent); }
          .bom-line { display: grid; grid-template-columns: 56px 1fr 44px; gap: 14px; align-items: baseline; }
          .bom-no { font-size: 14px; }
          .bom-desc { font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--ink); }
          .bom-qty { font-size: 12px; }
          .bom-items { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; padding-left: 70px; }
          .bom-chip {
            display: inline-flex; align-items: center; gap: 6px;
            font-size: 13px;
            padding: 6px 13px;
            border: 1px solid var(--line);
            border-radius: 999px;
            color: var(--ink-dim);
            transition: border-color 0.2s, color 0.2s, transform 0.2s, box-shadow 0.2s;
            cursor: default;
          }
          .bom-chip:hover { transform: translateY(-2px); border-color: var(--accent-2); color: var(--ink); }
          .bom-chip.hot {
            border-color: color-mix(in srgb, var(--accent) 65%, var(--line));
            background: color-mix(in srgb, var(--accent) 9%, transparent);
            color: var(--ink);
            font-weight: 600;
          }
          .bom-chip.hot:hover { border-color: var(--accent); box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 30%, transparent); }
          .bom-chip .star { color: var(--accent); font-size: 11px; }

          .qc-head { font-size: 12px; letter-spacing: 0.12em; margin-bottom: 26px; }
          .stamps { display: flex; flex-wrap: wrap; gap: 34px 40px; justify-content: flex-start; }

          .langs { display: flex; flex-direction: column; gap: 14px; }
          .lang { display: grid; grid-template-columns: 84px 1fr 80px; align-items: center; gap: 14px; font-size: 13px; }
          .l-bar { height: 6px; background: var(--line); border-radius: 999px; overflow: hidden; display: block; }
          .l-bar :global(.l-fill) { display: block; height: 100%; background: var(--accent-2); border-radius: 999px; }
          .l-level { font-size: 11px; text-align: right; }

          @media (max-width: 880px) {
            .tk-grid { grid-template-columns: 1fr; gap: 48px; }
            .bom-items { padding-left: 0; }
          }
        `}</style>
      </div>
    </section>
  );
}
