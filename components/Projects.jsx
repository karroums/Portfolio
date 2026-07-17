"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import { projectFolders } from "@/content/site";
import { projectSlug } from "./slug";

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

// The README popup: a file preview window with the long write-up
// and themed link buttons.
function FileReadme({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fm-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — details`}
    >
      <motion.div
        className="fm-win"
        initial={{ scale: 0.92, y: 26, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.94, y: 16, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="fm-chrome mono">
          <span className="lights" aria-hidden="true"><i /><i /><i /></span>
          <span className="fm-path dim">~/projects/{fileName(item)} — README</span>
          <button type="button" className="fm-close mono" onClick={onClose} aria-label="close">✕</button>
        </div>

        <div className="fm-body">
          <p className="mono dim fm-meta">{item.year} / {item.kind}</p>
          <h3>{item.title}</h3>
          <p className="dim fm-blurb">{item.blurb}</p>
          <p className="mono amber fm-sec">◢ the longer version</p>
          <p className="dim fm-details">{item.details}</p>

          <div className="fm-tags">
            {item.tags.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>

          <div className="fm-links">
            {item.links?.map((l) => (
              <a key={l.href} className="btn" href={l.href} target="_blank" rel="noopener noreferrer">
                [ {l.label} ]
              </a>
            ))}
            <Link className="btn" href={`/projects/${projectSlug(item)}`}>
              [ get the expanded version ⛶ ]
            </Link>
          </div>
        </div>
      </motion.div>

      <style jsx>{`
        /* motion.* elements don't get styled-jsx scope classes — use :global */
        :global(#projects .fm-backdrop) {
          position: fixed; inset: 0; z-index: 100;
          background: color-mix(in srgb, var(--bg) 78%, transparent);
          backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center;
          padding: 20px;
        }
        :global(#projects .fm-win) {
          width: min(680px, 100%);
          max-height: 86vh; max-height: 86dvh;
          display: flex; flex-direction: column;
          background: var(--bg-soft);
          border: 1px solid var(--line);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6);
        }
        .fm-chrome {
          display: flex; align-items: center; gap: 14px;
          padding: 12px 16px;
          border-bottom: 1px solid var(--line);
          background: var(--panel);
          font-size: 12.5px;
        }
        .lights { display: flex; gap: 6px; }
        .lights i { width: 10px; height: 10px; border-radius: 50%; border: 1px solid var(--line); background: var(--bg); }
        .lights i:first-child { background: color-mix(in srgb, var(--accent) 60%, transparent); border-color: var(--accent); }
        .fm-path { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .fm-close {
          background: transparent; border: 1px solid var(--line); border-radius: 5px;
          color: var(--ink-dim); font-size: 12px; padding: 4px 9px;
          transition: border-color 0.2s, color 0.2s;
        }
        .fm-close:hover { border-color: var(--accent); color: var(--accent); }

        .fm-body { padding: 26px 28px 30px; overflow-y: auto; }
        .fm-meta { font-size: 11.5px; }
        .fm-body h3 { font-size: 24px; margin: 8px 0 10px; }
        .fm-blurb { font-size: 14px; line-height: 1.6; }
        .fm-sec { font-size: 11px; letter-spacing: 0.14em; margin: 20px 0 8px; }
        .fm-details { font-size: 14.5px; line-height: 1.7; }
        .fm-tags { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 18px; }
        .fm-links { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 22px; }

        @media (max-width: 480px) {
          .fm-body { padding: 18px 16px 22px; }
          .fm-body h3 { font-size: 20px; }
        }
      `}</style>
    </motion.div>
  );
}

export default function Projects() {
  const [openId, setOpenId] = useState(null);
  const [openFile, setOpenFile] = useState(null); // {folderId, index}
  const folder = projectFolders.find((f) => f.id === openId);
  const total = projectFolders.reduce((n, f) => n + f.items.length, 0);
  const fileItem = openFile ? projectFolders.find((f) => f.id === openFile.folderId)?.items[openFile.index] : null;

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
                {folder ? `${folder.items.length} file${folder.items.length === 1 ? "" : "s"} · click one to open` : `${projectFolders.length} dirs · ${total} files`}
              </span>
              <Link href="/projects" className="chrome-link mono">⛶ expanded index</Link>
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
                      {folder.items.map((p, i) => (
                        <motion.div
                          key={p.title}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.07, duration: 0.3 }}
                        >
                          <div
                            role="button"
                            tabIndex={0}
                            className="card file"
                            onClick={() => setOpenFile({ folderId: folder.id, index: i })}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setOpenFile({ folderId: folder.id, index: i });
                              }
                            }}
                          >
                            <p className="mono fname">
                              <span className="amber">▤</span> {fileName(p)}
                            </p>
                            <p className="mono dim fmeta">{p.year} / {p.kind}</p>
                            <h3>{p.title}</h3>
                            <p className="dim fblurb">{p.blurb}</p>
                            <div className="ftags">
                              {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                            </div>
                            <span className="factions">
                              <span className="fopen mono">open readme ▸</span>
                              <Link
                                className="fexp mono"
                                href={`/projects/${projectSlug(p)}`}
                                onClick={(e) => e.stopPropagation()}
                              >
                                get the expanded version ⛶
                              </Link>
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <AnimatePresence>
          {fileItem && <FileReadme item={fileItem} onClose={() => setOpenFile(null)} />}
        </AnimatePresence>

        <style jsx>{`
          .explorer { border: 1px solid var(--line); border-radius: 12px; overflow: hidden; background: color-mix(in srgb, var(--bg-soft) 80%, transparent); }
          .chrome { display: flex; align-items: center; gap: 14px; padding: 12px 16px; border-bottom: 1px solid var(--line); background: var(--panel); font-size: 12.5px; }
          .lights { display: flex; gap: 6px; }
          .lights i { width: 10px; height: 10px; border-radius: 50%; border: 1px solid var(--line); background: var(--bg); }
          .lights i:first-child { background: color-mix(in srgb, var(--accent) 60%, transparent); border-color: var(--accent); }
          .path { flex: 1; letter-spacing: 0.03em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .count { font-size: 11px; white-space: nowrap; }

          .body { padding: 28px; min-height: 300px; }

          /* motion.* / dynamic elements don't get styled-jsx scope classes — use :global */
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
          .file { display: flex; flex-direction: column; align-items: flex-start; height: 100%; width: 100%; text-align: left; cursor: pointer; }
          .fname { font-size: 12.5px; color: var(--accent-2); letter-spacing: 0.02em; }
          .fmeta { font-size: 11px; margin-top: 8px; }
          .file h3 { font-size: 19px; margin: 8px 0; }
          .fblurb { font-size: 14px; }
          .ftags { display: flex; gap: 6px; margin-top: 14px; flex-wrap: wrap; }
          .factions { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; flex-wrap: wrap; width: 100%; margin-top: 14px; }
          .fopen { font-size: 11px; letter-spacing: 0.1em; color: var(--accent); opacity: 0; transform: translateX(-4px); transition: opacity 0.2s, transform 0.2s; }
          .file:hover .fopen { opacity: 1; transform: translateX(0); }
          /* next/link renders a component — needs :global */
          :global(#projects .fexp) {
            font-size: 11px; letter-spacing: 0.08em;
            color: var(--ink-dim);
            border: 1px dashed var(--line);
            border-radius: 999px;
            padding: 4px 11px;
            white-space: nowrap;
            transition: border-color 0.2s, color 0.2s;
          }
          :global(#projects .fexp:hover) { border-color: var(--accent-2); color: var(--accent-2); }
          :global(#projects .chrome-link) {
            font-size: 11px; letter-spacing: 0.1em;
            color: var(--accent-2);
            border: 1px solid color-mix(in srgb, var(--accent-2) 40%, var(--line));
            border-radius: 6px;
            padding: 5px 12px;
            white-space: nowrap;
            transition: background 0.2s, color 0.2s;
          }
          :global(#projects .chrome-link:hover) { background: var(--accent-2); color: var(--bg); }

          @media (max-width: 700px) {
            .body { padding: 18px; }
            .count { display: none; }
          }

          /* no hover on touch — keep the readme hint visible */
          @media (hover: none) {
            .fopen { opacity: 1; transform: none; }
          }
        `}</style>
      </div>
    </section>
  );
}
