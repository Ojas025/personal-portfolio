"use client";

import { displayString } from "@/lib/utils";
import React, {
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import Navbar from "./Navbar";
import Toolbar from "./Toolbar";
import Projects from "./Projects";
import Skills from "./Skills";
import Achievements from "./Achievements";
import Experience from "./Experience";
import CommandPallete from "./CommandPallete";
import AboutMe from "./AboutMe";

interface GUIProps {
  setView: Dispatch<SetStateAction<"cli" | "gui">>;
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

function GraphicalUserInterface({ setView, darkMode, toggleDarkMode }: GUIProps) {
  
  const [name, setName] = useState<string>("");
  const [subheading, setSubHeading] = useState<string>("");
  const [currentSection, setCurrentSection] = useState<section>(section.ABOUT_ME);
  const [commandPallete, setCommandPallete] = useState<boolean>(false);
  
  useEffect(() => {
  
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.ctrlKey && e.key === "k"){
          e.preventDefault();
          setCommandPallete(prev => !prev);
        }

        if (commandPallete && e.key === "Escape") {
          e.preventDefault();
          setCommandPallete(false);
        }
      }
  
      document.addEventListener("keydown",handleKeyDown);
  
      return () => removeEventListener("keydown", handleKeyDown);
    });

  useEffect(() => {
    displayString(setName, "Ojas Deshpande", 80).then(() => displayString(setSubHeading, "AI Engineer", 50));    
  }, []);

  return (
    <div className="flex text-black dark:bg-black/80 grid-bg relative h-full flex-col">
      {/* <Navbar currentSection={currentSection} setCurrentSection={setCurrentSection} /> */}
{/* 
      <div className="flex flex-col w-full h-screen bg-grid overflow-y-auto">
      {currentSection === section.ABOUT_ME && <AboutMe name={name} subheading={subheading} /> }
      {currentSection === section.PROJECTS && <Projects /> }
      {currentSection === section.SKILLS && <Skills /> }
      {currentSection === section.ACHIEVEMENTS && <Achievements /> }
      {currentSection === section.EXPERIENCE && <Experience /> }
      </div> */}

      <AboutMe name={name} subheading={subheading} />        

      {commandPallete && <CommandPallete setCommandPallete={setCommandPallete} setCurrentSection={setCurrentSection}  />}

      <Toolbar darkMode={darkMode} setCommandPallete={setCommandPallete} toggleDarkMode={toggleDarkMode} setView={setView} />
    </div> 
  );
}

export default GraphicalUserInterface;
