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

        {/* the headline bio — front and center */}
        <p className="lede">
          {(() => {
            let hotCount = 0;
            return about.intro.map(([kind, text], i) => {
              const cls = kind === "hot" ? `lede-hot ${hotCount++ % 2 ? "alt" : ""}` : undefined;
              return (
                <motion.span
                  key={i}
                  className={cls}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.15 + i * 0.09, duration: 0.5 }}
                >
                  {text}
                </motion.span>
              );
            });
          })()}
        </p>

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

        {/* XP bar — career milestones as a quest progress track */}
        <Reveal delay={0.1}>
          <div className="xp">
            <div className="xp-head mono">
              <span className="amber">◢ XP — CAREER PROGRESS</span>
              <span className="xp-count">
                <b>{player.xp.xpNow}</b> / {player.xp.xpMax} XP
              </span>
              <span className="dim">NEXT UNLOCK: {player.xp.next}</span>
            </div>

            <div className="xp-row">
              <span className="lv-chip mono">
                <span className="lc-lab">LV</span>
                <b>{player.level}</b>
              </span>

              <div className="xp-track">
                <motion.span
                  className="xp-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${player.xp.pct}%` }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1.6, ease: [0.22, 0.8, 0.3, 1] }}
                >
                  <i className="xp-stripes" aria-hidden="true" />
                  <i className="xp-shine" aria-hidden="true" />
                  <i className="xp-tip-glow" aria-hidden="true" />
                </motion.span>

                {player.xp.milestones.map((m, i) => {
                  const edge = m.pct < 9 ? "el" : m.pct > 91 ? "er" : "";
                  return (
                    <span
                      key={m.pct}
                      className={`xp-node ${i % 2 === 0 ? "up" : "down"} ${edge} ${m.current ? "cur" : ""} ${m.locked ? "locked" : ""}`}
                      style={{ left: `${m.pct}%` }}
                    >
                      <span className="xp-lab mono">
                        <b>{m.year}</b>
                        <em>{m.locked ? "???" : m.label}</em>
                        {m.current && <u className="here">YOU ARE HERE</u>}
                      </span>
                    </span>
                  );
                })}
              </div>

              <span className="lv-chip next mono">
                <span className="lc-lab">LV</span>
                <b>{player.level + 1}</b>
              </span>
            </div>
          </div>
        </Reveal>

        {/* the big goodbye as you scroll away */}
        <div className="outro" aria-label={about.outro.join(" ")}>
          {about.outro.map((line, li) => (
            <span key={li} className={`outro-line ${li === 1 ? "hot" : ""}`}>
              {line.split(" ").map((w, wi) => (
                <motion.span
                  key={wi}
                  className="ow"
                  initial={{ opacity: 0, y: 30, rotate: 4 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true, margin: "0px 0px -18% 0px" }}
                  transition={{ delay: (li * 4 + wi) * 0.08, type: "spring", stiffness: 300, damping: 22 }}
                >
                  {w}&nbsp;
                </motion.span>
              ))}
              {li === 1 && (
                <motion.span
                  className="rabbit"
                  aria-hidden="true"
                  initial={{ opacity: 0, y: 20, scale: 0 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -18% 0px" }}
                  transition={{ delay: 0.9, type: "spring", stiffness: 260, damping: 11 }}
                >
                  🐇
                </motion.span>
              )}
            </span>
          ))}
        </div>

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

          /* headline bio */
          .lede {
            font-size: clamp(20px, 2.5vw, 30px);
            line-height: 1.5;
            font-weight: 500;
            max-width: 1020px;
            margin: -8px 0 56px;
          }
          .lede :global(span) { display: inline; }
          .lede :global(.lede-hot) {
            color: var(--accent);
            background: color-mix(in srgb, var(--accent) 9%, transparent);
            box-shadow: 0 2px 0 color-mix(in srgb, var(--accent) 55%, transparent);
            padding: 0 4px;
          }
          .lede :global(.lede-hot.alt) {
            color: var(--accent-2);
            background: color-mix(in srgb, var(--accent-2) 9%, transparent);
            box-shadow: 0 2px 0 color-mix(in srgb, var(--accent-2) 55%, transparent);
          }

          /* ——— player card ——— */
          .pcard {
            position: relative;
            background: var(--panel);
            border: 1px solid var(--line);
            border-radius: 10px;
            padding: 22px 24px;
            box-shadow: 4px 4px 0 color-mix(in srgb, var(--accent-2) 22%, transparent);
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
          .p-stat { display: grid; grid-template-columns: 108px 1fr 30px; align-items: center; gap: 12px; }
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

          .p-bio {
            font-family: var(--font-d);
            font-size: 13.5px;
            line-height: 1.65;
            color: var(--ink-dim);
            border-top: 1px dashed var(--line);
            padding-top: 14px;
            margin-top: 12px;
          }
          .p-status { display: flex; align-items: center; gap: 8px; font-size: 11px; letter-spacing: 0.1em; color: var(--accent); margin-top: 14px; }
          .p-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px var(--accent); animation: pDot 1.6s ease-in-out infinite; }
          @keyframes pDot { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
          .p-save { font-size: 10.5px; letter-spacing: 0.06em; margin-top: 10px; }

          /* ——— XP quest bar ——— */
          .xp { margin-top: 70px; }
          .xp-head { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; font-size: 12px; letter-spacing: 0.12em; }
          .xp-count { color: var(--ink-dim); }
          .xp-count b { color: var(--accent); font-size: 13px; }

          .xp-row { display: flex; align-items: center; gap: 14px; margin-top: 58px; margin-bottom: 46px; }
          .lv-chip {
            display: flex; flex-direction: column; align-items: center; justify-content: center;
            width: 52px; height: 52px; flex-shrink: 0;
            border: 2px solid var(--accent);
            border-radius: 10px;
            color: var(--accent);
            background: color-mix(in srgb, var(--accent) 8%, transparent);
            box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 25%, transparent);
          }
          .lv-chip .lc-lab { font-size: 8px; letter-spacing: 0.3em; }
          .lv-chip b { font-size: 20px; line-height: 1.1; }
          .lv-chip.next { border-style: dashed; border-color: var(--line); color: var(--ink-dim); background: transparent; box-shadow: none; }

          .xp-track {
            position: relative;
            flex: 1;
            height: 22px;
            background: var(--bg);
            border: 1px solid var(--line);
            border-radius: 6px;
            box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.5);
          }
          :global(#about .xp-fill) {
            position: absolute; inset: 3px auto 3px 3px;
            display: block;
            border-radius: 4px;
            overflow: hidden;
            background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 55%, var(--accent-2)), var(--accent));
            box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 50%, transparent);
          }
          .xp-stripes {
            position: absolute; inset: 0;
            background: repeating-linear-gradient(-55deg, transparent 0 9px, rgba(0, 0, 0, 0.22) 9px 18px);
            background-size: 26px 100%;
            animation: xpStripes 1.1s linear infinite;
          }
          @keyframes xpStripes { from { background-position: 0 0; } to { background-position: 26px 0; } }
          .xp-shine {
            position: absolute; top: 0; bottom: 0; width: 46px;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
            animation: xpShine 2.8s ease-in-out infinite;
          }
          @keyframes xpShine { 0% { left: -60px; } 55%, 100% { left: 105%; } }
          .xp-tip-glow {
            position: absolute; right: -2px; top: 50%; transform: translateY(-50%);
            width: 10px; height: 10px; border-radius: 50%;
            background: #fff;
            filter: blur(1px);
            box-shadow: 0 0 12px var(--accent), 0 0 22px var(--accent);
            animation: pDot 1.2s ease-in-out infinite;
          }

          .xp-node { position: absolute; top: 50%; width: 18px; height: 18px; transform: translate(-50%, -50%); z-index: 1; }
          .xp-node::before {
            content: "";
            position: absolute; inset: 2px;
            transform: rotate(45deg);
            background: var(--panel);
            border: 2px solid var(--accent);
            transition: transform 0.2s;
          }
          .xp-node:hover::before { transform: rotate(45deg) scale(1.25); }
          .xp-node.cur::before { background: var(--accent); animation: nodePulse 1.8s ease-in-out infinite; }
          .xp-node.locked::before { border-color: var(--line); background: var(--bg); }
          @keyframes nodePulse { 0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--accent) 60%, transparent); } 50% { box-shadow: 0 0 0 8px transparent; } }

          /* connector stick + always-visible label */
          .xp-node::after { content: ""; position: absolute; left: 50%; width: 1px; background: var(--line); }
          .xp-node.up::after { bottom: 16px; height: 16px; }
          .xp-node.down::after { top: 16px; height: 16px; }
          .xp-lab {
            position: absolute; left: 50%; transform: translateX(-50%);
            width: max-content; max-width: 150px;
            text-align: center; line-height: 1.4;
            font-size: 10px; letter-spacing: 0.05em;
            transition: color 0.2s;
          }
          .xp-node.up .xp-lab { bottom: 34px; }
          .xp-node.down .xp-lab { top: 34px; }
          .xp-node.el .xp-lab { left: -6px; transform: none; text-align: left; }
          .xp-node.er .xp-lab { left: auto; right: -6px; transform: none; text-align: right; }
          .xp-lab b { display: block; color: var(--accent-2); font-size: 10.5px; }
          .xp-lab em { font-style: normal; color: var(--ink-dim); }
          .xp-node:hover .xp-lab em { color: var(--ink); }
          .xp-node.cur .xp-lab b { color: var(--accent); }
          .xp-node.cur .xp-lab em { color: var(--ink); }
          .here {
            display: block;
            text-decoration: none;
            color: var(--accent);
            font-size: 8.5px;
            letter-spacing: 0.24em;
            margin-top: 3px;
            animation: pDot 1.6s ease-in-out infinite;
          }
          .xp-node.locked .xp-lab { opacity: 0.55; }

          /* the scroll-away outro */
          .outro {
            margin-top: 110px;
            text-align: center;
            line-height: 1.2;
          }
          .outro-line {
            display: block;
            font-size: clamp(30px, 4.6vw, 62px);
            font-weight: 700;
            letter-spacing: -0.02em;
          }
          .outro-line :global(.ow) { display: inline-block; white-space: pre; }
          .outro-line.hot { color: var(--accent); }
          .outro-line.hot :global(.ow) {
            text-shadow: 0 0 30px color-mix(in srgb, var(--accent) 35%, transparent);
          }
          .outro :global(.rabbit) {
            display: inline-block;
            font-size: 0.8em;
            margin-left: 10px;
            animation: rabbitHop 2.2s ease-in-out infinite;
          }
          @keyframes rabbitHop {
            0%, 100% { transform: translateY(0); }
            12% { transform: translateY(-12px) rotate(-6deg); }
            24% { transform: translateY(0); }
          }

          @media (max-width: 800px) {
            .about-grid { grid-template-columns: 1fr !important; }
            .p-stat { grid-template-columns: 96px 1fr 26px; }
            .lv-chip { display: none; }
            .outro { margin-top: 70px; }
            .xp-lab em { display: none; }
            .xp-node.up .xp-lab { bottom: 24px; }
            .xp-node.down .xp-lab { top: 24px; }
            .xp-row { margin-top: 40px; margin-bottom: 34px; }
          }

          @media (max-width: 480px) {
            .pcard { padding: 18px 16px; }
            .p-stat { grid-template-columns: 78px 1fr 24px; gap: 8px; }
            .lede { margin-bottom: 40px; }
            .xp-lab { font-size: 9px; max-width: 64px; }
            .xp-lab b { font-size: 9.5px; }
            .here { font-size: 7.5px; letter-spacing: 0.16em; }
            .xp { margin-top: 52px; }
          }
        `}</style>
      </div>
    </section>
  );
}
