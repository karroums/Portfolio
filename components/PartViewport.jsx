"use client";

// A CAD-viewport image frame: light shaded background with a faint iso
// grid, the SolidWorks origin triad, and the fake file extension badge.
// Shows entry.image if set, otherwise a wireframe part placeholder.
export default function PartViewport({ entry, ratio = "4 / 3" }) {
  return (
    <div className="vp" style={{ aspectRatio: ratio }}>
      {entry.image ? (
        <img src={entry.image} alt={entry.title} loading="lazy" />
      ) : (
        <svg className="ph" viewBox="0 0 200 150" aria-hidden="true">
          <g stroke="#4a7fb5" strokeWidth="1.5" fill="none" strokeLinejoin="round">
            {/* top face */}
            <path d="M100 34 L148 56 L100 78 L52 56 Z" fill="#e9f0f7" />
            {/* left + right faces */}
            <path d="M52 56 L52 96 L100 118 L100 78 Z" fill="#d4e0ec" />
            <path d="M148 56 L148 96 L100 118 L100 78 Z" fill="#c3d2e2" />
            {/* bore on the top face */}
            <ellipse cx="100" cy="56" rx="17" ry="8" fill="#dae5f0" />
            {/* hidden lines */}
            <path d="M83 56 L83 96 M117 56 L117 96 M100 64 L100 104" strokeDasharray="4 4" strokeWidth="1" opacity="0.6" />
            <ellipse cx="100" cy="96" rx="17" ry="8" strokeDasharray="4 4" strokeWidth="1" opacity="0.6" />
          </g>
          <text x="100" y="140" textAnchor="middle" fontSize="9.5" letterSpacing="1.5" fill="#6c85a3" fontFamily="var(--font-m)">
            {`${entry.slug.replace(/-/g, "_")}${entry.ext} — preview pending`.toUpperCase()}
          </text>
        </svg>
      )}

      {/* origin triad, bottom-left */}
      <svg className="triad" width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <line x1="6" y1="28" x2="6" y2="8" stroke="#4f9d4f" strokeWidth="1.6" />
        <path d="M6 4 L3.6 9 H8.4 Z" fill="#4f9d4f" />
        <line x1="6" y1="28" x2="26" y2="28" stroke="#c94b3f" strokeWidth="1.6" />
        <path d="M30 28 L25 25.6 V30.4 Z" fill="#c94b3f" />
        <line x1="6" y1="28" x2="18" y2="18" stroke="#3f6fc9" strokeWidth="1.6" />
        <path d="M21 15.5 L15.4 16.9 L19 21 Z" fill="#3f6fc9" />
      </svg>

      <span className="ext mono">{entry.ext}</span>

      <style jsx>{`
        .vp {
          position: relative;
          overflow: hidden;
          background:
            repeating-linear-gradient(30deg, rgba(58, 110, 165, 0.07) 0 1px, transparent 1px 24px),
            repeating-linear-gradient(150deg, rgba(58, 110, 165, 0.07) 0 1px, transparent 1px 24px),
            radial-gradient(130% 110% at 50% 0%, #f7f9fb 0%, #e2e8ef 55%, #c9d3de 100%);
        }
        .vp img {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .ph {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
          padding: 6%;
          transition: transform 0.4s ease;
        }
        .triad { position: absolute; left: 9px; bottom: 7px; opacity: 0.85; }
        .ext {
          position: absolute; top: 9px; right: 9px;
          font-size: 10px; letter-spacing: 0.08em;
          color: #eef3f8;
          background: rgba(20, 30, 44, 0.72);
          padding: 3px 9px;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
}
