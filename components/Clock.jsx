"use client";
import { useEffect, useState } from "react";
import { presence } from "@/content/site";

// Live local clock + availability dot. All config lives in `presence` (content/site.js).
function readClock() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: presence.timezone,
    hour12: false,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date());

  const get = (t) => parts.find((p) => p.type === t)?.value ?? "";
  const hour = parseInt(get("hour"), 10);
  const minute = get("minute");
  const dayIdx = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));

  const open =
    presence.availableDays.includes(dayIdx) &&
    hour >= presence.availableFrom &&
    hour < presence.availableTo;

  const period = hour < 12 ? "AM" : "PM";
  const h12 = hour % 12 === 0 ? 12 : hour % 12;

  return { time: `${h12}:${minute} ${period}`, open };
}

export default function Clock() {
  const [state, setState] = useState(null);

  // Render nothing until mounted to avoid SSR/timezone hydration mismatch.
  useEffect(() => {
    const tick = () => setState(readClock());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const label = state?.open ? presence.statusOpen : presence.statusClosed;

  return (
    <div className={`clock mono ${state ? "" : "ghost"}`}>
      {state && (
        <>
          <span className="dim loc">{presence.location}</span>
          <span className="dim loc">·</span>
          <span className="amber">{state.time}</span>
          <span className="dim stat">·</span>
          <span className="avail stat">
            <span
              className="avail-dot"
              style={{
                background: state.open ? "#4ade80" : "var(--ink-dim)",
                boxShadow: state.open ? "0 0 8px #4ade80" : "none",
              }}
            />
            <span className="dim">{label}</span>
          </span>
        </>
      )}

      <style jsx>{`
        .clock { display: flex; align-items: center; gap: 10px; font-size: 15px; white-space: nowrap; min-width: 0; }
        .clock.ghost { min-width: 260px; height: 22px; }
        .avail { display: flex; align-items: center; gap: 7px; min-width: 0; }
        .avail .dim { overflow: hidden; text-overflow: ellipsis; }
        .avail-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }

        @media (max-width: 760px) {
          .clock { font-size: 13px; gap: 8px; }
          .clock.ghost { min-width: 150px; }
          .loc { display: none; }
        }
        @media (max-width: 480px) {
          .clock.ghost { min-width: 70px; }
          .stat { display: none; }
        }
      `}</style>
    </div>
  );
}
