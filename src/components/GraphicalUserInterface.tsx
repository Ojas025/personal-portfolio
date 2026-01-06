"use client";

import { displayString } from "@/lib/utils";
import React, {
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import Info from "./Info";
import Navbar from "./Navbar";
import Toolbar from "./Toolbar";
import Projects from "./Projects";
import Skills from "./Skills";
import Achievements from "./Achievements";
import Experience from "./Experience";
import ContactMe from "./ContactMe";

interface GUIProps {
  setView: Dispatch<SetStateAction<"cli" | "gui">>;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export enum section {
  HOME = "home",
  PROJECTS = "projects",
  SKILLS = "skills",
  EXPERIENCE = "experience",
  CERTIFICATIONS = "certifications",
  ACHIEVEMENTS = "achievements",
  CONTACT_ME = "contact-me"
}

function GraphicalUserInterface({ setView, darkMode, toggleDarkMode }: GUIProps) {
  
  const [name, setName] = useState<string>("");
  const [subheading, setSubHeading] = useState<string>("");
  const [currentSection, setCurrentSection] = useState<section>(section.HOME);

  useEffect(() => {
    displayString(setName, "Ojas Deshpande", 80).then(() => displayString(setSubHeading, "AI/ML Developer", 50));    
  }, []);

  return (
    <div className="flex text-black grid-bg relative h-screen flex-col">
      <Navbar currentSection={currentSection} setCurrentSection={setCurrentSection} />

      
      {currentSection === section.HOME && <Info name={name} subheading={subheading} /> }
      {currentSection === section.PROJECTS && <Projects /> }
      {currentSection === section.SKILLS && <Skills /> }
      {currentSection === section.ACHIEVEMENTS && <Achievements /> }
      {currentSection === section.EXPERIENCE && <Experience /> }
      {currentSection === section.CONTACT_ME && <ContactMe /> }

      <Toolbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} setView={setView} />
    </div> 
  );
}

export default GraphicalUserInterface;
