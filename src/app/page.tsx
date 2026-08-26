"use client";

import React, { useEffect, useState } from "react";
import GraphicalUserInterface from "@/components/GraphicalUserInterface";

function Home() {
  const [darkMode, setDarkMode] = useState<boolean>(false);

  useEffect(() => {
    const savedConfig = localStorage.getItem("theme");

    if (savedConfig === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDark = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  };

  return (
    <div className="h-screen bg-gray-200 dark:text-white dark:bg-black/80 text-black font-mono relative overflow-hidden selection:bg-green-100/60 selection:text-green-900">
      <GraphicalUserInterface darkMode={darkMode} toggleDarkMode={toggleDark} />
    </div>
  );
}

export default Home;
