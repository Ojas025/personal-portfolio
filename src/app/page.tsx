"use client";

import CommandLineInterface from "@/components/CommandLineInterface";
import GraphicalUserInterface from "@/components/GraphicalUserInterface";
import { DndContext } from "@dnd-kit/core";
import React, { useEffect, useState } from "react";

function Home() {
  const [view, setView] = useState<"cli" | "gui">("gui");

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
  
  return (
    <div className="h-screen bg-gray-200 text-black font-mono relative p-4 overflow-hidden">
        <GraphicalUserInterface setView={setView}/>
        <DndContext>
        { (view === "cli") && <CommandLineInterface setView={setView} />}
        </DndContext>
    </div>
  );
}

export default Home;
