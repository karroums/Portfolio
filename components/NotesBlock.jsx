"use client";
import { motion } from "framer-motion";

// Blueprint-style "NOTES" panel — numbered spec-sheet callouts that
// stagger in and light up on hover.
export default function NotesBlock({ items }) {
  return (
    <div>
      <div className="mono amber" style={{ fontSize: 13, letterSpacing: "0.16em", borderBottom: "1px solid var(--line)", paddingBottom: 6, marginBottom: 18 }}>
        NOTES
      </div>

      <ul style={{ listStyle: "none", margin: "6px 0 0", padding: 0 }}>
        {items.map(([label, text], i) => (
          <motion.li
            key={label}
            className="note-item"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.1 + i * 0.09, duration: 0.4 }}
            style={{ display: "flex", gap: 13, marginBottom: 15 }}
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

      <style jsx>{`
        :global(.note-item) { border-left: 2px solid transparent; padding-left: 6px; margin-left: -8px; transition: border-color 0.25s, transform 0.25s; }
        :global(.note-item:hover) { border-left-color: var(--accent); transform: translateX(4px); }
        :global(.note-item:hover) .note-no { color: var(--accent) !important; }
      `}</style>
    </div>
  );
}
