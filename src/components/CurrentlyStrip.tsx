import React from "react";
import { currently } from "@/lib/currently";

/**
 * "Currently" telemetry strip: a status page for a human.
 * Sits top-right, mirroring the hamburger on the left, answering
 * "is this person active?" at a glance.
 */
const CurrentlyStrip = () => {
  return (
    <div className="absolute right-5 top-5 z-20 hidden select-none items-center gap-4 border-2 border-black bg-white px-3 py-1.5 text-xs shadow-[3px_3px_0_0_rgba(0,0,0,1)] sm:flex">
      <span className="flex items-center gap-1.5">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-green)] opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-green)]" />
        </span>
        <span className="text-neutral-700">
          building <span className="font-bold">{currently.building}</span>
        </span>
      </span>
      <span className="text-neutral-700">
        learning <span className="font-bold text-[var(--accent-purple)]">{currently.learning}</span>
      </span>
      <span className="text-neutral-700">
        open to <span className="font-bold text-[var(--accent-orange)]">{currently.openTo}</span>
      </span>
    </div>
  );
};

export default CurrentlyStrip;
