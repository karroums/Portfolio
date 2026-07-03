"use client";
import { useEffect, useRef } from "react";

// The banner as a night sky: twinkling stars, faint constellation
// lines, the occasional shooting star — and the keywords pinned to
// the sky like constellation names on a star chart.
const LABEL_SLOTS = [
  { x: 6, y: 30 }, { x: 24, y: 64 }, { x: 43, y: 26 },
  { x: 60, y: 62 }, { x: 78, y: 32 }, { x: 90, y: 66 },
];

export default function StarBanner({ text }) {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  const words = text.split("·").map((w) => w.trim()).filter(Boolean);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;
    const ctx = canvas.getContext("2d");

    let W = 0, H = 0, dpr = 1;
    let stars = [];
    let links = [];

    const seed = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = box.clientWidth; H = box.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(40, Math.floor(W / 18));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: 6 + Math.random() * (H - 12),
        r: 0.6 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.6,
        drift: 0.02 + Math.random() * 0.05,
      }));

      // constellations: a few chains of nearby stars
      links = [];
      const chains = Math.max(2, Math.floor(W / 420));
      for (let c = 0; c < chains; c++) {
        let cur = stars[Math.floor(Math.random() * stars.length)];
        const used = new Set([cur]);
        for (let k = 0; k < 4; k++) {
          let best = null, bd = Infinity;
          for (const s of stars) {
            if (used.has(s)) continue;
            const d = (s.x - cur.x) ** 2 + (s.y - cur.y) ** 2;
            if (d < bd && d < 150 ** 2) { bd = d; best = s; }
          }
          if (!best) break;
          links.push([cur, best]);
          used.add(best);
          cur = best;
        }
      }
    };
    seed();
    window.addEventListener("resize", seed);

    let shooting = null;
    let nextShot = performance.now() + 1500 + Math.random() * 3000;
    let running = true;
    const io = new IntersectionObserver((es) => es.forEach((e) => (running = e.isIntersecting)), { threshold: 0 });
    io.observe(box);

    let raf;
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (!running) return;
      const t = now / 1000;
      ctx.clearRect(0, 0, W, H);

      // constellation lines
      ctx.strokeStyle = "rgba(122, 162, 255, 0.22)";
      ctx.lineWidth = 0.7;
      for (const [a, b] of links) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // stars (twinkle + slow drift)
      for (const s of stars) {
        s.x -= s.drift;
        if (s.x < -4) s.x = W + 4;
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.globalAlpha = tw;
        ctx.fillStyle = s.r > 1.6 ? "#ffd9a0" : "#dfe6f5";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        // cross sparkle on the bigger ones
        if (s.r > 1.7) {
          ctx.strokeStyle = "rgba(255, 217, 160, 0.5)";
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(s.x - s.r * 2.4, s.y); ctx.lineTo(s.x + s.r * 2.4, s.y);
          ctx.moveTo(s.x, s.y - s.r * 2.4); ctx.lineTo(s.x, s.y + s.r * 2.4);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      // shooting star
      if (!shooting && now > nextShot) {
        const fromLeft = Math.random() < 0.5;
        shooting = {
          x: fromLeft ? -30 : W * (0.3 + Math.random() * 0.6),
          y: 4 + Math.random() * (H * 0.5),
          vx: 7 + Math.random() * 5,
          vy: 1.2 + Math.random() * 1.6,
          life: 1,
        };
        nextShot = now + 2500 + Math.random() * 5000;
      }
      if (shooting) {
        const sh = shooting;
        sh.x += sh.vx; sh.y += sh.vy; sh.life -= 0.016;
        const grad = ctx.createLinearGradient(sh.x - sh.vx * 6, sh.y - sh.vy * 6, sh.x, sh.y);
        grad.addColorStop(0, "rgba(255, 180, 84, 0)");
        grad.addColorStop(1, `rgba(255, 214, 156, ${Math.max(sh.life, 0)})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sh.x - sh.vx * 6, sh.y - sh.vy * 6);
        ctx.lineTo(sh.x, sh.y);
        ctx.stroke();
        ctx.fillStyle = `rgba(255, 236, 200, ${Math.max(sh.life, 0)})`;
        ctx.beginPath();
        ctx.arc(sh.x, sh.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
        if (sh.x > W + 40 || sh.y > H + 20 || sh.life <= 0) shooting = null;
      }
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", seed);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={boxRef} className="skyband" aria-hidden="true">
      <canvas ref={canvasRef} className="sky" />
      {words.map((w, i) => {
        const slot = LABEL_SLOTS[i % LABEL_SLOTS.length];
        return (
          <span
            key={w}
            className="clabel mono"
            style={{
              left: `${slot.x}%`,
              top: `${slot.y}%`,
              animationDuration: `${5.5 + i * 1.3}s, ${3.2 + i * 0.9}s`,
              animationDelay: `${i * 0.7}s, ${i * 0.4}s`,
            }}
          >
            <i className="cstar" aria-hidden="true">✦</i>
            {w}
          </span>
        );
      })}

      <style jsx>{`
        .skyband {
          position: relative;
          overflow: hidden;
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
          height: 96px;
          background:
            radial-gradient(ellipse 60% 140% at 20% 0%, rgba(122, 162, 255, 0.07), transparent),
            radial-gradient(ellipse 50% 120% at 80% 100%, rgba(255, 180, 84, 0.05), transparent),
            #0a0d13;
        }
        .sky { position: absolute; inset: 0; display: block; }
        .clabel {
          position: absolute;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 12.5px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          white-space: nowrap;
          color: var(--ink-dim);
          text-shadow: 0 0 12px rgba(122, 162, 255, 0.4);
          animation: cFloat linear infinite alternate, cTwinkle ease-in-out infinite;
        }
        .cstar { font-style: normal; font-size: 10px; color: var(--accent-2); }
        .clabel:nth-child(odd) .cstar { color: var(--accent); }
        @keyframes cFloat { from { transform: translateY(-3px); } to { transform: translateY(3px); } }
        @keyframes cTwinkle { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }

        @media (max-width: 760px) {
          .clabel { font-size: 9.5px; letter-spacing: 0.14em; }
          .clabel:nth-child(n+5) { display: none; }
        }
      `}</style>
    </div>
  );
}
