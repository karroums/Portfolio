"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { site } from "@/content/site";

// Handshake: a final-inspection sign-off. Giant email CTA drawn like a
// dimension callout, an APPROVED stamp, socials as numbered file cards,
// and an END OF DRAWING strip to close the sheet.
export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <div className="head-row">
          <Reveal>
            <p className="sec-label">§ 07 / handshake</p>
            <h2 className="sec-title">say hello anytime.</h2>
          </Reveal>

          {/* final inspection stamp slams in */}
          <motion.div
            className="stamp mono"
            initial={{ opacity: 0, scale: 2.4, rotate: 8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -9 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.25 }}
            aria-hidden="true"
          >
            <span className="stamp-top">FINAL INSPECTION</span>
            <span className="stamp-big">APPROVED</span>
            <span className="stamp-sub">FOR CONTACT · NO RSVP REQUIRED</span>
          </motion.div>
        </div>

        {/* giant email CTA drawn like a dimension callout */}
        <Reveal delay={0.1}>
          <a className="bigmail" href={`mailto:${site.email}`}>
            <span className="dl mono" aria-hidden="true">
              <i className="end" /><i className="bar" />
            </span>
            <span className="addr mono">{site.email}</span>
            <span className="dl mono" aria-hidden="true">
              <i className="bar" /><i className="end" />
            </span>
          </a>
          <p className="under mono dim">◢ measured response time: same day, ±1 coffee</p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="btns">
            <a className="btn" href={site.resumeUrl} target="_blank" rel="noopener noreferrer">[ résumé / pdf ] the doc ↗</a>
          </div>
        </Reveal>

        <div className="socials">
          {site.socials.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <a
                href={s.href}
                className="scard mono"
                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="s-no dim">{String(i + 1).padStart(2, "0")}</span>
                <span className="s-body">
                  <span className="dim">// {s.label}</span>
                  <span className="s-handle">{s.handle}</span>
                </span>
                <span className="s-arr amber" aria-hidden="true">↗</span>
              </a>
            </Reveal>
          ))}
        </div>

        {/* sheet sign-off */}
        <Reveal delay={0.2}>
          <div className="eod mono dim">
            <span className="tickline" aria-hidden="true" />
            <span className="eod-text">— END OF DRAWING · {site.name.toUpperCase()} · REV A · 2026 · SET IN SPACE GROTESK + JETBRAINS MONO · BUILT WITH NEXT.JS —</span>
            <span className="tickline" aria-hidden="true" />
          </div>
        </Reveal>

        <style jsx>{`
          .head-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; flex-wrap: wrap; }

          :global(#contact .stamp) {
            border: 2.5px double #ff6b5e;
            color: #ff6b5e;
            border-radius: 8px;
            padding: 12px 22px;
            display: flex; flex-direction: column; align-items: center; gap: 2px;
            background: color-mix(in srgb, #ff6b5e 5%, transparent);
            flex-shrink: 0;
            margin-top: 10px;
          }
          .stamp-top { font-size: 9px; letter-spacing: 0.34em; }
          .stamp-big { font-size: 26px; font-weight: 700; letter-spacing: 0.12em; }
          .stamp-sub { font-size: 8.5px; letter-spacing: 0.18em; opacity: 0.8; }

          .bigmail {
            display: flex; align-items: center; gap: 18px;
            margin: 26px 0 8px;
            padding: 8px 0;
            color: var(--accent);
            transition: color 0.25s;
          }
          .bigmail .addr {
            font-size: clamp(20px, 3.6vw, 44px);
            letter-spacing: -0.01em;
            white-space: nowrap;
            transition: transform 0.25s;
          }
          .dl { flex: 1; display: flex; align-items: center; min-width: 30px; }
          .dl .bar { flex: 1; height: 1px; background: var(--accent-2); }
          .dl .end { width: 1px; height: 16px; background: var(--accent-2); }
          .bigmail:hover { color: #fff; }
          .bigmail:hover .addr { transform: scale(1.02); }
          .under { font-size: 12px; margin-bottom: 34px; }

          .btns { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 44px; }

          .socials { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px; }
          .scard {
            display: flex; align-items: center; gap: 14px;
            background: var(--panel);
            border: 1px solid var(--line);
            border-radius: 10px;
            padding: 18px 18px;
            font-size: 13px;
            transition: border-color 0.25s, transform 0.25s;
          }
          .scard:hover { border-color: var(--accent); transform: translateY(-3px); }
          .s-no { font-size: 11px; }
          .s-body { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
          .s-handle { color: var(--accent); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .s-arr { margin-left: auto; transition: transform 0.25s; }
          .scard:hover .s-arr { transform: translate(3px, -3px); }

          .eod { display: flex; align-items: center; gap: 18px; margin-top: 76px; font-size: 11px; letter-spacing: 0.12em; }
          .tickline { flex: 1; height: 1px; background: var(--line); }
          .eod-text { text-align: center; }

          @media (max-width: 700px) {
            .bigmail .addr { white-space: normal; word-break: break-all; }
            .eod-text { font-size: 9px; }
          }

          @media (max-width: 480px) {
            .dl { display: none; }
            .bigmail { gap: 0; }
            :global(#contact .stamp) { padding: 9px 16px; }
            .stamp-big { font-size: 20px; }
            .scard { padding: 14px; }
            .eod { margin-top: 52px; gap: 10px; }
          }
        `}</style>
      </div>
    </section>
  );
}
