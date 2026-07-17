"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import { hobbies } from "@/content/site";

// Retro camera back: the clicked photo shows on the "LCD" with its
// film notes reading out beside it like a data-back display.
function CameraBack({ index, onClose, onStep }) {
  const p = hobbies.photos[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onStep]);

  return (
    <motion.div
      className="cb-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`photo details: ${p.title}`}
    >
      <motion.div
        className="cam"
        initial={{ scale: 0.88, y: 24, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 16, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* top plate */}
        <div className="cam-top">
          <span className="mono cam-model">SK-1000 <span className="cam-dim">FILM NOTES BACK</span></span>
          <span className="cam-dial" aria-hidden="true" />
          <span className="cam-dial small" aria-hidden="true" />
          <button type="button" className="cam-shutter" onClick={onClose} title="close (esc)" aria-label="close" />
        </div>

        {/* body */}
        <div className="cam-body">
          <div className="cam-lcd">
            <img src={p.src} alt={p.title} />
            <span className="mono cam-frameno">{String(index + 1).padStart(2, "0")}/{String(hobbies.photos.length).padStart(2, "0")}</span>
          </div>

          <div className="cam-data mono">
            <p className="cam-title">▸ {p.title}</p>
            <div className="cam-specs">
              <span className="k">DATE</span><span className="v">{p.date}</span>
              <span className="k">CAMERA</span><span className="v">{p.camera}</span>
              <span className="k">LENS</span><span className="v">{p.lens}</span>
              <span className="k">FILM</span><span className="v">{p.film}</span>
              <span className="k">EXPOSURE</span><span className="v">{p.settings}</span>
              <span className="k">LOCATION</span><span className="v">{p.location}</span>
            </div>
            <p className="cam-note">// {p.note}</p>

            <div className="cam-nav">
              <button type="button" onClick={() => onStep(-1)} className="mono">◀ prev</button>
              <button type="button" onClick={() => onStep(1)} className="mono">next ▶</button>
            </div>
          </div>
        </div>

        {/* film door hinge line */}
        <div className="cam-hinge" aria-hidden="true" />
      </motion.div>

      <style jsx>{`
        /* motion.* elements don't get styled-jsx scope classes — use :global */
        :global(#hobbies .cb-backdrop) {
          position: fixed; inset: 0; z-index: 100;
          background: color-mix(in srgb, var(--bg) 78%, transparent);
          backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center;
          padding: 20px;
        }
        :global(#hobbies .cam) {
          width: min(880px, 100%);
          max-height: 92vh; max-height: 92dvh;
          overflow-y: auto;
          background: #17171b;
          border: 1px solid #2e2e36;
          border-radius: 16px;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6);
          overflow: hidden;
          /* leatherette */
          background-image: radial-gradient(#ffffff0a 1px, transparent 1.4px);
          background-size: 7px 7px;
        }
        .cam-top {
          display: flex; align-items: center; gap: 16px;
          padding: 12px 18px;
          background: linear-gradient(180deg, #34343c, #232329);
          border-bottom: 1px solid #101013;
        }
        .cam-model { font-size: 13px; letter-spacing: 0.18em; color: #d8d8dc; }
        .cam-dim { color: #77777f; font-size: 10px; letter-spacing: 0.22em; }
        .cam-dial {
          width: 26px; height: 26px; border-radius: 50%;
          margin-left: auto;
          background: repeating-conic-gradient(#3c3c44 0deg 12deg, #26262c 12deg 24deg);
          border: 1px solid #101013;
          box-shadow: inset 0 2px 3px rgba(255,255,255,0.08);
        }
        .cam-dial.small { width: 18px; height: 18px; margin-left: 0; }
        .cam-shutter {
          width: 22px; height: 22px; border-radius: 50%;
          background: radial-gradient(circle at 35% 30%, #ff8a7a, #c62f22 70%);
          border: 2px solid #101013;
          box-shadow: 0 0 0 3px #34343c, 0 2px 4px rgba(0,0,0,0.5);
          cursor: pointer;
          transition: transform 0.12s;
        }
        .cam-shutter:hover { transform: scale(1.12); }
        .cam-shutter:active { transform: scale(0.92) translateY(1px); }

        .cam-body { display: grid; grid-template-columns: 1.25fr 1fr; gap: 0; }
        .cam-lcd {
          position: relative;
          margin: 22px 0 22px 22px;
          border: 3px solid #0c0c0f;
          border-radius: 6px;
          box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.8), 0 0 0 1px #3a3a42;
          overflow: hidden;
          background: #000;
        }
        .cam-lcd img { display: block; width: 100%; height: 100%; object-fit: cover; min-height: 280px; }
        .cam-frameno {
          position: absolute; top: 10px; right: 10px;
          font-size: 11px; letter-spacing: 0.14em;
          color: #ffb454;
          background: rgba(0, 0, 0, 0.55);
          padding: 3px 8px; border-radius: 4px;
        }

        .cam-data { padding: 26px 24px; display: flex; flex-direction: column; gap: 14px; color: #9fe8a0; }
        .cam-title { font-size: 14px; letter-spacing: 0.06em; color: #cff5cf; }
        .cam-specs { display: grid; grid-template-columns: 88px 1fr; gap: 7px 12px; font-size: 12px; }
        .cam-specs .k { color: #5b8f5c; letter-spacing: 0.14em; font-size: 10px; padding-top: 1px; }
        .cam-specs .v { color: #9fe8a0; }
        .cam-note { font-size: 12px; line-height: 1.6; color: #74b375; }
        .cam-nav { display: flex; gap: 10px; margin-top: auto; padding-top: 10px; }
        .cam-nav button {
          background: #232329; color: #d8d8dc; border: 1px solid #3a3a42;
          border-radius: 6px; padding: 8px 16px; font-size: 12px;
          transition: border-color 0.2s, color 0.2s;
        }
        .cam-nav button:hover { border-color: var(--accent); color: var(--accent); }

        .cam-hinge { height: 8px; background: linear-gradient(180deg, #101013, #2a2a31); border-top: 1px solid #000; }

        @media (max-width: 720px) {
          .cam-body { grid-template-columns: 1fr; }
          .cam-lcd { margin: 18px 18px 0; }
          .cam-lcd img { min-height: 200px; }
        }
      `}</style>
    </motion.div>
  );
}

