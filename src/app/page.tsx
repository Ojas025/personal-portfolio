"use client";

import CommandLineInterface from "@/components/CommandLineInterface";
import GraphicalUserInterface from "@/components/GraphicalUserInterface";
import { DndContext } from "@dnd-kit/core";
import React, { useState } from "react";

function Home() {
  const [view, setView] = useState<"cli" | "gui">("gui");
  
  return (
    <div className="h-screen bg-gray-500 text-lime-400 font-mono relative p-4">
        <GraphicalUserInterface setView={setView}/>
        <DndContext>
        { (view === "cli") && <CommandLineInterface setView={setView} />}
        </DndContext>
    </div>
  );
}

export default Home;
