import React from "react";
import { currently } from "@/lib/currently";

/**
 * "NOW" status box: a status page for a human.
 * Titled card with a pulsing live dot and one row per activity.
 * Rows stack vertically so the box stays responsive on narrow screens.
 */
const CurrentlyStrip = () => {
  const rows = [
    { label: "building", value: currently.building, valueClass: "font-bold" },
    { label: "learning", value: currently.learning, valueClass: "font-bold text-[var(--accent-purple)]" },
    { label: "open to", value: currently.openTo, valueClass: "font-bold text-[var(--accent-orange)]" },
  ];

  return (
    <div className="absolute right-5 top-5 z-20 w-max max-w-[calc(100vw-2.5rem)] select-none border-2 border-black bg-white shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
      {/* Header: NOW + pulsing live dot */}
      <div className="flex items-center gap-2 border-b-2 border-black px-3 py-1.5">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-green)] opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-green)]" />
        </span>
        <span className="text-xs font-black tracking-widest">NOW</span>
      </div>

      {/* One row per activity */}
      <div className="flex flex-col gap-1 px-3 py-2">
        {rows.map((row) => (
          <p key={row.label} className="flex flex-wrap items-baseline gap-x-2 text-xs">
            <span className="text-neutral-500">{row.label}</span>
            <span className={row.valueClass}>{row.value}</span>
          </p>
        ))}
      </div>
    </div>
  );
};

export default CurrentlyStrip;
