"use client";

import { displayString } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import React, {
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import { PopUpButton } from "./PopUpButton";

interface GUIProps {
  setView: Dispatch<SetStateAction<"cli" | "gui">>;
}

function GraphicalUserInterface({ setView }: GUIProps) {
  
  const [name, setName] = useState<string>("");
  const [subheading, setSubHeading] = useState<string>("");

  useEffect(() => {
    displayString(setName, "Ojas Deshpande", 80).then(() => displayString(setSubHeading, "Third Year Computer Engineering Student", 50));    
  }, []);

  return (
    <div className="flex relative text-black w-full h-full p-4 flex-col items-center gap-12 select-none">
      
      {/* Header */}
      <div className="border border-red-500 flex w-max items-center h-[35vh] justify-center px-12 gap-8 select-none pointer-events-none">
        <Image
          className="rounded-full border-2 border-black shadow-md shadow-black"
          src="/profile.png"
          alt="profile image"
          width={175}
          height={175}
          priority
        />

        <div className="flex border border-red-500 flex-col justify-center text-start space-y-1">
          <p className="text-5xl font-bold font-sans min-w-[12ch]">
            {name}
          </p>
          <p className="text-sm font-semibold text-gray-800 font-sans">{subheading}</p>
        </div>
      </div>

      <div className="text-6xl gap-8 border border-red-500 text-center font-semibold flex flex-col p-4">
        <Link href={"/about"}><PopUpButton>About Me</PopUpButton></Link>
        <Link href={"/projects"}><PopUpButton variant={'ghost'}>Projects</PopUpButton></Link>
        <Link href={"/contact"}><PopUpButton variant={'danger'}>Contact</PopUpButton></Link>
      </div>

    </div>
  );
}

export default GraphicalUserInterface;
