"use client";

import CommandLineInterface from "@/components/CommandLineInterface";
import GraphicalUserInterface from "@/components/GraphicalUserInterface";
import { DndContext } from "@dnd-kit/core";
import React, { useEffect, useState } from "react";

function Home() {
  const [view, setView] = useState<"cli" | "gui">("gui");
  const [darkMode, setDarkMode] = useState<boolean>(false);

  useEffect(() => {

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "i"){
        e.preventDefault();
        if (view === "gui") setView("cli")
        else setView("gui");  
      }
    }

    document.addEventListener("keydown",handleKeyDown);

    return () => removeEventListener("keydown", handleKeyDown);
  });
  
  useEffect(() => {
    const savedConfig = localStorage.getItem("theme");

    if (savedConfig === "dark"){
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }

  }, []);

  const toggleDark = () => {
    if (darkMode){
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    }
    else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  }
  

  return (
    <div className="h-screen bg-gray-200 dark:text-white dark:bg-black/80 text-black font-mono relative overflow-hidden selection:bg-green-100/60 selection:text-green-900">
        <GraphicalUserInterface darkMode={darkMode} toggleDarkMode={toggleDark} setView={setView}/>
        <DndContext>
        { (view === "cli") && <CommandLineInterface setView={setView} />}
        </DndContext>
    </div>
  );
}

export default Home;
