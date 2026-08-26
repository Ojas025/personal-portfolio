import React from "react";
import SelectionFrame from "./design/SelectionFrame";

type InfoSectionProps = {
  name: string;
  subheading: string;
}

/**
 * Identity block: title + subtitle only (no photo), each framed with the
 * displaced selection-frame primitive — orange for the title, blue for
 * the subtitle, tilted opposite ways for the disoriented look.
 *
 * Name steps down at sm/lg so it holds one line at every breakpoint instead of
 * wrapping to two, which was leaving the frame oversized against short text.
 */
const InfoSection = ({ name, subheading }: InfoSectionProps) => {
  return (
    <div className="flex flex-col gap-5 sm:gap-8">
      <SelectionFrame rotate={-1.2} color="orange">
        <p className="px-3 py-1.5 font-display text-2xl leading-none select-none sm:px-4 sm:py-2 sm:text-5xl lg:text-7xl">
          {name}
        </p>
      </SelectionFrame>

      <SelectionFrame rotate={0.8} color="blue">
        <p className="w-max px-3 py-1 font-display text-xl leading-tight text-gray-400 select-none sm:px-5 sm:py-2 sm:text-4xl">
          {"// " + subheading}
        </p>
      </SelectionFrame>
    </div>
  );
};

export default InfoSection;