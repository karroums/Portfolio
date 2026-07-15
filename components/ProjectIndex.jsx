"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { projectFolders } from "@/content/site";
import { projectSlug } from "./slug";

// /projects — the expanded index. Every project from every folder in
// content/site.js, flattened into one filterable grid. Add items to
// projectFolders (or add whole new folders) and they show up here
// automatically — nothing on this page is hand-listed.
export default function ProjectIndex() {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null); // slug of the expanded card

  const entries = useMemo(
    () =>
      projectFolders.flatMap((f) =>
        f.items.map((item) => ({ ...item, folder: f.label, folderId: f.id, slug: projectSlug(item) }))
      ),
    []
  );

  // deep links: /projects#some-slug expands + scrolls to that card
  useEffect(() => {
    const slug = decodeURIComponent(window.location.hash.slice(1));
    if (!slug) return;
    const entry = entries.find((e) => e.slug === slug);
    if (!entry) return;
    setOpen(slug);
    requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView({ block: "center" }));
  }, [entries]);

  const shown = filter === "all" ? entries : entries.filter((e) => e.folderId === filter);
  const toggle = (slug) => setOpen((s) => (s === slug ? null : slug));

  return (
    <main id="index">
      {/* slim header — same identity mark as the main nav */}
      <header className="bar">
        <Link href="/" className="mono brand">
          <span className="gear-spin amber">⚙</span> salwa<span className="dim">.sldprt</span>
        </Link>
        <span className="mono dim path">~/projects — expanded index</span>
        <Link href="/#projects" className="mono back">◀ back to the drawing sheet</Link>
      </header>

      <section style={{ borderTop: "none", paddingTop: 64 }}>
        <div className="wrap">
          <p className="sec-label">§ all of it / no formalities</p>
          <h2 className="sec-title">every project.</h2>
          <p className="sec-note">
            ◢ the unabridged register — {entries.length} entries and counting. click any card for the longer version.
          </p>

          {/* drawing-register strip */}
          <div className="register mono dim">
            <span>DWG REGISTER · AD-ASTRA-01</span>
            <span>{entries.length} ENTRIES</span>
            <span>REV A · SHEET ∞</span>
          </div>

          {/* folder filters */}
          <div className="filters mono" role="tablist" aria-label="filter projects by folder">
            <button
              type="button"
              className={`filter ${filter === "all" ? "on" : ""}`}
              onClick={() => setFilter("all")}
            >
              all <b>{entries.length}</b>
            </button>
            {projectFolders.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter ${filter === f.id ? "on" : ""}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}/ <b>{f.items.length}</b>
              </button>
            ))}
          </div>

          <motion.div layout className="grid">
            <AnimatePresence mode="popLayout">
              {shown.map((e, i) => {
                const isOpen = open === e.slug;
                return (
                  <motion.article
                    layout
                    key={e.slug}
                    id={e.slug}
                    className={`entry ${isOpen ? "is-open" : ""}`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ delay: i * 0.04, duration: 0.3 }}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onClick={() => toggle(e.slug)}
                    onKeyDown={(ev) => {
                      if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        toggle(e.slug);
                      }
                    }}
                  >
                    <div className="e-head mono">
                      <span className="fname"><span className="amber">▤</span> {e.slug.replace(/-/g, "_")}{e.ext}</span>
                      <span className="folder dim">{e.folder}/</span>
                    </div>
                    <p className="mono dim e-meta">{e.year} / {e.kind}</p>
                    <h3>{e.title}</h3>
                    <p className="dim e-blurb">{e.blurb}</p>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          className="e-more"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.21, 0.6, 0.35, 1] }}
                        >
                          <p className="mono amber e-sec">◢ the longer version</p>
                          <p className="dim e-details">{e.details}</p>
                          {e.links?.length > 0 && (
                            <div className="e-links">
                              {e.links.map((l) => (
                                <a
                                  key={l.href}
                                  className="btn"
                                  href={l.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(ev) => ev.stopPropagation()}
                                >
                                  [ {l.label} ]
                                </a>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="e-foot">
                      <div className="e-tags">
                        {e.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                      </div>
                      <span className="mono e-toggle">{isOpen ? "collapse ▴" : "expand ▾"}</span>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <p className="mono dim outro">
            // end of register — more entries get filed here as they ship.{" "}
            <Link href="/#projects" className="amber">back to the main sheet ◀</Link>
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
        :global(#index .brand) { font-size: 19px; }
        .path { flex: 1; font-size: 12.5px; letter-spacing: 0.05em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        :global(#index .back) {
          font-size: 13px; padding: 8px 16px;
          border: 1px solid var(--line); border-radius: 6px;
          color: var(--ink-dim); white-space: nowrap;
          transition: border-color 0.2s, color 0.2s;
        }
        :global(#index .back:hover) { border-color: var(--accent); color: var(--accent); }

        .register {
          display: flex; justify-content: space-between; gap: 14px; flex-wrap: wrap;
          border: 1px solid var(--line);
          border-bottom: none;
          padding: 10px 18px;
          font-size: 11px; letter-spacing: 0.16em;
          background: color-mix(in srgb, var(--panel) 70%, transparent);
        }

        .filters {
          display: flex; gap: 10px; flex-wrap: wrap;
          border: 1px solid var(--line);
          padding: 14px 18px;
          margin-bottom: 26px;
          background: color-mix(in srgb, var(--bg-soft) 80%, transparent);
        }
        .filter {
          background: transparent;
          border: 1px dashed var(--line);
          border-radius: 999px;
          color: var(--ink-dim);
          font-size: 12.5px;
          padding: 7px 15px;
          letter-spacing: 0.04em;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .filter b { color: var(--accent-2); font-weight: 400; margin-left: 5px; }
        .filter:hover { border-color: var(--accent); color: var(--ink); }
        .filter.on { border-style: solid; border-color: var(--accent); color: var(--accent); background: color-mix(in srgb, var(--accent) 8%, transparent); }
        .filter.on b { color: var(--accent); }

        :global(#index .grid) {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
          gap: 16px;
          align-items: start;
        }
        :global(#index .entry) {
          display: flex; flex-direction: column;
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 10px;
          padding: 22px 22px 18px;
          cursor: pointer;
          scroll-margin-top: 110px;
          transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
        }
        :global(#index .entry:hover) { border-color: var(--accent); transform: translateY(-3px); }
        :global(#index .entry.is-open) {
          border-color: var(--accent);
          box-shadow: 0 0 0 1px var(--accent), 0 18px 50px rgba(0, 0, 0, 0.4);
        }
        .e-head { display: flex; justify-content: space-between; gap: 10px; align-items: baseline; }
        .fname { font-size: 12.5px; color: var(--accent-2); letter-spacing: 0.02em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .folder { font-size: 11px; white-space: nowrap; }
        .e-meta { font-size: 11px; margin-top: 9px; }
        :global(#index .entry h3) { font-size: 19px; margin: 8px 0; }
        .e-blurb { font-size: 14px; }

        :global(#index .e-more) { overflow: hidden; }
        .e-sec { font-size: 11px; letter-spacing: 0.14em; margin: 16px 0 7px; }
        .e-details { font-size: 14px; line-height: 1.7; }
        .e-links { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px; }

        .e-foot { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; margin-top: 16px; }
        .e-tags { display: flex; gap: 6px; flex-wrap: wrap; }
        .e-toggle { font-size: 11px; letter-spacing: 0.1em; color: var(--accent); white-space: nowrap; }

        :global(#index .outro) { margin-top: 40px; font-size: 12.5px; }

        @media (max-width: 700px) {
          .path { display: none; }
          :global(#index .grid) { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}
