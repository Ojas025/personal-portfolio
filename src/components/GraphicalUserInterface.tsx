"use client";

import { displayString } from "@/lib/utils";
import React, { useEffect, useState } from "react";
import AboutMe from "./AboutMe";

interface GUIProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export enum section {
  ABOUT_ME = "about-me",
  PROJECTS = "projects",
  SKILLS = "skills",
  EXPERIENCE = "experience",
  CERTIFICATIONS = "certifications",
  ACHIEVEMENTS = "achievements",
}

function GraphicalUserInterface({ toggleDarkMode }: GUIProps) {
  const [name, setName] = useState<string>("");
  const [subheading, setSubHeading] = useState<string>("");

  useEffect(() => {
    displayString(setName, "Ojas Deshpande", 80).then(() =>
      displayString(setSubHeading, "AI Engineer", 50),
    );
  }, []);

  return (
    <div className="flex text-black dark:bg-black/80 grid-bg relative h-full flex-col">
      <AboutMe name={name} subheading={subheading} onToggleTheme={toggleDarkMode} />
    </div>
  );
}

export default GraphicalUserInterface;
