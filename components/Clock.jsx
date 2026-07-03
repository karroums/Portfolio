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

  useEffect(() => {
    const tick = () => setState(readClock());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Render nothing until mounted to avoid SSR/timezone hydration mismatch.
  if (!state) return <div className="mono" style={{ minWidth: 260, height: 22 }} />;

  const label = state.open ? presence.statusOpen : presence.statusClosed;

  return (
    <div className="mono" style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, whiteSpace: "nowrap" }}>
      <span className="dim">{presence.location}</span>
      <span className="dim">·</span>
      <span className="amber">{state.time}</span>
      <span className="dim">·</span>
      <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: state.open ? "#4ade80" : "var(--ink-dim)",
            boxShadow: state.open ? "0 0 8px #4ade80" : "none",
          }}
        />
        <span className="dim">{label}</span>
      </span>
    </div>
  );
}
