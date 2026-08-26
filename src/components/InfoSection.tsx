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
        <p className="min-w-[12ch] px-5 py-3 text-8xl font-black leading-none tracking-tight select-none sm:text-9xl">
          {name}
        </p>
      </SelectionFrame>

      <SelectionFrame rotate={0.8} color="blue">
        <p className="w-max px-5 py-2 text-4xl font-bold tracking-tight text-gray-600 select-none">
          {"// " + subheading}
        </p>
      </SelectionFrame>
    </div>
  );
};

export default InfoSection;
