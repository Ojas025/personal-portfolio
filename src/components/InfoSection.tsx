import React from "react";
import SelectionFrame from "./design/SelectionFrame";

type InfoSectionProps = {
  name: string;
  subheading: string;
}

const InfoSection = ({ name, subheading }: InfoSectionProps) => {
  return (
    <div className="flex flex-col gap-5 sm:gap-8 xl:flex-row xl:items-start xl:gap-32">
      <div className="flex shrink-0 flex-col gap-5 sm:gap-8">
        <SelectionFrame rotate={-1.2} color="orange">
          <p className="px-3 py-1.5 font-display text-2xl leading-none select-none sm:px-4 sm:py-2 sm:text-5xl lg:text-6xl xl:text-7xl">
            {name}
          </p>
        </SelectionFrame>

        <SelectionFrame rotate={0.8} color="blue">
          <p className="w-max px-3 py-1 font-display text-xl leading-tight text-gray-400 select-none sm:px-5 sm:py-2 sm:text-4xl">
            <span aria-hidden="true">{"//"}</span> {subheading}
          </p>
        </SelectionFrame>
      </div>

      <aside aria-label="Current status" className="w-full min-w-0 max-w-sm border-2 border-black bg-white/80 p-2.5 shadow-[2px_2px_0_0_rgba(0,0,0,0.12)] sm:p-3 xl:mt-1 xl:ml-auto xl:w-[20rem] xl:flex-none">
        <div className="flex items-center gap-2 border-b border-black pb-2 font-mono text-[10px] leading-none sm:text-xs">
          <span className="font-bold">CURRENTLY</span>
          <span className="text-neutral-500">{"// status.env"}</span>
          <span className="ml-auto flex items-center gap-1 text-[10px] text-[var(--accent-green)] sm:text-xs"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />LIVE</span>
        </div>
        <dl className="mt-2 space-y-1.5 font-sans text-[11px] leading-snug text-neutral-800 sm:text-xs">
          <div className="flex items-start gap-2"><dt className="shrink-0 rounded-sm bg-[color-mix(in_srgb,var(--accent-purple)_18%,white)] px-1.5 py-0.5 font-mono text-[10px] text-purple-900">[studying]</dt><dd>System design &amp; Kubernetes</dd></div>
          <div className="flex items-start gap-2"><dt className="shrink-0 rounded-sm bg-[color-mix(in_srgb,var(--accent-blue)_18%,white)] px-1.5 py-0.5 font-mono text-[10px] text-blue-900">[building]</dt><dd>vouch.ai</dd></div>
          <div className="flex items-start gap-2"><dt className="shrink-0 rounded-sm bg-[color-mix(in_srgb,var(--accent-orange)_18%,white)] px-1.5 py-0.5 font-mono text-[10px] text-orange-900">[fav_model]</dt><dd>Qwen4 35B A3B</dd></div>
          <div className="flex items-start gap-2"><dt className="shrink-0 rounded-sm bg-[color-mix(in_srgb,var(--accent-green)_18%,white)] px-1.5 py-0.5 font-mono text-[10px] text-green-900">[status]</dt><dd>Open to AI &amp; ML positions/internships</dd></div>
        </dl>
      </aside>
    </div>
  );
};

export default InfoSection;
