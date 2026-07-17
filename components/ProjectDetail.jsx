"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import PartViewport from "./PartViewport";
import { catalog } from "./catalog";

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: d, duration: 0.6, ease: [0.21, 0.6, 0.35, 1] },
});

// One project, one page — /projects/<slug>. Everything comes from
// content/site.js via the shared catalog; edit the project there.
export default function ProjectDetail({ slug }) {
  const idx = catalog.findIndex((e) => e.slug === slug);
  const entry = catalog[idx];
  const prev = catalog[(idx - 1 + catalog.length) % catalog.length];
  const next = catalog[(idx + 1) % catalog.length];

  return (
    <main id="part">
      {/* slim header — same identity mark as the main nav */}
      <header className="bar">
        <Link href="/" className="mono brand">
          <span className="gear-spin amber">⚙</span> salwa<span className="dim">.sldprt</span>
        </Link>
        <span className="mono dim path">~/projects/{entry.slug.replace(/-/g, "_")}{entry.ext}</span>
        <Link href="/projects" className="mono back">◀ all parts</Link>
      </header>

      <section style={{ borderTop: "none", paddingTop: 56 }}>
        <div className="wrap narrow">
          <motion.div {...fade(0)}>
            <p className="sec-label">
              § part {String(idx + 1).padStart(2, "0")} of {catalog.length} · filed under {entry.folder}/
            </p>
            <h1 className="sec-title" style={{ marginBottom: 14 }}>{entry.title}</h1>
            <p className="mono dim meta">{entry.year} / {entry.kind}</p>
          </motion.div>

          <motion.div {...fade(0.12)} className="hero-vp">
            <PartViewport entry={entry} ratio="16 / 7" />
          </motion.div>

          <motion.div {...fade(0.2)}>
            <p className="lead">{entry.blurb}</p>

            <p className="mono amber sec-head">◢ the longer version</p>
            <p className="dim details">{entry.details}</p>

            <div className="tags">
              {entry.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>

            {entry.links?.length > 0 && (
              <div className="links">
                {entry.links.map((l) => (
                  <a key={l.href} className="btn" href={l.href} target="_blank" rel="noopener noreferrer">
                    [ {l.label} ]
                  </a>
                ))}
              </div>
            )}
          </motion.div>

          {/* prev / next — keep browsing the catalog */}
          <motion.div {...fade(0.28)} className="pn">
            <Link href={`/projects/${prev.slug}`} className="pn-card">
              <span className="mono dim pn-lab">◀ previous part</span>
              <span className="pn-title">{prev.title}</span>
            </Link>
            <Link href={`/projects/${next.slug}`} className="pn-card pn-next">
              <span className="mono dim pn-lab">next part ▶</span>
              <span className="pn-title">{next.title}</span>
            </Link>
          </motion.div>

          <p className="mono dim outro">
            // <Link href="/projects" className="amber">back to the full catalog</Link> ·{" "}
            <Link href="/#projects">back to the main sheet</Link>
          </p>
        </div>
      </section>

      <style jsx>{`
        /* NOTE: motion.* and next/link elements need :global() — styled-jsx
           only scopes plain DOM elements. */
        .bar {
          position: sticky; top: 0; z-index: 50;
          display: flex; align-items: center; gap: 18px;
          padding: 22px clamp(24px, 4vw, 56px);
          background: color-mix(in srgb, var(--bg) 85%, transparent);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--line);
        }
        :global(#part .brand) { font-size: 19px; white-space: nowrap; }
        .path { flex: 1; font-size: 12.5px; letter-spacing: 0.05em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        :global(#part .back) {
          font-size: 13px; padding: 8px 16px;
          border: 1px solid var(--line); border-radius: 6px;
          color: var(--ink-dim); white-space: nowrap;
          transition: border-color 0.2s, color 0.2s;
        }
        :global(#part .back:hover) { border-color: var(--accent); color: var(--accent); }

        .narrow { max-width: 940px; }
        .meta { font-size: 12.5px; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 26px; }

        :global(#part .hero-vp) {
          border: 1px solid var(--line);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
          margin-bottom: 30px;
        }

        .lead { font-size: clamp(16px, 1.9vw, 19px); line-height: 1.65; }
        .sec-head { font-size: 11px; letter-spacing: 0.14em; margin: 26px 0 10px; }
        .details { font-size: 15px; line-height: 1.75; }
        .tags { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 22px; }
        .links { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 24px; }

        :global(#part .pn) {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin-top: 44px;
        }
        :global(#part .pn-card) {
          display: flex; flex-direction: column; gap: 5px;
          border: 1px solid var(--line);
          border-radius: 10px;
          padding: 16px 20px;
          background: var(--panel);
          transition: border-color 0.2s, transform 0.2s;
        }
        :global(#part .pn-card:hover) { border-color: var(--accent-2); transform: translateY(-3px); }
        :global(#part .pn-next) { text-align: right; align-items: flex-end; }
        .pn-lab { font-size: 10.5px; letter-spacing: 0.14em; }
        .pn-title { font-weight: 600; font-size: 15.5px; line-height: 1.3; }

        :global(#part .outro) { margin-top: 36px; font-size: 12.5px; }

        @media (max-width: 700px) {
          .path { display: none; }
          :global(#part .pn) { grid-template-columns: 1fr; }
          /* 16/7 gets too short at phone width — inline style needs the override */
          :global(#part .hero-vp .vp) { aspect-ratio: 4 / 3 !important; }
        }

        @media (max-width: 480px) {
          .bar { padding: 14px 16px; gap: 12px; }
          :global(#part .brand) { font-size: 16px; }
          :global(#part .back) { font-size: 11.5px; padding: 7px 12px; }
        }
      `}</style>
    </main>
  );
}
