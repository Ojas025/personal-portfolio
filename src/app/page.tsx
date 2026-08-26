import React from "react";
import GraphicalUserInterface from "@/components/GraphicalUserInterface";
function Home() {
  return (
    <div className="h-screen bg-gray-200 text-black font-mono relative overflow-hidden selection:bg-green-100/60 selection:text-green-900">
      <GraphicalUserInterface />
    </div>
  );
}

export default Home;
