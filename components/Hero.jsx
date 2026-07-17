"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { site, hero } from "@/content/site";

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: d, duration: 0.7, ease: [0.21, 0.6, 0.35, 1] },
});

// Third-angle projection symbol (truncated cone: front view + side view)
function ProjectionSymbol() {
  return (
    <svg width="44" height="20" viewBox="0 0 44 20" fill="none" aria-hidden="true">
      <circle cx="9" cy="10" r="8" stroke="currentColor" strokeWidth="1" />
      <circle cx="9" cy="10" r="3.5" stroke="currentColor" strokeWidth="1" />
      <path d="M24 3 L42 6 L42 14 L24 17 Z" stroke="currentColor" strokeWidth="1" />
      <line x1="24" y1="10" x2="42" y2="10" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 2" />
    </svg>
  );
}

// SolidWorks-style title block: approvals grid on the left, tolerance
// notes in the middle, title + size/dwg/rev + scale strip on the right.
function TitleBlock({ tb }) {
  return (
    <div className="tblock mono">
      <div className="tb-col tb-appr">
        <div className="tb-appr-head">
          <span />
          <span>NAME</span>
          <span>DATE</span>
        </div>
        {tb.approvals.map(([role, name, date]) => (
          <div key={role} className="tb-appr-row">
            <span className="dim">{role}</span>
            <span>{name}</span>
            <span className="dim">{date}</span>
          </div>
        ))}
        <div className="tb-cell">
          <span className="tb-lab">MATERIAL</span>
          <span className="tb-val">{tb.material}</span>
        </div>
        <div className="tb-cell" style={{ borderBottom: "none" }}>
          <span className="tb-lab">FINISH</span>
          <span className="tb-val">{tb.finish}</span>
        </div>
      </div>

      <div className="tb-col tb-notes">
        <span className="tb-lab">{tb.unless}</span>
        {tb.unlessNotes.map((n) => (
          <span key={n} className="tb-note dim">{n}</span>
        ))}
      </div>

      <div className="tb-col tb-main">
        <div className="tb-company dim">{tb.company}</div>
        <div className="tb-title">
          <span className="tb-lab">TITLE:</span>
          <strong>{tb.title}</strong>
          <span className="tb-sub dim">{tb.subtitle}</span>
        </div>
        <div className="tb-dwg">
          <div className="tb-cell" style={{ borderBottom: "none", borderRight: "1px solid var(--line)" }}>
            <span className="tb-lab">SIZE</span>
            <span className="tb-val amber">{tb.size}</span>
          </div>
          <div className="tb-cell" style={{ borderBottom: "none", borderRight: "1px solid var(--line)", flex: 1 }}>
            <span className="tb-lab">DWG. NO.</span>
            <span className="tb-val">{tb.dwgNo}</span>
          </div>
          <div className="tb-cell" style={{ borderBottom: "none" }}>
            <span className="tb-lab">REV</span>
            <span className="tb-val amber">{tb.rev}</span>
          </div>
        </div>
        <div className="tb-strip dim">
          <span>SCALE: {tb.scale}</span>
          <span>WEIGHT: {tb.weight}</span>
          <span>SHEET {tb.sheet}</span>
        </div>
      </div>

      <style jsx>{`
        .tblock {
          display: flex;
          align-items: stretch;
          border: 1.5px solid var(--line);
          background: color-mix(in srgb, var(--bg) 70%, transparent);
          font-size: 13.5px;
          line-height: 1.4;
          width: fit-content;
          max-width: 100%;
        }
        .tb-col { display: flex; flex-direction: column; }
        .tb-lab { font-size: 10.5px; letter-spacing: 0.09em; color: var(--ink-dim); display: block; }
        .tb-val { font-size: 13.5px; color: var(--ink); }

        .tb-appr { border-right: 1px solid var(--line); min-width: 250px; }
        .tb-appr-head, .tb-appr-row {
          display: grid;
          grid-template-columns: 92px 1fr 68px;
          gap: 8px;
          padding: 5px 12px;
          border-bottom: 1px solid var(--line);
          font-size: 12px;
          align-items: baseline;
        }
        .tb-appr-head { color: var(--ink-dim); font-size: 10.5px; letter-spacing: 0.09em; }
        .tb-cell { padding: 6px 12px; border-bottom: 1px solid var(--line); }

        .tb-notes { border-right: 1px solid var(--line); padding: 9px 14px; gap: 5px; min-width: 230px; justify-content: flex-start; }
        .tb-note { font-size: 11.5px; letter-spacing: 0.03em; }

        .tb-main { min-width: 330px; }
        .tb-company { font-size: 11px; letter-spacing: 0.14em; padding: 6px 14px; border-bottom: 1px solid var(--line); }
        .tb-title { padding: 9px 14px; border-bottom: 1px solid var(--line); flex: 1; }
        .tb-title strong { display: block; font-size: 18px; letter-spacing: 0.04em; color: var(--accent-2); margin-top: 2px; }
        .tb-sub { display: block; font-size: 10.5px; letter-spacing: 0.06em; margin-top: 3px; }
        .tb-dwg { display: flex; border-bottom: 1px solid var(--line); }
        .tb-strip { display: flex; justify-content: space-between; gap: 16px; padding: 6px 14px; font-size: 11.5px; letter-spacing: 0.05em; }

        @media (max-width: 900px) {
          .tblock { flex-direction: column; width: 100%; }
          .tb-appr, .tb-notes { border-right: none; border-bottom: 1px solid var(--line); min-width: 0; }
          .tb-main { min-width: 0; }
        }

        @media (max-width: 480px) {
          .tblock { font-size: 12px; }
          .tb-appr-head, .tb-appr-row { grid-template-columns: 72px 1fr 60px; gap: 6px; padding: 5px 10px; font-size: 11px; }
          .tb-cell { padding: 5px 10px; }
          .tb-notes { padding: 8px 10px; }
          .tb-note { font-size: 10.5px; }
          .tb-title strong { font-size: 15px; }
          .tb-strip { flex-wrap: wrap; gap: 6px 14px; }
          .tb-val { font-size: 12px; }
        }
      `}</style>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="intro" style={{ padding: "18px 0 42px", borderTop: "none" }}>
      <div className="wrap">
        <motion.div {...fade(0)} className="sheet">
          {/* corner registration ticks */}
          <span className="tick tl" /><span className="tick tr" />
          <span className="tick bl" /><span className="tick br" />

          {/* zone markers */}
          <div className="zones-top" aria-hidden="true">
            {["1", "2", "3", "4"].map((z) => <span key={z}>{z}</span>)}
          </div>
          <div className="zones-side" aria-hidden="true">
            {["A", "B", "C"].map((z) => <span key={z}>{z}</span>)}
          </div>

          {/* header strip */}
          <div className="sheet-head">
            <span className="mono dim">{hero.sheetLabel}</span>
            <div className="proj mono dim">
              <ProjectionSymbol />
            </div>
          </div>

          {/* main drawing view — the name is the part geometry */}
          <div className="view">
            <motion.h1 {...fade(0.12)}>
              salwa<br />karroum<span className="amber">.</span>
            </motion.h1>

            {/* dimension line */}
            <motion.div {...fade(0.24)} className="dim-line" aria-hidden="true">
              <span className="dl-end" />
              <span className="dl-bar" />
              <span className="mono dl-num">{hero.dimension}</span>
              <span className="dl-bar" />
              <span className="dl-end" />
            </motion.div>

            <motion.div {...fade(0.32)} className="idline">
              <p className="mono pron">{site.pronunciation}</p>
              <span className="avail-badge mono">
                <span className="dot" />
                {site.availability}
              </span>
            </motion.div>

            {/* GD&T flags directly under the name */}
            <motion.div {...fade(0.42)} className="flags">
              {hero.flags.map((f, i) => (
                <span key={f} className={`flag mono ${i === 0 ? "hot" : ""}`}>{f}</span>
              ))}
            </motion.div>
          </div>

          {/* title block pinned to the bottom-right, like a real drawing —
              with the escape hatch stamped bottom-left */}
          <motion.div {...fade(0.5)} className="tb-anchor">
            <div className="skip-box">
              <Link href="/projects" className="skip mono">
                skip the formalities <span aria-hidden="true">⏭</span>
              </Link>
              <span className="skip-note mono dim">→ every project, one grid, zero scrolling theatrics</span>
            </div>
            <TitleBlock tb={hero.tb} />
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        /* NOTE: rules on motion.* elements need :global() — styled-jsx
           only scopes plain DOM elements. */
        :global(#intro .sheet) {
          position: relative;
          border: 1.5px solid var(--line);
          background: color-mix(in srgb, var(--bg-soft) 60%, transparent);
          padding: 30px 38px 26px;
          box-shadow: inset 0 0 0 4px var(--bg), inset 0 0 0 5px var(--line);
          display: flex;
          flex-direction: column;
          width: 100%;
        }
        /* corner ticks */
        .tick { position: absolute; width: 12px; height: 12px; border-color: var(--accent); border-style: solid; border-width: 0; }
        .tick.tl { top: 10px; left: 10px; border-top-width: 1.5px; border-left-width: 1.5px; }
        .tick.tr { top: 10px; right: 10px; border-top-width: 1.5px; border-right-width: 1.5px; }
        .tick.bl { bottom: 10px; left: 10px; border-bottom-width: 1.5px; border-left-width: 1.5px; }
        .tick.br { bottom: 10px; right: 10px; border-bottom-width: 1.5px; border-right-width: 1.5px; }
        /* zone markers */
        .zones-top { position: absolute; top: 13px; left: 0; right: 0; display: flex; justify-content: space-around; font-family: var(--font-m); font-size: 10px; color: var(--ink-dim); opacity: 0.5; pointer-events: none; }
        .zones-side { position: absolute; top: 0; bottom: 0; left: 14px; display: flex; flex-direction: column; justify-content: space-around; font-family: var(--font-m); font-size: 10px; color: var(--ink-dim); opacity: 0.5; pointer-events: none; }

        .sheet-head { display: flex; justify-content: space-between; align-items: center; gap: 16px; border-bottom: 1px dashed var(--line); padding-bottom: 10px; margin-bottom: 4px; font-size: 12px; letter-spacing: 0.08em; }
        .proj { display: flex; align-items: center; gap: 8px; color: var(--accent-2); }

        .view { padding: 18px 0 10px; }
        :global(#intro .view h1) { font-size: clamp(64px, 10.5vw, 150px); line-height: 0.88; letter-spacing: -0.04em; font-weight: 700; }

        :global(#intro .dim-line) { display: flex; align-items: center; gap: 6px; margin-top: 18px; max-width: 430px; color: var(--accent-2); }
        .dl-end { width: 1px; height: 14px; background: var(--accent-2); flex-shrink: 0; }
        .dl-bar { flex: 1; height: 1px; background: var(--accent-2); }
        .dl-num { font-size: 14px; white-space: nowrap; padding: 0 2px; }

        /* pronunciation + availability: bigger, right under the name */
        :global(#intro .idline) { display: flex; align-items: center; gap: 26px; flex-wrap: wrap; margin-top: 20px; }
        .pron { font-size: clamp(18px, 2.2vw, 26px); color: var(--ink-dim); }
        .avail-badge { display: inline-flex; align-items: center; gap: 12px; width: fit-content; font-size: clamp(16px, 1.9vw, 22px); padding: 12px 24px; border: 1.5px solid var(--accent); color: var(--accent); letter-spacing: 0.03em; }
        .avail-badge .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 10px var(--accent); animation: pulseDot 2s ease-in-out infinite; }
        @keyframes pulseDot { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(0.75); opacity: 0.6; } }

        /* GD&T flags under the identity line */
        :global(#intro .flags) { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 22px; }
        .flag { font-size: 14px; padding: 9px 16px; border: 1px solid var(--line); background: var(--bg); color: var(--ink-dim); white-space: nowrap; }
        .flag.hot { border-color: var(--accent); color: var(--accent); }

        :global(#intro .tb-anchor) { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap; margin-top: 26px; }

        /* the escape hatch — solid blueprint blue so it reads as a real
           control, not another decorative amber callout. next/link renders
           a component, so :global() */
        .skip-box { display: flex; flex-direction: column; gap: 9px; }
        :global(#intro .skip) {
          display: inline-flex; align-items: center; gap: 12px;
          width: fit-content;
          font-size: clamp(15px, 1.7vw, 19px);
          font-weight: 700;
          letter-spacing: 0.04em;
          padding: 14px 26px;
          border: none;
          border-radius: 8px;
          background: linear-gradient(135deg, var(--accent-2), #5b7dff);
          color: #0a0e16;
          box-shadow: 0 0 26px color-mix(in srgb, var(--accent-2) 40%, transparent), 0 6px 18px rgba(0, 0, 0, 0.35);
          animation: skipGlow 2.8s ease-in-out infinite;
          transition: transform 0.2s, filter 0.2s, box-shadow 0.2s;
        }
        :global(#intro .skip:hover) {
          transform: translateY(-2px);
          filter: brightness(1.1);
          box-shadow: 0 0 42px color-mix(in srgb, var(--accent-2) 65%, transparent), 0 10px 24px rgba(0, 0, 0, 0.4);
        }
        @keyframes skipGlow {
          0%, 100% { box-shadow: 0 0 22px color-mix(in srgb, var(--accent-2) 32%, transparent), 0 6px 18px rgba(0, 0, 0, 0.35); }
          50% { box-shadow: 0 0 38px color-mix(in srgb, var(--accent-2) 58%, transparent), 0 6px 18px rgba(0, 0, 0, 0.35); }
        }
        .skip-note { font-size: 11.5px; letter-spacing: 0.06em; color: color-mix(in srgb, var(--accent-2) 70%, var(--ink-dim)); }

        @media (max-width: 820px) {
          :global(#intro .sheet) { padding: 22px 18px 18px; }
          .view { padding: 14px 0 6px; }
          :global(#intro .view h1) { font-size: clamp(52px, 14.5vw, 96px); }
          :global(#intro .idline) { gap: 12px; margin-top: 14px; }
          .pron { font-size: 15px; }
          .avail-badge { font-size: 13px; padding: 8px 14px; }
          :global(#intro .flags) { gap: 8px; margin-top: 14px; }
          .flag { font-size: 11px; padding: 6px 10px; }
          :global(#intro .tb-anchor) { margin-top: 18px; }
          :global(#intro .skip) { font-size: 13px; padding: 9px 16px; }
          .skip-note { font-size: 10px; }
          .zones-side { display: none; }
        }

        @media (max-width: 480px) {
          :global(#intro .sheet) { padding: 16px 12px 14px; box-shadow: inset 0 0 0 3px var(--bg), inset 0 0 0 4px var(--line); }
          :global(#intro .view h1) { font-size: clamp(44px, 15vw, 64px); }
          .zones-top { display: none; }
          .sheet-head { font-size: 10.5px; }
          :global(#intro .dim-line) { max-width: 100%; }
          .dl-num { font-size: 11.5px; }
          :global(#intro .tb-anchor) { gap: 18px; }
          .skip-box { width: 100%; }
          :global(#intro .skip) { width: 100%; justify-content: center; }
        }
      `}</style>
    </section>
  );
}
