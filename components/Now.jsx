"use client";
import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { now } from "@/content/site";

// /now as a live broadcast: CRT frame, ON AIR light, channel bug,
// each item a lower-third feed card, and a news ticker along the bottom.
export default function Now() {
  const [rec, setRec] = useState(null);

  // REC timer — starts when you tune in
  useEffect(() => {
    const t0 = Date.now();
    const id = setInterval(() => {
      const s = Math.floor((Date.now() - t0) / 1000);
      const pad = (n) => String(n).padStart(2, "0");
      setRec(`${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const ticker = now.items.map((i) => `${i.label.toUpperCase()} ▸ ${i.title} — ${i.detail}`).join("  ///  ");

  return (
    <section id="now">
      <div className="wrap">
        <Reveal>
          <p className="sec-label">§ 02 / live wire</p>
          <h2 className="sec-title">/now</h2>
          <p className="sec-note">◢ what's actually happening on the bench — broadcasting since {now.lastSync}.</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="crt">
            {/* broadcast top bar */}
            <div className="bar mono">
              <span className="onair">
                <i className="reddot" /> ON AIR
              </span>
              <span className="bug dim">SK-TV · CH 02 · /now</span>
              <span className="sig" aria-hidden="true"><i /><i /><i /><i /></span>
              <span className="rec dim">● REC {rec ?? "00:00:00"}</span>
            </div>

            {/* the feeds */}
            <div className="feeds">
              {now.items.map((item, i) => (
                <div key={item.label} className="feed" style={{ animationDelay: `${i * 0.9}s` }}>
                  <p className="chip mono">▶ {item.label}</p>
                  <div className="third">
                    <p className="headline">{item.title}</p>
                    <p className="cap dim">{item.detail}</p>
                  </div>
                  <span className="feed-id mono dim">CAM {String(i + 1).padStart(2, "0")}</span>
                </div>
              ))}
            </div>

            {/* news ticker */}
            <div className="ticker mono" aria-hidden="true">
              <span className="breaking">LATEST</span>
              <div className="ticker-clip">
                <div className="ticker-track">
                  <span>{ticker}  ///  {ticker}  ///  </span>
                  <span>{ticker}  ///  {ticker}  ///  </span>
                </div>
              </div>
            </div>

            {/* scanlines + vignette overlay */}
            <div className="scan" aria-hidden="true" />
          </div>
        </Reveal>

        <style jsx>{`
          .crt {
            position: relative;
            border: 1px solid var(--line);
            border-radius: 14px;
            overflow: hidden;
            background: #0a0d12;
            box-shadow: inset 0 0 60px rgba(122, 162, 255, 0.05), 0 0 0 4px #05070a, 0 0 0 5px var(--line);
          }

          .bar {
            display: flex; align-items: center; gap: 18px;
            padding: 12px 18px;
            border-bottom: 1px solid var(--line);
            background: color-mix(in srgb, var(--panel) 80%, transparent);
            font-size: 12px; letter-spacing: 0.1em;
          }
          .onair { display: inline-flex; align-items: center; gap: 8px; color: #ff5f56; font-weight: 700; }
          .reddot { width: 9px; height: 9px; border-radius: 50%; background: #ff5f56; box-shadow: 0 0 10px #ff5f56; animation: blinkRed 1.4s step-end infinite; }
          .bug { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .sig { display: flex; align-items: flex-end; gap: 2px; height: 12px; }
          .sig i { width: 3px; background: var(--accent); animation: sigPulse 2.2s ease-in-out infinite; }
          .sig i:nth-child(1) { height: 4px; animation-delay: 0s; }
          .sig i:nth-child(2) { height: 7px; animation-delay: 0.2s; }
          .sig i:nth-child(3) { height: 9px; animation-delay: 0.4s; }
          .sig i:nth-child(4) { height: 12px; animation-delay: 0.6s; }
          .rec { font-size: 11px; white-space: nowrap; }

          .feeds { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 1px; background: var(--line); }
          .feed {
            position: relative;
            background: #0c1016;
            padding: 22px 20px 46px;
            min-height: 150px;
            animation: feedFlicker 7s linear infinite;
          }
          .chip {
            display: inline-block;
            font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase;
            color: var(--bg);
            background: var(--accent-2);
            padding: 3px 9px;
            border-radius: 3px;
          }
          .third { margin-top: 16px; border-left: 3px solid var(--accent); padding-left: 12px; }
          .headline { font-weight: 700; font-size: 17px; line-height: 1.3; }
          .cap { font-size: 13px; margin-top: 5px; }
          .feed-id { position: absolute; bottom: 12px; right: 14px; font-size: 10px; letter-spacing: 0.14em; }

          .ticker { display: flex; align-items: stretch; border-top: 1px solid var(--line); background: #0b0e14; }
          .breaking {
            display: flex; align-items: center;
            background: var(--accent); color: var(--bg);
            font-size: 11px; font-weight: 700; letter-spacing: 0.16em;
            padding: 9px 14px;
            flex-shrink: 0;
          }
          .ticker-clip { overflow: hidden; flex: 1; display: flex; align-items: center; }
          .ticker-track { display: flex; width: max-content; animation: tickerScroll 110s linear infinite; }
          .ticker-track span { font-size: 12px; color: var(--ink-dim); white-space: nowrap; letter-spacing: 0.05em; }

          .scan {
            position: absolute; inset: 0; pointer-events: none;
            background:
              repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.022) 0 1px, transparent 1px 3px),
              radial-gradient(ellipse 120% 90% at 50% 50%, transparent 60%, rgba(0, 0, 0, 0.35));
          }

          @keyframes blinkRed { 0%, 100% { opacity: 1; } 55% { opacity: 0.2; } }
          @keyframes sigPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
          @keyframes tickerScroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
          @keyframes feedFlicker {
            0%, 96.5%, 100% { opacity: 1; }
            97% { opacity: 0.86; }
            97.5% { opacity: 1; }
            98.2% { opacity: 0.92; }
          }

          @media (max-width: 700px) {
            .bar { gap: 10px; padding: 10px 12px; }
            .bug { display: none; }
          }
        `}</style>
      </div>
    </section>
  );
}
