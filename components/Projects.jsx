"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import { projectFolders } from "@/content/site";

function FolderIcon({ open }) {
  return (
    <svg width="74" height="58" viewBox="0 0 74 58" fill="none" aria-hidden="true">
      {/* back panel */}
      <path
        d="M3 10 a4 4 0 0 1 4 -4 h18 l6 6 h33 a4 4 0 0 1 4 4 v34 a4 4 0 0 1 -4 4 H7 a4 4 0 0 1 -4 -4 Z"
        fill="color-mix(in srgb, var(--accent) 14%, transparent)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      {/* front flap — lifts when open */}
      <path
        d={open ? "M10 22 h58 a3 3 0 0 1 3 3 l-6 26 a4 4 0 0 1 -4 3 H7 a3 3 0 0 1 -3 -3 l3 -26 a3 3 0 0 1 3 -3 Z" : "M6 20 h62 a3 3 0 0 1 3 3 v28 a3 3 0 0 1 -3 3 H7 a3 3 0 0 1 -3 -3 V23 a3 3 0 0 1 2 -3 Z"}
        fill="color-mix(in srgb, var(--accent) 26%, var(--panel))"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function fileName(item) {
  return item.title.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") + item.ext;
}

export default function Projects() {
  const [openId, setOpenId] = useState(null);
  const folder = projectFolders.find((f) => f.id === openId);
  const total = projectFolders.reduce((n, f) => n + f.items.length, 0);

  return (
    <section id="projects">
      <div className="wrap">
        <Reveal>
          <p className="sec-label">§ 04 / things i make</p>
          <h2 className="sec-title">projects.</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="explorer">
            {/* window chrome */}
            <div className="chrome mono">
              <span className="lights" aria-hidden="true">
                <i /><i /><i />
              </span>
              <span className="path dim">
                salwa@portfolio:~/projects{folder ? `/${folder.label}` : ""}
              </span>
              <span className="count dim">
                {folder ? `${folder.items.length} file${folder.items.length === 1 ? "" : "s"}` : `${projectFolders.length} dirs · ${total} files`}
              </span>
            </div>

            <div className="body">
              <AnimatePresence mode="wait">
                {!folder ? (
                  <motion.div
                    key="folders"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="folder-grid"
                  >
                    {projectFolders.map((f) => (
                      <button key={f.id} type="button" className="folder" onClick={() => setOpenId(f.id)}>
                        <FolderIcon open={false} />
                        <span className="f-label mono">{f.label}/</span>
                        <span className="f-note dim">{f.note}</span>
                        <span className="f-count mono dim">{f.items.length} item{f.items.length === 1 ? "" : "s"}</span>
                      </button>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key={folder.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <button type="button" className="up mono" onClick={() => setOpenId(null)}>
                      <span className="amber">◀</span> ../ <span className="dim">back to all folders</span>
                    </button>

                    <div className="file-grid">
                      {folder.items.map((p, i) => {
                        const external = p.href && p.href.startsWith("http");
                        const isLink = p.href && p.href !== "#";
                        const Tag = isLink ? "a" : "div";
                        const linkProps = external
                          ? { href: p.href, target: "_blank", rel: "noopener noreferrer" }
                          : isLink
                          ? { href: p.href }
                          : {};
                        return (
                          <motion.div
                            key={p.title}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.07, duration: 0.3 }}
                          >
                            <Tag {...linkProps} className="card file" style={{ display: "block", height: "100%" }}>
                              <p className="mono fname">
                                <span className="amber">▤</span> {fileName(p)} {external && <span className="amber">↗</span>}
                              </p>
                              <p className="mono dim fmeta">{p.year} / {p.kind}</p>
                              <h3>{p.title}</h3>
                              <p className="dim fblurb">{p.blurb}</p>
                              <div className="ftags">
                                {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                              </div>
                            </Tag>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <style jsx>{`
          .explorer { border: 1px solid var(--line); border-radius: 12px; overflow: hidden; background: color-mix(in srgb, var(--bg-soft) 80%, transparent); }
          .chrome { display: flex; align-items: center; gap: 14px; padding: 12px 16px; border-bottom: 1px solid var(--line); background: var(--panel); font-size: 12.5px; }
          .lights { display: flex; gap: 6px; }
          .lights i { width: 10px; height: 10px; border-radius: 50%; border: 1px solid var(--line); background: var(--bg); }
          .lights i:first-child { background: color-mix(in srgb, var(--accent) 60%, transparent); border-color: var(--accent); }
          .path { flex: 1; letter-spacing: 0.03em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .count { font-size: 11px; white-space: nowrap; }

          .body { padding: 28px; min-height: 300px; }

          /* motion.* / dynamic Tag elements don't get styled-jsx scope classes — use :global */
          :global(#projects .folder-grid) { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 18px; }
          .folder {
            display: flex; flex-direction: column; align-items: flex-start; gap: 6px;
            background: transparent; border: 1px dashed var(--line); border-radius: 10px;
            padding: 22px; text-align: left; color: var(--ink);
            transition: border-color 0.2s, background 0.2s, transform 0.2s;
          }
          .folder:hover { border-color: var(--accent); border-style: solid; background: color-mix(in srgb, var(--accent) 5%, transparent); transform: translateY(-3px); }
          .f-label { font-size: 15px; color: var(--accent); margin-top: 8px; }
          .f-note { font-size: 13px; }
          .f-count { font-size: 11px; margin-top: 4px; }

          .up { display: inline-flex; gap: 8px; align-items: baseline; background: transparent; border: 1px solid var(--line); border-radius: 6px; padding: 8px 14px; font-size: 13px; color: var(--ink); margin-bottom: 22px; transition: border-color 0.2s; }
          .up:hover { border-color: var(--accent); }

          .file-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
          .fname { font-size: 12.5px; color: var(--accent-2); letter-spacing: 0.02em; }
          .fmeta { font-size: 11px; margin-top: 8px; }
          :global(#projects .file h3) { font-size: 19px; margin: 8px 0; }
          .fblurb { font-size: 14px; }
          .ftags { display: flex; gap: 6px; margin-top: 14px; flex-wrap: wrap; }

          @media (max-width: 700px) {
            .body { padding: 18px; }
            .count { display: none; }
          }
        `}</style>
      </div>
    </section>
  );
}
