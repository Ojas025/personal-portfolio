"use client";

import { displayString } from "@/lib/utils";
import React, { useEffect, useState } from "react";
import AboutMe from "./AboutMe";
import CommandPanel, { type PanelAction } from "./harness/CommandPanel";

interface GUIProps {
  setView: React.Dispatch<React.SetStateAction<"cli" | "gui">>;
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
  const [isInfo, setIsInfo] = useState<boolean>(true);
  const [panelOpen, setPanelOpen] = useState<boolean>(false);

  useEffect(() => {
    displayString(setName, "Ojas Deshpande", 80).then(() =>
      displayString(setSubHeading, "AI Engineer", 50),
    );
  }, []);

  // Ctrl+P toggles the command panel (replaces the old Ctrl+K palette).
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key.toLowerCase() === "p") {
        e.preventDefault();
        setPanelOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const panelActions: PanelAction[] = [
    { id: "theme", label: "Toggle theme", hint: "dark / light", run: toggleDarkMode },
    {
      id: "connect",
      label: isInfo ? "Show connect links" : "Show about",
      hint: "info ↔ connect",
      run: () => setIsInfo((prev) => !prev),
    },
  ];

  return (
    <div className="flex text-black dark:bg-black/80 grid-bg relative h-full flex-col">
      <AboutMe
        name={name}
        subheading={subheading}
        isInfo={isInfo}
        onToggleInfo={() => setIsInfo((prev) => !prev)}
        onToggleTheme={toggleDarkMode}
      />

      <CommandPanel
        open={panelOpen}
        onClose={() => setPanelOpen(false)}
        actions={panelActions}
      />
    </div>
  );
}

export default GraphicalUserInterface;
