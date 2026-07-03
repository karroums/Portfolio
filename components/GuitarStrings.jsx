"use client";
import { useEffect, useRef } from "react";
import { strings as WORDS } from "@/content/site";

const VB_W = 1000;
const VB_H = 150;
const SEGS = 24;
const MAX_A = 16; // max pluck amplitude in viewBox units

// The old "design · build · test · repeat" marquee, reborn as a set of
// guitar strings. Drag the pointer across the banner to strum them —
// each word rides its own string. Auto-strums when scrolled into view.
export default function GuitarStrings() {
  const boxRef = useRef(null);
  const pathRefs = useRef([]);
  const labelRefs = useRef([]);
  const lastY = useRef(null);
  const inView = useRef(false);

  // one string per word, spaced down the banner
  const N = WORDS.length;
  const ys = WORDS.map((_, i) => (VB_H * (i + 1)) / (N + 1));
  const labelX = WORDS.map((_, i) => (i + 0.55) / N); // fraction along the string

  const model = useRef(
    WORDS.map((_, i) => ({ amp: 0, t: 0, freq: 0.55 - i * 0.07 })) // lower strings ring slower
  );

  const pluck = (i, strength = 1) => {
    const s = model.current[i];
    s.amp = Math.min(1, strength);
    s.t = 0;
  };

  const strumAll = () => WORDS.forEach((_, i) => setTimeout(() => pluck(i), i * 110));

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    // auto-strum when the banner scrolls into view (with a long cooldown)
    let lastStrum = 0;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          inView.current = e.isIntersecting;
          if (e.isIntersecting && Date.now() - lastStrum > 8000) {
            lastStrum = Date.now();
            strumAll();
          }
        }),
      { threshold: 0.4 }
    );
    io.observe(box);

    // occasional ambient pluck while visible
    const ambient = setInterval(() => {
      if (inView.current && Math.random() < 0.5) pluck(Math.floor(Math.random() * N), 0.45);
    }, 4200);

    let raf;
    const loop = () => {
      model.current.forEach((s, i) => {
        const path = pathRefs.current[i];
        if (!path) return;
        const y0 = ys[i];
        if (s.amp < 0.004) {
          path.setAttribute("d", `M 0 ${y0} L ${VB_W} ${y0}`);
          path.style.opacity = 0.4;
          const lb = labelRefs.current[i];
          if (lb) lb.style.transform = `translate(-50%, -50%)`;
          return;
        }
        s.t += 1;
        s.amp *= 0.972;
        const osc = Math.sin(s.t * s.freq) + 0.35 * Math.sin(s.t * s.freq * 2.7);
        let d = `M 0 ${y0}`;
        for (let k = 1; k <= SEGS; k++) {
          const pos = k / SEGS;
          const x = pos * VB_W;
          const y = y0 + Math.sin(Math.PI * pos) * s.amp * MAX_A * osc;
          d += ` L ${x.toFixed(1)} ${y.toFixed(2)}`;
        }
        path.setAttribute("d", d);
        path.style.opacity = 0.4 + s.amp * 0.6;

        // the word rides its string
        const lb = labelRefs.current[i];
        if (lb) {
          const dy = Math.sin(Math.PI * labelX[i]) * s.amp * MAX_A * osc;
          const px = (dy / VB_H) * box.clientHeight;
          lb.style.transform = `translate(-50%, calc(-50% + ${px.toFixed(1)}px))`;
        }
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      clearInterval(ambient);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // pluck a string whenever the pointer crosses it
  const onMove = (e) => {
    const box = boxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const y = e.clientY - rect.top;
    if (lastY.current !== null) {
      ys.forEach((sy, i) => {
        const py = (sy / VB_H) * rect.height;
        if ((lastY.current < py && y >= py) || (lastY.current > py && y <= py)) pluck(i);
      });
    }
    lastY.current = y;
  };

  return (
    <div
      ref={boxRef}
      className="strum"
      onPointerMove={onMove}
      onPointerLeave={() => (lastY.current = null)}
      onClick={strumAll}
      title="strum me"
    >
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="none" aria-hidden="true">
        {ys.map((y, i) => (
          <path
            key={i}
            ref={(el) => (pathRefs.current[i] = el)}
            d={`M 0 ${y} L ${VB_W} ${y}`}
            fill="none"
            stroke="var(--accent)"
            strokeWidth={1 + i * 0.55}
            style={{ opacity: 0.4 }}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {/* nut + bridge */}
      <span className="post left" aria-hidden="true">
        {ys.map((_, i) => <i key={i} className="peg" />)}
      </span>
      <span className="post right" aria-hidden="true" />

      {WORDS.map((w, i) => (
        <span
          key={w}
          ref={(el) => (labelRefs.current[i] = el)}
          className="word mono"
          style={{ left: `${labelX[i] * 100}%`, top: `${(ys[i] / VB_H) * 100}%` }}
        >
          {w}
        </span>
      ))}

      <style jsx>{`
        .strum {
          position: relative;
          height: 150px;
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
          background: var(--bg-soft);
          overflow: hidden;
          cursor: crosshair;
        }
        .strum svg { position: absolute; inset: 0; width: 100%; height: 100%; }

        .post {
          position: absolute; top: 0; bottom: 0; width: 10px;
          background: var(--panel);
          border-right: 1px solid var(--line);
          display: flex; flex-direction: column; justify-content: space-evenly; align-items: center;
        }
        .post.left { left: 0; }
        .post.right { right: 0; border-right: none; border-left: 1px solid var(--line); }
        .peg { width: 5px; height: 5px; border-radius: 50%; background: var(--ink-dim); }

        .word {
          position: absolute;
          transform: translate(-50%, -50%);
          font-size: 15px;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: var(--ink);
          background: var(--bg-soft);
          padding: 2px 12px;
          pointer-events: none;
          will-change: transform;
        }

        @media (max-width: 700px) {
          .strum { height: 120px; }
          .word { font-size: 11px; letter-spacing: 0.18em; padding: 2px 8px; }
        }
      `}</style>
    </div>
  );
}
