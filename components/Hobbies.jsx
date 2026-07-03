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
  const zoomRef = useRef(null);
  const gridRef = useRef(null);
  const [sel, setSel] = useState(null);
  // measured center of the first photo, as a fraction of the grid box —
  // used so the zoom starts perfectly centered on that frame
  const [origin, setOrigin] = useState({ ox: 1 / 6, oy: 1 / 4 });
  const { scrollYProgress } = useScroll({ target: zoomRef, offset: ["start start", "end end"] });

  useEffect(() => {
    const measure = () => {
      const grid = gridRef.current;
      const shot = grid && grid.querySelector(".shot");
      if (!grid || !shot || !grid.offsetWidth || !grid.offsetHeight) return;
      setOrigin({
        ox: (shot.offsetLeft + shot.offsetWidth / 2) / grid.offsetWidth,
        oy: (shot.offsetTop + shot.offsetHeight / 2) / grid.offsetHeight,
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // start zoomed into the first frame, ease out to the full contact sheet.
  // translate keeps that frame in the middle of the screen while zoomed.
  const scale = useTransform(scrollYProgress, [0, 0.72], [2.9, 1]);
  const x = useTransform(scrollYProgress, [0, 0.72], [`${(0.5 - origin.ox) * 100}%`, "0%"]);
  const y = useTransform(scrollYProgress, [0, 0.72], [`${(0.5 - origin.oy) * 100}%`, "0%"]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);
  const clickHintOpacity = useTransform(scrollYProgress, [0.6, 0.8], [0, 1]);

  const step = (d) => setSel((s) => (s + d + hobbies.photos.length) % hobbies.photos.length);

  return (
    <section id="hobbies" style={{ paddingBottom: 0 }}>
      <div className="wrap">
        <Reveal>
          <p className="sec-label">§ 06 / off the clock</p>
          <h2 className="sec-title">{hobbies.heading}</h2>
          <p className="sec-note">◢ {hobbies.sub}</p>
        </Reveal>
      </div>

      {/* tall scroll runway; the sticky viewport zooms the contact sheet out */}
      <div ref={zoomRef} className="runway">
        <div className="viewport">
          <motion.div
            ref={gridRef}
            className="sheet-grid"
            style={{ scale, x, y, transformOrigin: `${origin.ox * 100}% ${origin.oy * 100}%` }}
          >
            {hobbies.photos.map((p, i) => (
              <button key={p.src} type="button" className="shot" onClick={() => setSel(i)} title={p.title}>
                <img src={p.src} alt={p.title} loading="lazy" />
                <span className="shot-cap mono">
                  <span className="amber">▸</span> {p.title}
                </span>
                <span className="shot-no mono">{String(i + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </motion.div>

          <motion.p className="hint mono" style={{ opacity: hintOpacity }}>{hobbies.hint}</motion.p>
          <motion.p className="hint click mono" style={{ opacity: clickHintOpacity }}>{hobbies.clickHint}</motion.p>
        </div>
      </div>

      <AnimatePresence>
        {sel !== null && <CameraBack index={sel} onClose={() => setSel(null)} onStep={step} />}
      </AnimatePresence>

      <style jsx>{`
        .runway { height: 280vh; position: relative; }
        .viewport {
          position: sticky; top: 0; height: 100vh;
          overflow: hidden;
          display: flex; align-items: center; justify-content: center;
        }
        /* motion.* elements don't get styled-jsx scope classes — use :global */
        :global(#hobbies .sheet-grid) {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(10px, 1.6vw, 20px);
          width: min(1150px, 92vw);
          will-change: transform;
        }
        .shot {
          position: relative;
          border: 1px solid var(--line);
          border-radius: 8px;
          overflow: hidden;
          padding: 0;
          background: var(--panel);
          cursor: pointer;
          aspect-ratio: 4 / 3;
          transition: border-color 0.25s;
        }
        .shot:hover { border-color: var(--accent); }
        .shot img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.4s ease; }
        .shot:hover img { transform: scale(1.05); }
        .shot-cap {
          position: absolute; left: 0; right: 0; bottom: 0;
          text-align: left;
          font-size: 12px; color: var(--ink);
          padding: 18px 12px 10px;
          background: linear-gradient(transparent, rgba(0, 0, 0, 0.75));
          opacity: 0; transition: opacity 0.25s;
        }
        .shot:hover .shot-cap { opacity: 1; }
        .shot-no {
          position: absolute; top: 8px; left: 10px;
          font-size: 10px; letter-spacing: 0.14em;
          color: var(--accent);
          background: rgba(0, 0, 0, 0.5);
          padding: 2px 7px; border-radius: 4px;
        }
        :global(#hobbies .hint) {
          position: absolute; bottom: 34px; left: 50%; transform: translateX(-50%);
          font-size: 13px; letter-spacing: 0.12em;
          color: var(--accent);
          background: color-mix(in srgb, var(--bg) 80%, transparent);
          border: 1px solid var(--line);
          padding: 8px 18px; border-radius: 999px;
          pointer-events: none;
          white-space: nowrap;
        }
        :global(#hobbies .hint.click) { color: var(--accent-2); }

        @media (max-width: 720px) {
          .runway { height: 220vh; }
          :global(#hobbies .sheet-grid) { grid-template-columns: repeat(2, 1fr); }
          :global(#hobbies .hint) { font-size: 11px; }
        }
      `}</style>
    </section>
  );
}
