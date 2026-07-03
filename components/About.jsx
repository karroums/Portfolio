"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import NotesBlock from "./NotesBlock";
import { about, notes, player } from "@/content/site";

export default function About() {
  const chars = about.heading.split("");

  return (
    <section id="about">
      <div className="wrap">
        <Reveal>
          <p className="sec-label">§ 01 / about</p>
        </Reveal>

        {/* heading springs in letter by letter; hover it for a wave */}
        <h2 className="sec-title h2-anim" aria-label={about.heading}>
          {chars.map((c, i) => (
            <motion.span
              key={i}
              className="ch"
              aria-hidden="true"
              initial={{ opacity: 0, y: 26, rotate: 10 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.035, type: "spring", stiffness: 380, damping: 20 }}
              style={{ display: "inline-block", whiteSpace: "pre", animationDelay: `${i * 0.035}s` }}
            >
              {c}
            </motion.span>
          ))}
          <motion.span
            className="hand"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0, rotate: -30 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: chars.length * 0.035 + 0.15, type: "spring", stiffness: 300, damping: 12 }}
          >
            👋
          </motion.span>
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 48 }} className="about-grid">
          <Reveal>
            <NotesBlock {...notes} />
          </Reveal>

          {/* RPG character sheet */}
          <Reveal delay={0.2}>
            <div className="pcard mono">
              <div className="p-head">
                <span className="p-lv">
                  <span className="p-lv-lab">LV</span>
                  <b>{player.level}</b>
                </span>
                <span className="p-id">
                  <span className="p-name">{player.name}</span>
                  <span className="p-class dim">CLASS: {player.class}</span>
                </span>
              </div>

              <div className="p-stats">
                {player.stats.map(([k, pct], i) => (
                  <div key={k} className="p-stat">
                    <span className="ps-k dim">{k}</span>
                    <span className="ps-bar">
                      <motion.i
                        className="ps-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ delay: 0.25 + i * 0.12, duration: 0.7, ease: "easeOut" }}
                      />
                      <span className="ps-seg" aria-hidden="true" />
                    </span>
                    <span className="ps-v">{pct}</span>
                  </div>
                ))}
              </div>

              <p className="p-status">
                <i className="p-dot" /> STATUS: {player.status.toUpperCase()}
              </p>
              <p className="p-save dim">{player.save}</p>
            </div>
          </Reveal>
        </div>

        {/* XP bar — career milestones */}
        <Reveal delay={0.1}>
          <div className="xp">
            <div className="xp-head mono">
              <span className="amber">◢ XP — CAREER PROGRESS</span>
              <span className="dim">NEXT UNLOCK: {player.xp.next}</span>
            </div>
            <div className="xp-track">
              <motion.span
                className="xp-fill"
                initial={{ width: 0 }}
                whileInView={{ width: `${player.xp.pct}%` }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.4, ease: [0.22, 0.8, 0.3, 1] }}
              />
              {player.xp.milestones.map((m) => (
                <span
                  key={m.pct}
                  className={`xp-node ${m.current ? "cur" : ""} ${m.locked ? "locked" : ""}`}
                  style={{ left: `${m.pct}%` }}
                >
                  <span className="xp-tip mono">
                    <b>{m.year}</b> {m.label}
                  </span>
                </span>
              ))}
            </div>
            <div className="xp-years mono dim" aria-hidden="true">
              {player.xp.milestones.map((m) => (
                <span key={m.pct} style={{ left: `${m.pct}%` }} className={m.locked ? "locked" : ""}>{m.year}</span>
              ))}
            </div>
            <p className="xp-cap mono dim">◢ hover the nodes — {player.xp.pct}% of the way to the next save point</p>
          </div>
        </Reveal>

        <style jsx>{`
          .h2-anim { cursor: default; }
          .h2-anim:hover :global(.ch) { animation: chWave 0.55s ease both; }
          @keyframes chWave {
            0%, 100% { transform: translateY(0); color: inherit; }
            40% { transform: translateY(-9px); color: var(--accent); }
          }
          .h2-anim :global(.hand) { display: inline-block; margin-left: 14px; transform-origin: 70% 80%; }
          .h2-anim:hover :global(.hand) { animation: handWave 0.7s ease 2; }
          @keyframes handWave {
            0%, 100% { transform: rotate(0); }
            30% { transform: rotate(22deg); }
            65% { transform: rotate(-12deg); }
          }

          /* ——— player card ——— */
          .pcard {
            position: relative;
            background: var(--panel);
            border: 1px solid var(--line);
            border-radius: 10px;
            padding: 22px 24px;
            box-shadow: inset 0 0 0 1px transparent, 4px 4px 0 color-mix(in srgb, var(--accent-2) 22%, transparent);
          }
          .p-head { display: flex; align-items: center; gap: 16px; border-bottom: 1px dashed var(--line); padding-bottom: 16px; }
          .p-lv {
            display: flex; flex-direction: column; align-items: center; justify-content: center;
            width: 58px; height: 58px; flex-shrink: 0;
            border: 2px solid var(--accent);
            border-radius: 8px;
            color: var(--accent);
            background: color-mix(in srgb, var(--accent) 8%, transparent);
            box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 25%, transparent);
          }
          .p-lv-lab { font-size: 9px; letter-spacing: 0.3em; }
          .p-lv b { font-size: 24px; line-height: 1; }
          .p-id { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
          .p-name { font-size: 16px; font-weight: 700; letter-spacing: 0.06em; }
          .p-class { font-size: 10.5px; letter-spacing: 0.14em; }

          .p-stats { display: flex; flex-direction: column; gap: 11px; padding: 18px 0 4px; }
          .p-stat { display: grid; grid-template-columns: 118px 1fr 30px; align-items: center; gap: 12px; }
          .ps-k { font-size: 10px; letter-spacing: 0.12em; }
          .ps-bar { position: relative; height: 12px; background: var(--bg); border: 1px solid var(--line); border-radius: 3px; overflow: hidden; }
          :global(#about .ps-fill) {
            position: absolute; inset: 0 auto 0 0;
            display: block;
            background: linear-gradient(90deg, var(--accent-2), color-mix(in srgb, var(--accent-2) 55%, var(--accent)));
            box-shadow: 0 0 8px color-mix(in srgb, var(--accent-2) 60%, transparent);
          }
          .ps-seg {
            position: absolute; inset: 0;
            background-image: repeating-linear-gradient(90deg, transparent 0 9px, var(--bg) 9px 10px);
            pointer-events: none;
          }
          .ps-v { font-size: 11px; text-align: right; color: var(--accent-2); }

          .p-status { display: flex; align-items: center; gap: 8px; font-size: 11px; letter-spacing: 0.1em; color: var(--accent); margin-top: 12px; }
          .p-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px var(--accent); animation: pDot 1.6s ease-in-out infinite; }
          @keyframes pDot { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
          .p-save { font-size: 10.5px; letter-spacing: 0.06em; margin-top: 10px; }

          /* ——— XP bar ——— */
          .xp { margin-top: 64px; }
          .xp-head { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; font-size: 12px; letter-spacing: 0.12em; margin-bottom: 18px; }
          .xp-track {
            position: relative;
            height: 16px;
            background: var(--bg);
            border: 1px solid var(--line);
            border-radius: 999px;
          }
          :global(#about .xp-fill) {
            position: absolute; inset: 2px auto 2px 2px;
            display: block;
            border-radius: 999px;
            background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 55%, var(--accent-2)), var(--accent));
            box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 45%, transparent);
          }
          .xp-node {
            position: absolute; top: 50%;
            width: 16px; height: 16px;
            transform: translate(-50%, -50%);
            cursor: pointer;
            z-index: 1;
          }
          .xp-node::before {
            content: "";
            position: absolute; inset: 1px;
            transform: rotate(45deg);
            background: var(--panel);
            border: 2px solid var(--accent);
          }
          .xp-node.cur::before { background: var(--accent); animation: nodePulse 1.8s ease-in-out infinite; }
          .xp-node.locked::before { border-color: var(--line); background: var(--bg); }
          @keyframes nodePulse { 0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--accent) 60%, transparent); } 50% { box-shadow: 0 0 0 7px transparent; } }

          .xp-tip {
            position: absolute; bottom: 24px; left: 50%;
            transform: translateX(-50%) scale(0.9);
            transform-origin: bottom center;
            opacity: 0;
            pointer-events: none;
            white-space: nowrap;
            font-size: 11px;
            background: var(--bg);
            border: 1px solid var(--accent);
            color: var(--ink);
            padding: 6px 10px;
            border-radius: 6px;
            transition: opacity 0.2s, transform 0.2s;
            z-index: 3;
          }
          .xp-tip b { color: var(--accent); margin-right: 6px; }
          .xp-node:hover .xp-tip { opacity: 1; transform: translateX(-50%) scale(1); }
          .xp-node.locked .xp-tip { border-color: var(--line); color: var(--ink-dim); }

          .xp-years { position: relative; height: 18px; margin-top: 10px; font-size: 10px; letter-spacing: 0.1em; }
          .xp-years span { position: absolute; transform: translateX(-50%); }
          .xp-years span.locked { opacity: 0.4; }
          .xp-cap { font-size: 11px; margin-top: 14px; }

          @media (max-width: 800px) {
            .about-grid { grid-template-columns: 1fr !important; }
            .p-stat { grid-template-columns: 96px 1fr 26px; }
            .xp-years span:nth-child(even) { display: none; }
          }
        `}</style>
      </div>
    </section>
  );
}
