"use client";

import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaFilePdf } from "react-icons/fa";

/**
 * Sticky right-side vertical panel: socials and resume.
 * Neo-brutalist styling — 2px border, hard offset shadow, no rounded corners.
 * Colorful brand icons for each social.
 * Hover reveals a horizontal label strip emerging from the right.
 */
const RightPanel = () => {
  const socials = [
    { icon: FaGithub, href: "https://github.com/Ojas025", label: "GitHub", color: "#333" },
    { icon: FaLinkedin, href: "https://linkedin.com/in/deshpande-ojas", label: "LinkedIn", color: "#0077B5" },
    { icon: FaEnvelope, href: "mailto:ojasd025@gmail.com", label: "Email", color: "#EA4335" },
  ];

  return (
    <aside className="fixed right-5 top-5 z-30 flex flex-row gap-2 sm:top-1/2 sm:z-40 sm:-translate-y-1/2 sm:flex-col sm:gap-4">
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={social.label}
          className="group relative flex h-9 w-9 items-center justify-center border-2 border-black bg-white shadow-[3px_3px_0_0_rgba(0,0,0,1)] transition-[transform,box-shadow] duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_rgba(0,0,0,1)] sm:h-12 sm:w-12 sm:shadow-[4px_4px_0_0_rgba(0,0,0,1)] sm:hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
          style={{ color: social.color }}
        >
          <social.icon size={18} className="sm:hidden" />
          <social.icon size={22} className="hidden sm:block" />
          {/* Hover label strip — emerges from the right */}
          <span className="pointer-events-none absolute right-full mr-3 hidden border-2 border-black bg-white px-3 py-1.5 text-sm font-bold whitespace-nowrap shadow-[3px_3px_0_0_rgba(0,0,0,1)] group-hover:block">
            {social.label}
          </span>
        </a>
      ))}

      <a
        href="/Ojas_Resume_v3.pdf"
        target="_blank"
        rel="noreferrer"
        aria-label="Resume"
        className="group relative flex h-9 w-9 items-center justify-center border-2 border-black bg-white shadow-[3px_3px_0_0_rgba(0,0,0,1)] transition-[transform,box-shadow] duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_rgba(0,0,0,1)] sm:h-12 sm:w-12 sm:shadow-[4px_4px_0_0_rgba(0,0,0,1)] sm:hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
        style={{ color: "#E44D26" }}
      >
        <FaFilePdf size={18} className="sm:hidden" />
        <FaFilePdf size={22} className="hidden sm:block" />
        {/* Hover label strip — emerges from the right */}
        <span className="pointer-events-none absolute right-full mr-3 hidden border-2 border-black bg-white px-3 py-1.5 text-sm font-bold whitespace-nowrap shadow-[3px_3px_0_0_rgba(0,0,0,1)] group-hover:block">
          Resume
        </span>
      </a>
    </aside>
  );
};

export default RightPanel;
