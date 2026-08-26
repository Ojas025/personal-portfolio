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
    <div className="relative z-20 mt-6 w-full select-none border-2 border-black bg-white shadow-[4px_4px_0_0_rgba(0,0,0,1)] sm:absolute sm:right-5 sm:top-5 sm:mt-0 sm:w-max sm:max-w-[calc(100vw-2.5rem)]">
      {/* Header: NOW + pulsing live dot */}
      <div className="flex items-center gap-2 border-b-2 border-black px-3 py-1.5 sm:gap-2.5 sm:px-4 sm:py-2">
        <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-green)] opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-green)] sm:h-3 sm:w-3" />
        </span>
        <span className="text-xs font-black tracking-widest sm:text-sm">NOW</span>
      </div>

      {/* One row per activity */}
      <div className="flex flex-col gap-1 px-3 py-2 sm:gap-1.5 sm:px-4 sm:py-3">
        {rows.map((row) => (
          <p key={row.label} className="flex flex-wrap items-baseline gap-x-2 text-xs sm:gap-x-2.5 sm:text-sm">
            <span className="text-neutral-500">{row.label}</span>
            <span className={row.valueClass}>{row.value}</span>
          </p>
        ))}
      </div>
    </div>
  );
};

export default CurrentlyStrip;
