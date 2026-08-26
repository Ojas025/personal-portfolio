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
 */
const InfoSection = ({ name, subheading }: InfoSectionProps) => {
  return (
    <div className="flex flex-col gap-10">
      <SelectionFrame rotate={-1.2} color="orange">
        <p className="min-w-[12ch] px-5 py-3 font-display text-8xl leading-none select-none sm:text-9xl">
          {name}
        </p>
      </SelectionFrame>

      <SelectionFrame rotate={0.8} color="blue">
        <p className="w-max px-5 py-2 font-display text-4xl leading-tight text-gray-400 select-none">
          {"// " + subheading}
        </p>
      </SelectionFrame>
    </div>
  );
};

export default InfoSection;
