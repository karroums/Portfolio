"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

// Blueprint-style "NOTES" panel — numbered spec-sheet callouts.
// The lead line types itself out; the callouts stagger in and
// light up on hover.
export default function NotesBlock({ lead, items, signoff, signoffEmail }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [n, setN] = useState(0);
  const done = n >= lead.length;

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      setN((v) => {
        if (v >= lead.length) { clearInterval(id); return v; }
        return v + 1;
      });
    }, 26);
    return () => clearInterval(id);
  }, [inView, lead.length]);

  return (
    <div ref={ref}>
      <div className="mono amber" style={{ fontSize: 13, letterSpacing: "0.16em", borderBottom: "1px solid var(--line)", paddingBottom: 6, marginBottom: 16 }}>
        NOTES
      </div>

      {/* typewriter lead — ghost copy reserves the layout space */}
      <p className="lead-wrap" style={{ fontSize: 19, fontWeight: 600, marginBottom: 16, position: "relative" }}>
        <span aria-hidden="true" style={{ visibility: "hidden" }}>{lead}</span>
        <span style={{ position: "absolute", inset: 0 }}>
          {lead.slice(0, n)}
          <span className={`caret ${done ? "settle" : ""}`} aria-hidden="true" />
        </span>
      </p>

      <ul style={{ listStyle: "none", margin: "6px 0 0", padding: 0 }}>
        {items.map(([label, text], i) => (
          <motion.li
            key={label}
            className="note-item"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.1 + i * 0.09, duration: 0.4 }}
            style={{ display: "flex", gap: 13, marginBottom: 13 }}
          >
            <span className="mono note-no" style={{ fontSize: 13, color: "var(--accent-2)", flexShrink: 0, paddingTop: 3, width: 20 }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span style={{ fontSize: 15.5, lineHeight: 1.55 }}>
              <span className="mono note-label" style={{ color: "var(--accent)", fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", marginRight: 10 }}>
                {label}
              </span>
              <span className="dim">{text}</span>
            </span>
          </motion.li>
        ))}
      </ul>

      <p className="mono" style={{ fontSize: 13, marginTop: 18 }}>
        {signoff}
        <br />
        <a href={`mailto:${signoffEmail}`} className="amber sig-mail">📧 {signoffEmail}</a>
      </p>

      <style jsx>{`
        .caret {
          display: inline-block;
          width: 9px; height: 1.05em;
          margin-left: 2px;
          vertical-align: text-bottom;
          background: var(--accent);
          animation: caretBlink 0.9s step-end infinite;
        }
        .caret.settle { animation: caretBlink 0.9s step-end 3, caretOut 0.4s ease 2.8s forwards; }
        @keyframes caretOut { to { opacity: 0; } }
        @keyframes caretBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

        :global(.note-item) { border-left: 2px solid transparent; padding-left: 6px; margin-left: -8px; transition: border-color 0.25s, transform 0.25s; }
        :global(.note-item:hover) { border-left-color: var(--accent); transform: translateX(4px); }
        :global(.note-item:hover) .note-no { color: var(--accent) !important; }

        .sig-mail { display: inline-block; transition: transform 0.2s; }
        .sig-mail:hover { animation: mailWiggle 0.4s ease; }
        @keyframes mailWiggle { 0%, 100% { transform: rotate(0); } 30% { transform: rotate(-3deg); } 70% { transform: rotate(3deg); } }
      `}</style>
    </div>
  );
}