export default function Hobbies() {
  const runwayRef = useRef(null);
  const filmClipRef = useRef(null);
  const filmRef = useRef(null);
  const [sel, setSel] = useState(null);
  const [filmShift, setFilmShift] = useState(700); // px the film strip travels left
  const { scrollYProgress } = useScroll({ target: runwayRef, offset: ["start start", "end end"] });

  useEffect(() => {
    const measure = () => {
      const clip = filmClipRef.current;
      const strip = filmRef.current;
      if (!clip || !strip) return;
      setFilmShift(Math.max(0, strip.scrollWidth - clip.clientWidth + 40));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // film strip: slight zoom-out first, then the roll advances leftward
  const filmScale = useTransform(scrollYProgress, [0, 0.2], [1.35, 1]);
  const filmX = useTransform(scrollYProgress, [0.2, 1], [0, -filmShift]);
  // music staff: slides in from the right, then drifts the other way
  const musicX = useTransform(scrollYProgress, [0.15, 0.55, 1], ["92%", "0%", "-5%"]);
  const musicOpacity = useTransform(scrollYProgress, [0.12, 0.3], [0, 1]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  const step = (d) => setSel((s) => (s + d + hobbies.photos.length) % hobbies.photos.length);

  const miles = hobbies.running.miles;
  const pctHome = (miles / 5430) * 100; // BOS → BEY great-circle, in run-miles
  const laps = Math.round((miles * 1609.34) / 400); // 400m track laps
  const conversions = [
    { v: `${((miles / 24901) * 100).toFixed(1)}%`, k: "around the globe" },
    { v: `${((miles / 238855) * 100).toFixed(2)}%`, k: "of the way to the moon" },
    { v: `${(miles / 26.2).toFixed(0)}`, k: "marathons, technically" },
    { v: `≈${Math.round((miles * 2000) / 1000)}k`, k: "steps, give or take" },
  ];

  return (
    <section id="hobbies">
      <div className="wrap">
        <Reveal>
          <p className="sec-label">§ 06 / off the clock</p>
          <h2 className="sec-title" style={{ marginBottom: 20 }}>{hobbies.heading}</h2>
          <p className="sec-note" style={{ marginBottom: 8 }}>◢ {hobbies.sub}</p>
        </Reveal>
      </div>

      {/* sticky scene: camera bag stays pinned while both strips travel */}
      <div ref={runwayRef} className="runway">
        <div className="viewport">
          {/* the camera bag — big, always visible */}
          <div className="bag mono">
            <span className="bag-title">📸 THE CAMERA BAG</span>
            <span className="bag-gear">
              {hobbies.gear.map((g) => (
                <span key={g} className="bag-chip">{g}</span>
              ))}
            </span>
            <span className="bag-loaded"><i className="bag-dot" /> LOADED: {hobbies.loaded.toUpperCase()}</span>
          </div>

          {/* top strip: photography, advancing leftward */}
          <div className="clip" ref={filmClipRef}>
            <motion.div
              ref={filmRef}
              className="strip"
              style={{ scale: filmScale, x: filmX, transformOrigin: "0% 50%" }}
            >
              <span className="roll mono" aria-hidden="true">{hobbies.roll} · {hobbies.loaded.toUpperCase()} · 36 EXP</span>
              <div className="perf" aria-hidden="true">
                {Array.from({ length: 60 }, (_, i) => <i key={i} />)}
              </div>
              <div className="frames">
                {hobbies.photos.map((p, i) => (
                  <div key={p.src} className="cell">
                    <span className="edge mono" aria-hidden="true">
                      <span>{hobbies.loaded.toUpperCase()}</span>
                      <b>▸ {String(i + 1).padStart(2, "0")}A</b>
                    </span>
                    <button type="button" className="shot" onClick={() => setSel(i)} title={p.title}>
                      <img src={p.src} alt={p.title} loading="lazy" />
                    </button>
                    <span className="cap mono">
                      <span className="cap-title">{p.title}</span>
                      <span className="cap-meta">{p.camera} · {p.date}</span>
                    </span>
                  </div>
                ))}
              </div>
              <div className="perf" aria-hidden="true">
                {Array.from({ length: 60 }, (_, i) => <i key={i} />)}
              </div>
            </motion.div>
          </div>

          {/* bottom strip: instruments as notes on a staff, entering from the right */}
          <motion.div className="staff" style={{ x: musicX, opacity: musicOpacity }}>
            <div className="staff-lines" aria-hidden="true">
              <i /><i /><i /><i /><i />
            </div>
            <span className="clef" aria-hidden="true">𝄞</span>
            {hobbies.instruments.map((inst, i) => (
              <div key={inst.src} className={`note-ph ${i % 2 ? "low" : "high"}`}>
                <span className="note-img">
                  <img src={inst.src} alt={inst.title} loading="lazy" />
                  <i className="stem" aria-hidden="true" />
                </span>
                <span className="note-cap mono">
                  <b>{inst.title}</b>
                  <em>{inst.note}</em>
                </span>
              </div>
            ))}
          </motion.div>

          <motion.p className="hint mono" style={{ opacity: hintOpacity }}>{hobbies.hint}</motion.p>
        </div>
      </div>

      {/* field notes: the bird you scroll away to, then the runner scares it off */}
      <div className="wrap">
        <Reveal>
          <div className="field">
            <div className="field-head mono">
              <span className="amber">◢ FIELD NOTES</span>
              <span className="dim">birding log × running odometer</span>
            </div>

            <div className="field-grid">
              <div className="bird-card">
                <div className="polaroid">
                  <img src={hobbies.bird.photo} alt={hobbies.bird.name} loading="lazy" />
                  <span className="mono pol-cap">{hobbies.bird.where} · {hobbies.bird.when}</span>
                  <i className="tape" aria-hidden="true" />
                </div>
                <div className="bc-info">
                  <p className="mono bc-label dim">⚑ {hobbies.bird.label.toUpperCase()}</p>
                  <p className="bc-name">{hobbies.bird.name}</p>
                  <p className="mono bc-latin dim">{hobbies.bird.latin}</p>
                </div>
              </div>

              <div className="trackside">
                <p className="mono odo-label dim">⛭ TRIP COMPUTER — {hobbies.running.note.toUpperCase()}</p>

                <div className="cluster">
                  {/* dial: progress home, Boston → Beirut */}
                  <div className="pod mono">
                    <div className="gauge-face">
                      <svg viewBox="0 0 200 108" aria-hidden="true">
                        <path d="M 18 100 A 82 82 0 0 1 182 100" fill="none" stroke="#202632" strokeWidth="9" strokeLinecap="round" />
                        <path
                          d="M 18 100 A 82 82 0 0 1 182 100"
                          fill="none"
                          stroke="var(--accent)"
                          strokeWidth="9"
                          strokeLinecap="round"
                          strokeDasharray={`${(pctHome / 100) * 257.6} 257.6`}
                        />
                        {Array.from({ length: 9 }, (_, i) => {
                          const a = Math.PI * (1 - i / 8);
                          return (
                            <line
                              key={i}
                              x1={100 + 66 * Math.cos(a)}
                              y1={100 - 66 * Math.sin(a)}
                              x2={100 + 74 * Math.cos(a)}
                              y2={100 - 74 * Math.sin(a)}
                              stroke="var(--ink-dim)"
                              strokeWidth={i % 2 ? 1 : 1.8}
                              opacity="0.55"
                            />
                          );
                        })}
                      </svg>
                      <motion.i
                        className="needle"
                        initial={{ rotate: -90 }}
                        whileInView={{ rotate: -90 + (pctHome / 100) * 180 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ delay: 0.4, type: "spring", stiffness: 40, damping: 10 }}
                        aria-hidden="true"
                      />
                      <i className="hub" aria-hidden="true" />
                    </div>
                    <span className="pod-read"><b>{pctHome.toFixed(1)}%</b> OF THE WAY HOME</span>
                    <span className="pod-sub dim">BOS → BEY · GREAT CIRCLE</span>
                  </div>

                  {/* the drum odometer — tenths never stop rolling */}
                  <div className="pod mono">
                    <div className="odo" aria-label={`${miles} miles`}>
                      {String(miles).split("").map((d, i) => (
                        <span key={i} className="odo-digit mono">
                          {/* each column rolls from 0 up to its digit */}
                          <motion.span
                            className="odo-col"
                            initial={{ y: 0 }}
                            whileInView={{ y: -(Number(d) * 44) }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ delay: 0.35 + i * 0.22, type: "spring", stiffness: 52, damping: 13 }}
                          >
                            {"0123456789".split("").map((n) => (
                              <b key={n}>{n}</b>
                            ))}
                          </motion.span>
                        </span>
                      ))}
                      <span className="odo-digit tenth mono" aria-hidden="true">
                        <span className="odo-roll">
                          {"01234567890123456789".split("").map((n, i) => (
                            <b key={i}>{n}</b>
                          ))}
                        </span>
                      </span>
                      <span className="odo-unit mono">MI</span>
                    </div>
                    <span className="pod-read"><b>{miles}</b> MILES ON THE CLOCK</span>
                    <span className="pod-sub dim"><i className="live-dot" /> STILL LOGGING · 2026</span>
                  </div>

                  {/* the 400m track, running laps on its own */}
                  <div className="pod mono">
                    <svg className="track" viewBox="0 0 220 126" aria-hidden="true">
                      <path className="bed" d="M 62 23 H 158 A 40 40 0 0 1 158 103 H 62 A 40 40 0 0 1 62 23 Z" />
                      <path className="lane" d="M 62 23 H 158 A 40 40 0 0 1 158 103 H 62 A 40 40 0 0 1 62 23 Z" />
                      <text x="110" y="68" className="track-mid">400M</text>
                      <circle r="4.5" className="runner">
                        <animateMotion
                          dur="7s"
                          repeatCount="indefinite"
                          path="M 62 23 H 158 A 40 40 0 0 1 158 103 H 62 A 40 40 0 0 1 62 23 Z"
                        />
                      </circle>
                    </svg>
                    <span className="pod-read"><b>≈ {laps.toLocaleString()}</b> LAPS OF THE TRACK</span>
                    <span className="pod-sub dim">LANE 1 · NO REST DAYS SHOWN</span>
                  </div>
                </div>

                {/* dashboard readouts */}
                <div className="readouts">
                  {conversions.map((c) => (
                    <div key={c.k} className="readout mono">
                      <b>{c.v}</b>
                      <span className="dim">{c.k}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {sel !== null && <CameraBack index={sel} onClose={() => setSel(null)} onStep={step} />}
      </AnimatePresence>

      <style jsx>{`
        .runway { height: 300vh; position: relative; }
        .viewport {
          position: sticky; top: 0; height: 100vh; height: 100svh;
          overflow: hidden;
          display: flex; flex-direction: column;
          justify-content: center;
          gap: 24px;
          padding-top: 62px;
        }

        /* ——— the camera bag ——— */
        .bag {
          display: flex; align-items: center; gap: 22px; flex-wrap: wrap;
          width: min(1360px, 94vw);
          margin: 0 auto;
          padding: 16px 26px;
          border: 1.5px solid var(--accent);
          border-radius: 14px;
          background: color-mix(in srgb, var(--accent) 6%, var(--bg-soft));
          box-shadow: 0 0 30px color-mix(in srgb, var(--accent) 18%, transparent), inset 0 0 22px color-mix(in srgb, var(--accent) 6%, transparent);
        }
        .bag-title { font-size: clamp(15px, 1.6vw, 20px); font-weight: 700; letter-spacing: 0.16em; color: var(--accent); }
        .bag-gear { display: flex; gap: 12px; flex-wrap: wrap; flex: 1; }
        .bag-chip {
          font-size: clamp(12px, 1.2vw, 15px);
          padding: 8px 18px;
          border: 1px solid color-mix(in srgb, var(--accent) 55%, var(--line));
          border-radius: 999px;
          color: var(--ink);
          background: var(--panel);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .bag-chip:hover { transform: translateY(-2px); box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 30%, transparent); }
        .bag-loaded { display: inline-flex; align-items: center; gap: 9px; font-size: clamp(12px, 1.2vw, 15px); letter-spacing: 0.08em; color: var(--accent); font-weight: 700; }
        .bag-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 10px var(--accent); animation: bagPulse 1.6s ease-in-out infinite; }
        @keyframes bagPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }

        /* ——— film strip (top) ——— */
        .clip { width: min(1360px, 94vw); margin: 0 auto; overflow: visible; }
        :global(#hobbies .strip) {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 7px;
          width: max-content;
          background: linear-gradient(180deg, #1a150f, #15110c);
          border-radius: 10px;
          padding: 9px 24px 11px;
          box-shadow: 0 26px 70px rgba(0, 0, 0, 0.6), inset 0 0 46px rgba(0, 0, 0, 0.45);
          will-change: transform;
        }
        .roll {
          position: absolute;
          bottom: -24px; left: 6px;
          font-size: 10.5px;
          letter-spacing: 0.2em;
          color: #b98a3f;
        }
        .perf { display: flex; justify-content: space-between; padding: 0 3px; gap: 14px; }
        .perf i {
          width: 13px; height: 9px;
          border-radius: 2.5px;
          background: #05060a;
          box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.9), 0 0 0 0.5px rgba(255, 255, 255, 0.05);
          flex-shrink: 0;
        }
        .frames { display: flex; gap: 14px; }
        .cell { width: clamp(180px, 26vh, 300px); flex-shrink: 0; display: flex; flex-direction: column; gap: 4px; }
        .edge {
          display: flex; justify-content: space-between; gap: 6px;
          font-size: 9px; letter-spacing: 0.16em;
          color: #c47a1f;
          white-space: nowrap; overflow: hidden;
        }
        .edge b { color: #e8b45e; font-weight: 400; }
        .shot {
          position: relative;
          border: none;
          border-radius: 3px;
          overflow: hidden;
          padding: 0;
          background: #000;
          cursor: pointer;
          aspect-ratio: 3 / 2;
          filter: saturate(1.06) contrast(1.03);
        }
        .shot::after {
          content: "";
          position: absolute; inset: 0;
          box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.5);
          pointer-events: none;
          transition: box-shadow 0.25s;
        }
        .shot:hover::after { box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.5), inset 0 0 0 2px var(--accent); }
        .shot img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.4s ease; }
        .shot:hover img { transform: scale(1.06); }
        .cap { display: flex; flex-direction: column; gap: 2px; padding-bottom: 2px; font-size: 10px; letter-spacing: 0.08em; text-align: left; }
        .cap-title { color: #e6d9bd; }
        .cap-meta { color: #8d7a55; font-size: 9px; }

        /* ——— music staff (bottom) ——— */
        :global(#hobbies .staff) {
          position: relative;
          display: flex;
          align-items: flex-start;
          gap: clamp(30px, 4.5vw, 70px);
          width: min(1360px, 94vw);
          margin: 0 auto;
          padding: 16px 30px 6px 0;
          min-height: 190px;
          will-change: transform;
        }
        .staff-lines { position: absolute; left: 0; right: 0; top: 30px; height: 86px; display: flex; flex-direction: column; justify-content: space-between; pointer-events: none; }
        .staff-lines i { height: 1.5px; background: color-mix(in srgb, var(--ink-dim) 40%, transparent); }
        .clef { font-size: 112px; line-height: 86px; color: var(--accent-2); flex-shrink: 0; margin: 12px 0 0 8px; text-shadow: 0 0 24px color-mix(in srgb, var(--accent-2) 40%, transparent); }
        .note-ph { display: flex; flex-direction: column; align-items: center; gap: 8px; flex-shrink: 0; }
        .note-ph.high { margin-top: 0; }
        .note-ph.low { margin-top: 40px; }
        .note-img { position: relative; width: clamp(84px, 11vh, 112px); aspect-ratio: 1; }
        .note-img img {
          width: 100%; height: 100%;
          border-radius: 50%;
          object-fit: cover;
          border: 2.5px solid var(--accent-2);
          box-shadow: 0 0 20px color-mix(in srgb, var(--accent-2) 30%, transparent);
          transition: transform 0.25s;
        }
        .note-ph:hover .note-img img { transform: scale(1.07) rotate(-4deg); }
        .stem { position: absolute; right: -1px; top: -58px; width: 2.5px; height: 62px; background: var(--accent-2); border-radius: 2px; }
        .note-ph.low .stem { top: auto; bottom: -58px; left: -1px; right: auto; }
        .note-cap { display: flex; flex-direction: column; align-items: center; gap: 1px; font-size: 11px; letter-spacing: 0.06em; }
        .note-cap b { color: var(--ink); font-weight: 600; }
        .note-cap em { font-style: normal; color: var(--ink-dim); font-size: 10px; }

        :global(#hobbies .hint) {
          position: absolute; bottom: 26px; left: 50%; transform: translateX(-50%);
          font-size: 13px; letter-spacing: 0.12em;
          color: var(--accent);
          background: color-mix(in srgb, var(--bg) 80%, transparent);
          border: 1px solid var(--line);
          padding: 8px 18px; border-radius: 999px;
          pointer-events: none;
          white-space: nowrap;
        }

        /* ——— field notes: bird + runner ——— */
        .field {
          margin-top: 34px;
          border: 1px solid var(--line);
          border-radius: 12px;
          background: color-mix(in srgb, var(--bg-soft) 75%, transparent);
          overflow: hidden;
        }
        .field-head {
          display: flex; justify-content: space-between; gap: 14px; flex-wrap: wrap;
          padding: 13px 22px;
          border-bottom: 1px solid var(--line);
          font-size: 11.5px; letter-spacing: 0.14em;
        }
        .field-grid { display: grid; grid-template-columns: 0.85fr 1.5fr; gap: 0; }

        .bird-card { padding: 26px 26px 22px; border-right: 1px solid var(--line); }
        .bc-label { font-size: 10px; letter-spacing: 0.2em; }
        .bc-name { font-size: clamp(21px, 2.2vw, 28px); font-weight: 700; margin-top: 10px; line-height: 1.2; }
        .bc-latin { font-size: 12px; font-style: italic; margin-top: 4px; }
        .bc-where { font-size: 12px; color: var(--accent-2); margin-top: 14px; }

        .trackside { padding: 24px 26px 24px; min-width: 0; display: flex; flex-direction: column; justify-content: center; }

        /* ——— polaroid bird holder ——— */
        .polaroid {
          position: relative;
          width: min(230px, 100%);
          background: #ece5d4;
          padding: 10px 10px 38px;
          border-radius: 3px;
          transform: rotate(-3deg);
          box-shadow: 0 14px 34px rgba(0, 0, 0, 0.5);
          transition: transform 0.3s;
        }
        .polaroid:hover { transform: rotate(-0.5deg) scale(1.02); }
        .polaroid img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; }
        .pol-cap {
          position: absolute; bottom: 11px; left: 0; right: 0;
          text-align: center;
          font-size: 10px; letter-spacing: 0.08em;
          color: #5a5142;
        }
        .tape {
          position: absolute; top: -10px; left: 50%;
          transform: translateX(-50%) rotate(-4deg);
          width: 76px; height: 22px;
          background: color-mix(in srgb, var(--accent) 28%, #d9cba6);
          opacity: 0.72;
          border-radius: 2px;
        }
        .bc-info { margin-top: 20px; }

        /* ——— trip computer cluster ——— */
        .odo-label { font-size: 10px; letter-spacing: 0.18em; margin-bottom: 12px; }
        .cluster {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
          gap: 12px;
          padding: 14px;
          background: #0b0e13;
          border: 1px solid var(--line);
          border-radius: 14px;
          box-shadow: inset 0 0 40px rgba(0, 0, 0, 0.55), 0 0 30px color-mix(in srgb, var(--accent) 7%, transparent);
        }
        .pod {
          position: relative;
          display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px;
          background: linear-gradient(180deg, #10141c, #0c0f15);
          border: 1px solid #222836;
          border-radius: 10px;
          padding: 16px 14px 13px;
          min-height: 176px;
          overflow: hidden;
        }
        /* faint scanlines — matches the CRT upstairs */
        .pod::after {
          content: "";
          position: absolute; inset: 0; pointer-events: none;
          background: repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.016) 0 1px, transparent 1px 3px);
        }
        .pod-read { font-size: 10.5px; letter-spacing: 0.12em; color: var(--ink-dim); text-align: center; }
        .pod-read b { color: var(--accent); font-size: 15px; margin-right: 4px; text-shadow: 0 0 12px color-mix(in srgb, var(--accent) 45%, transparent); }
        .pod-sub { font-size: 9.5px; letter-spacing: 0.16em; display: inline-flex; align-items: center; gap: 6px; }
        .live-dot { width: 6px; height: 6px; border-radius: 50%; background: #ff5f56; box-shadow: 0 0 8px #ff5f56; animation: odoBlink 1.4s step-end infinite; }
        @keyframes odoBlink { 0%, 100% { opacity: 1; } 55% { opacity: 0.25; } }

        /* analog gauge — needle is a motion.* element, so :global */
        .gauge-face { position: relative; width: min(190px, 100%); margin-bottom: 4px; }
        .gauge-face svg { display: block; width: 100%; height: auto; }
        :global(#hobbies .needle) {
          position: absolute;
          left: calc(50% - 1.5px);
          bottom: 7.4%;
          width: 3px; height: 58%;
          transform-origin: 50% 100%;
          background: linear-gradient(180deg, var(--accent), transparent);
          border-radius: 2px;
          box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 60%, transparent);
        }
        .hub {
          position: absolute; left: 50%; bottom: 7.4%;
          width: 12px; height: 12px;
          transform: translate(-50%, 50%);
          border-radius: 50%;
          background: #2a3040;
          border: 2px solid var(--accent);
        }

        /* drum odometer */
        .odo {
          display: inline-flex; align-items: center; gap: 6px;
          width: fit-content;
          padding: 10px 14px;
          margin-bottom: 8px;
          background: #0e1014;
          border: 1px solid var(--line);
          border-radius: 10px;
          box-shadow: inset 0 4px 16px rgba(0, 0, 0, 0.65), 0 0 24px color-mix(in srgb, var(--accent) 10%, transparent);
        }
        .odo-digit {
          position: relative;
          width: 34px; height: 44px;
          overflow: hidden;
          background: linear-gradient(180deg, #1b1f27, #0b0d11 45%, #1b1f27);
          border: 1px solid #2a2f3a;
          border-radius: 5px;
        }
        /* sheen + roller shadow, like a real drum counter */
        .odo-digit::after {
          content: "";
          position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.55), transparent 32%, transparent 62%, rgba(0, 0, 0, 0.55));
          pointer-events: none;
        }
        :global(#hobbies .odo-col) { display: block; }
        .odo-digit b {
          display: block;
          height: 44px; line-height: 44px;
          text-align: center;
          font-size: 22px; font-weight: 700;
          color: var(--accent);
          text-shadow: 0 0 12px color-mix(in srgb, var(--accent) 45%, transparent);
        }
        /* the tenths drum — amber wheel, never stops turning */
        .odo-digit.tenth { background: linear-gradient(180deg, #7c511a, #b97f2e 45%, #7c511a); border-color: #d8a04a; }
        .odo-digit.tenth b { color: #14100a; text-shadow: none; }
        .odo-roll { display: block; animation: tenthRoll 12s linear infinite; }
        @keyframes tenthRoll { from { transform: translateY(0); } to { transform: translateY(-440px); } }
        .odo-unit { font-size: 11px; letter-spacing: 0.2em; color: var(--ink-dim); margin-left: 8px; }

        /* the 400m track */
        .track { display: block; width: min(200px, 100%); height: auto; margin-bottom: 2px; }
        .track .bed { fill: none; stroke: #1c2230; stroke-width: 15; }
        .track .lane { fill: none; stroke: color-mix(in srgb, var(--accent-2) 45%, transparent); stroke-width: 1.2; stroke-dasharray: 5 7; }
        .track-mid { fill: var(--ink-dim); font-size: 11px; letter-spacing: 0.2em; text-anchor: middle; opacity: 0.55; }
        .track .runner { fill: var(--accent); filter: drop-shadow(0 0 6px var(--accent)); }

        /* dashboard readouts */
        .readouts { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-top: 12px; }
        .readout {
          display: flex; flex-direction: column; gap: 3px;
          border: 1px solid var(--line);
          border-radius: 8px;
          padding: 11px 14px;
          background: #0d1016;
          transition: border-color 0.2s, transform 0.2s;
        }
        .readout:hover { border-color: var(--accent-2); transform: translateY(-2px); }
        .readout b { font-size: 19px; color: var(--accent-2); text-shadow: 0 0 14px color-mix(in srgb, var(--accent-2) 40%, transparent); }
        .readout span { font-size: 10.5px; letter-spacing: 0.08em; }

        @media (max-width: 820px) {
          .runway { height: 260vh; }
          .viewport { gap: 18px; }
          .bag { gap: 10px; padding: 12px 16px; }
          .cell { width: clamp(170px, 52vw, 220px); }
          .clef { font-size: 84px; }
          .note-ph.low { margin-top: 30px; }
          .field-grid { grid-template-columns: 1fr; }
          .bird-card { border-right: none; border-bottom: 1px solid var(--line); }
          :global(#hobbies .hint) { font-size: 11px; }
        }

        @media (max-width: 520px) {
          .viewport { gap: 14px; padding-top: 54px; }
          .bag { padding: 10px 14px; gap: 8px; }
          .bag-chip { padding: 5px 12px; }
          .cell { width: clamp(150px, 46vw, 190px); }
          :global(#hobbies .staff) { min-height: 150px; gap: 24px; padding-right: 16px; }
          .staff-lines { top: 24px; height: 68px; }
          .clef { font-size: 64px; line-height: 68px; }
          .note-img { width: clamp(60px, 9vh, 84px); }
          .stem { top: -40px; height: 44px; }
          .note-ph.low { margin-top: 22px; }
          .note-ph.low .stem { bottom: -40px; }
          .note-cap { font-size: 10px; }
          :global(#hobbies .hint) { font-size: 10px; letter-spacing: 0.08em; max-width: 92vw; white-space: normal; text-align: center; }
          .bird-card, .trackside { padding: 20px 16px; }
        }
      `}</style>
    </section>
  );
}
