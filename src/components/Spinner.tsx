"use client";

import React, { useEffect, useState } from "react";

const FRAMES = ["|", "/", "-", "\\"];

/**
 * Terminal-style loading spinner.
 * Cycles through | / - \ characters in mono font.
 */
const Spinner = ({ size = "text-base" }: { size?: string }) => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setFrame((prev) => (prev + 1) % FRAMES.length);
    }, 100);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`font-mono ${size} text-[var(--accent-orange)]`}>
      {FRAMES[frame]}
    </span>
  );
};

export default Spinner;
