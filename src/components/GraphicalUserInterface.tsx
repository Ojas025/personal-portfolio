"use client";

import React, { useState } from "react";
import AboutMe from "./AboutMe";

export enum section {
  ABOUT_ME = "about-me",
  PROJECTS = "projects",
  SKILLS = "skills",
  EXPERIENCE = "experience",
  CERTIFICATIONS = "certifications",
  ACHIEVEMENTS = "achievements",
}

function GraphicalUserInterface() {
  const [isInfo, setIsInfo] = useState<boolean>(true);

  return (
    <div className="flex text-black grid-bg relative h-full flex-col">
      <AboutMe
        name="Ojas Deshpande"
        subheading="AI ENGINEER"
        isInfo={isInfo}
        onToggleInfo={() => setIsInfo((prev) => !prev)}
      />
    </div>
  );
}

export default GraphicalUserInterface;
