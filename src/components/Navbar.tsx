"use client";

import { Dispatch, SetStateAction } from "react";
import { section } from "./GraphicalUserInterface";

type NavbarProps = {
  currentSection: section;
  setCurrentSection: Dispatch<SetStateAction<section>>;
};

const Navbar = ({ currentSection, setCurrentSection }: NavbarProps) => {
  const items = [
    { id: 0, name: "About Me", section: section.ABOUT_ME },
    { id: 1, name: "Projects", section: section.PROJECTS },
    { id: 2, name: "Experience", section: section.EXPERIENCE },
    { id: 3, name: "Skills", section: section.SKILLS },
    { id: 4, name: "Achievements", section: section.ACHIEVEMENTS },
  ];

  return (
    <div className="w-full border h-13 z-50">
      <ul className="flex justify-around font-sans border-2 shadow-lg bg-white">
        {items.map((item) => (
          <div key={item.id} onClick={() => setCurrentSection(item.section)} className={`${currentSection === item.section ? "bg-pink-100/80" : ""} border-1 relative border-t-0 p-3 w-full h-full cursor-pointer duration-300 text-center`}>
              {item.name}
              <span className='absolute'></span>
          </div>
        ))}
      </ul>
    </div>
  );
};

export default Navbar;
