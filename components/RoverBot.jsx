"use client";
import { useEffect, useRef, useState } from "react";

// speech-bubble content per gesture
const BUBBLES = {
  clock: "🕐",
  hop: "beep!",
  scan: "◦ ◦ ◦",
  wave: "o/",
  boop: "beep beep!",
  wag: "hiii!! 👋",
  zoom: "wheee",
};

// A little blueprint rover that paces the nav bar. It spins its wheels,
// pauses at the ends, fires random gestures as it goes (scan, hop, wave,
// a zoomy speed burst), boops when clicked, checks the clock at the far
// end — and wags its tail to say hello when you reach the contact section.
export default function RoverBot() {
  const trackRef = useRef(null);
  const botRef = useRef(null);
  const svgRef = useRef(null);
  const wheels = useRef([]);
  const hovered = useRef(false);
  const st = useRef({ x: 0, dir: 1, wheel: 0, pause: 30, max: 0, bob: 0, reacting: false, cool: 220, boost: 0 });
  const gestureTimer = useRef(null);
  const [hidden, setHidden] = useState(false);
  const [gesture, setGesture] = useState(null);

  const fire = (name, ms) => {
    setGesture(name);
    clearTimeout(gestureTimer.current);
    gestureTimer.current = setTimeout(() => setGesture(null), ms);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const w = track.clientWidth - 52;
      st.current.max = Math.max(0, w);
      if (st.current.x > w) st.current.x = w;
      setHidden(track.clientWidth < 160);
    };
    measure();
    window.addEventListener("resize", measure);

    // wag hello when the visitor reaches the contact section
    let lastWag = 0;
    let io;
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting && Date.now() - lastWag > 12000) {
              lastWag = Date.now();
              st.current.pause = 200; // stop to say hi properly
              fire("wag", 3200);
            }
          }),
        { threshold: 0.2 }
      );
      io.observe(contactEl);
    }

    const SPEED = 0.32;
    let raf;
    const loop = () => {
      const s = st.current;
      if (s.cool > 0) s.cool--;
      const spd = SPEED * (1 + s.boost / 40);
      if (s.boost > 0) s.boost--;

      if (hovered.current) {
        s.bob += 0.06; // idle bob while inspected
      } else if (s.pause > 0) {
        s.pause--;
        s.bob += 0.08;
        if (s.pause === 0) {
          if (s.x >= s.max) { s.dir = -1; s.reacting = false; }
          else if (s.x <= 0) { s.dir = 1; }
        }
      } else {
        s.x += spd * s.dir;
        s.wheel += spd * s.dir * 7;
        s.bob += 0.14;
        if (s.x >= s.max) {
          s.x = s.max;
          if (!s.reacting) { s.reacting = true; s.pause = 115; s.cool = 280; fire("clock", 1600); }
        } else if (s.x <= 0) {
          s.x = 0; s.pause = 55; s.cool = 200;
          if (Math.random() < 0.6) fire("hop", 560);
        } else if (s.cool <= 0 && Math.random() < 0.007) {
          s.cool = 340;
          const r = Math.random();
          if (r < 0.3) { s.pause = 45; fire("scan", 900); }
          else if (r < 0.55) { s.pause = 40; fire("wave", 950); }
          else if (r < 0.8) { fire("hop", 560); }
          else { s.boost = 120; fire("zoom", 1100); } // speed burst
        }
      }

      const y = Math.sin(s.bob) * 0.8;
      if (botRef.current) botRef.current.style.transform = `translate(${s.x}px, ${y}px)`;
      if (svgRef.current) svgRef.current.style.transform = `scaleX(${s.dir})`;
      wheels.current.forEach((w) => w && (w.style.transform = `rotate(${s.wheel}deg)`));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      clearTimeout(gestureTimer.current);
      if (io) io.disconnect();
    };
  }, []);

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      style={{ position: "absolute", left: 172, right: 200, bottom: 2, height: 36, pointerEvents: "none", display: hidden ? "none" : "block" }}
    >
      <div
        ref={botRef}
        onMouseEnter={() => (hovered.current = true)}
        onMouseLeave={() => (hovered.current = false)}
        onClick={() => { st.current.pause = 60; fire("boop", 900); }}
        title="beep."
        style={{ position: "absolute", left: 0, bottom: 0, width: 52, height: 40, pointerEvents: "auto", cursor: "pointer", willChange: "transform" }}
      >
        {gesture && BUBBLES[gesture] && <div className="rover-bubble mono">{BUBBLES[gesture]}</div>}

        <svg ref={svgRef} width="52" height="40" viewBox="0 0 52 40" fill="none" style={{ overflow: "visible", transformBox: "fill-box", transformOrigin: "center" }}>
          <g className={`rover-inner ${gesture ? "g-" + gesture : ""}`} style={{ transformBox: "fill-box", transformOrigin: "center bottom" }}>
            {/* tail — wags at the contact section, sways while driving */}
            <g className="rover-tail" style={{ transformBox: "fill-box", transformOrigin: "right bottom" }}>
              <path d="M10 24 Q4 21 3 14" stroke="var(--accent)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
              <circle cx="3" cy="13" r="1.8" fill="var(--accent)" />
            </g>

            {/* antenna (left) — waves hello */}
            <g className="rover-ant" style={{ transformBox: "fill-box", transformOrigin: "center bottom" }}>
              <line x1="14" y1="19" x2="10" y2="6" stroke="var(--accent)" strokeWidth="1" />
              <circle cx="10" cy="5" r="2" fill="var(--accent)" className="rover-blink" />
            </g>

            {/* camera mast + head — rotates on scan / clock-check */}
            <g className="rover-cam" style={{ transformBox: "fill-box", transformOrigin: "left bottom" }}>
              <line x1="36" y1="18" x2="40" y2="9" stroke="var(--accent)" strokeWidth="1" />
              <rect x="35" y="2" width="13" height="8" rx="1.5" stroke="var(--accent)" strokeWidth="1.2" />
              <circle cx="44.5" cy="6" r="2.2" fill="var(--accent-2)" className="rover-eye" />
            </g>

            {/* body hull */}
            <path
              d="M9 27 L11 18 L41 18 L44 27 Z"
              stroke="var(--accent)"
              strokeWidth="1.3"
              fill="color-mix(in srgb, var(--accent) 8%, transparent)"
              strokeLinejoin="round"
            />
            <line x1="16" y1="22" x2="38" y2="22" stroke="var(--accent)" strokeWidth="0.6" opacity="0.5" />
            <line x1="20" y1="18" x2="20" y2="27" stroke="var(--accent)" strokeWidth="0.5" opacity="0.35" />
            <line x1="30" y1="18" x2="30" y2="27" stroke="var(--accent)" strokeWidth="0.5" opacity="0.35" />

            {/* speed lines — only visible on zoom */}
            <g className="rover-speed" opacity="0">
              <line x1="0" y1="20" x2="7" y2="20" stroke="var(--accent-2)" strokeWidth="1" />
              <line x1="-2" y1="24" x2="6" y2="24" stroke="var(--accent-2)" strokeWidth="1" />
            </g>

            {/* rocker-bogie struts */}
            <line x1="12" y1="27" x2="26" y2="31" stroke="var(--accent)" strokeWidth="0.8" opacity="0.7" />
            <line x1="40" y1="27" x2="26" y2="31" stroke="var(--accent)" strokeWidth="0.8" opacity="0.7" />

            {/* wheels */}
            {[
              [11, 32],
              [26, 33],
              [41, 32],
            ].map(([cx, cy], i) => (
              <g key={i} transform={`translate(${cx} ${cy})`}>
                <g ref={(el) => (wheels.current[i] = el)} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
                  <circle r="5" stroke="var(--accent)" strokeWidth="1.2" />
                  <circle r="1.4" fill="var(--accent)" />
                  <line x1="-5" y1="0" x2="5" y2="0" stroke="var(--accent)" strokeWidth="0.8" />
                  <line x1="0" y1="-5" x2="0" y2="5" stroke="var(--accent)" strokeWidth="0.8" />
                </g>
              </g>
            ))}
          </g>
        </svg>
      </div>

      <style jsx>{`
        .rover-bubble {
          position: absolute;
          bottom: 34px;
          left: 20px;
          font-size: 10px;
          line-height: 1;
          padding: 3px 6px;
          border: 1px solid var(--line);
          background: var(--bg);
          color: var(--accent);
          border-radius: 5px;
          white-space: nowrap;
          animation: bubblePop 0.2s ease;
        }
        .rover-blink { animation: roverBlink 2.4s ease-in-out infinite; }
        .rover-eye { animation: roverEye 3.6s ease-in-out infinite; }
        .rover-tail { animation: tailSway 2.2s ease-in-out infinite; }

        .g-hop { animation: rHop 0.55s ease; }
        .g-boop { animation: rHop 0.45s ease 2; }
        .g-scan .rover-cam { animation: rScan 0.9s ease; }
        .g-clock { animation: rLook 1.6s ease; }
        .g-clock .rover-cam { animation: rCamUp 1.6s ease; }
        .g-wave .rover-ant { animation: antWave 0.95s ease; }
        .g-zoom { animation: rLean 1.1s ease; }
        .g-zoom .rover-speed { animation: speedLines 1.1s ease; }

        /* full-body happy wag: tail goes wild, body wiggles */
        .g-wag { animation: rWiggle 0.5s ease-in-out infinite; }
        .g-wag .rover-tail { animation: tailWag 0.22s ease-in-out infinite alternate; }
        .g-wag .rover-ant { animation: antWave 0.95s ease infinite; }

        @keyframes bubblePop { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes roverBlink { 0%, 70%, 100% { opacity: 1; } 82% { opacity: 0.15; } }
        @keyframes roverEye { 0%, 100% { opacity: 1; } 50% { opacity: 0.45; } }
        @keyframes rHop { 0%, 100% { transform: translateY(0); } 40% { transform: translateY(-6px); } 70% { transform: translateY(0); } }
        @keyframes rLook { 0% { transform: rotate(0); } 25%, 70% { transform: rotate(-11deg); } 100% { transform: rotate(0); } }
        @keyframes rScan { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(-18deg); } 75% { transform: rotate(15deg); } }
        @keyframes rCamUp { 0% { transform: rotate(0); } 30%, 70% { transform: rotate(-24deg); } 100% { transform: rotate(0); } }
        @keyframes antWave { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(-26deg); } 50% { transform: rotate(14deg); } 75% { transform: rotate(-18deg); } }
        @keyframes rLean { 0%, 100% { transform: skewX(0); } 20%, 70% { transform: skewX(-7deg); } }
        @keyframes speedLines { 0%, 100% { opacity: 0; } 25%, 75% { opacity: 0.9; } }
        @keyframes tailSway { 0%, 100% { transform: rotate(0); } 50% { transform: rotate(9deg); } }
        @keyframes tailWag { from { transform: rotate(-24deg); } to { transform: rotate(26deg); } }
        @keyframes rWiggle { 0%, 100% { transform: rotate(-1.6deg); } 50% { transform: rotate(1.6deg); } }
      `}</style>
    </div>
  );
}
