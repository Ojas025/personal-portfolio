import React, { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import Fuse from "fuse.js";
import { FaArrowLeftLong } from "react-icons/fa6";
import { section } from "./GraphicalUserInterface";

type CommandPalleteProps = {
    setCommandPallete: Dispatch<SetStateAction<boolean>>;
    setCurrentSection: Dispatch<SetStateAction<section>>;
}

const CommandPallete = ({ setCommandPallete, setCurrentSection }: CommandPalleteProps) => {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [query, setQuery] = useState<string>("");
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const commandPaletteItems = [
    // Navigation
    {
      name: "Home",
      help: "Go to Home page",
      keywords: ["start", "main", "bio", "profile", "resume"],
      action: () => navigateAction(section.ABOUT_ME),
    },
    {
      name: "Projects",
      help: "Navigate to all Projects",
      keywords: ["portfolio", "work"],
      action: () => navigateAction(section.PROJECTS),
    },
    {
      name: "Open Source Contributions",
      help: "View open source work",
      keywords: ["opensource", "github", "contributions"],
      action: () => {},
    },
    {
      name: "Skills",
      help: "Show my technical skills",
      keywords: ["tech", "skills", "stack"],
      action: () => navigateAction(section.SKILLS),
    },
    {
      name: "Experience",
      help: "View my experiences",
      keywords: ["experience", "work", "years"],
      action: () => navigateAction(section.EXPERIENCE),
    },
    {
      name: "Achievements",
      help: "View my achievements",
      keywords: ["achievements", "awards", "accomplishments"],
      action: () => navigateAction(section.ACHIEVEMENTS),
    },
    {
      name: "Blog",
      help: "Read my blog posts",
      keywords: ["articles", "writing", "tech"],
      action: () => {},
    },
    {
      name: "Resume",
      help: "View my resume",
      keywords: ["cv", "career", "experience"],
      action: () => {},
    },

    // Mode Switching / UI Tweaks
    {
      name: "Toggle Dark Mode",
      help: "Switch between dark and light mode",
      keywords: ["theme", "dark", "light"],
      action: () => {},
    },
    {
      name: "Minimal Mode",
      help: "Switch to a minimalistic interface",
      keywords: ["minimal", "clean", "simple"],
      action: () => {},
    },
    {
      name: "Terminal Mode",
      help: "Switch GUI to CLI-like terminal mode",
      keywords: ["cli", "terminal", "console"],
      action: () => {},
    },
    {
      name: "High Contrast Mode",
      help: "Enable high contrast for accessibility",
      keywords: ["contrast", "accessibility"],
      action: () => {},
    },

    // External Links / Social Integration
    {
      name: "Open GitHub",
      help: "Visit my GitHub profile",
      keywords: ["code", "repos", "git"],
      action: () => {},
    },
    {
      name: "Open LinkedIn",
      help: "Visit my LinkedIn profile",
      keywords: ["network", "linkedin", "career"],
      action: () => {},
    },
    {
      name: "Open Twitter",
      help: "Visit my Twitter profile",
      keywords: ["social", "twitter", "tweets"],
      action: () => {},
    },
    {
      name: "Open Portfolio PDF",
      help: "Download a PDF version of my portfolio",
      keywords: ["download", "pdf", "document"],
      action: () => {},
    },

    // Utilities / Quick Actions
    {
      name: "Copy Email",
      help: "Copy my email to clipboard",
      keywords: ["email", "copy", "contact"],
      action: () => {},
    },
    {
      name: "Copy Resume Link",
      help: "Copy resume link to clipboard",
      keywords: ["resume", "cv", "copy"],
      action: () => {},
    },
    {
      name: "Copy Portfolio Link",
      help: "Copy portfolio URL",
      keywords: ["link", "url", "share"],
      action: () => {},
    },
    {
      name: "Show All Projects",
      help: "Display all projects in a list",
      keywords: ["projects", "list", "portfolio"],
      action: () => {},
    },
    {
      name: "Show Featured Projects",
      help: "Show my most important projects",
      keywords: ["featured", "highlight", "portfolio"],
      action: () => {},
    },
    {
      name: "Filter Projects by Web",
      help: "Show only web projects",
      keywords: ["filter", "web", "frontend"],
      action: () => {},
    },
    {
      name: "Filter Projects by Mobile",
      help: "Show only mobile apps",
      keywords: ["filter", "mobile", "app"],
      action: () => {},
    },
    {
      name: "Filter Projects by AI/ML",
      help: "Show only AI/ML projects",
      keywords: ["filter", "ai", "ml"],
      action: () => {},
    },

    // Fun / Easter Eggs
    {
      name: "Activate Secret Theme",
      help: "Enable hidden color theme",
      keywords: ["secret", "theme", "easter egg"],
      action: () => {},
    },
    {
      name: "Show Random Project",
      help: "Display a random project from my portfolio",
      keywords: ["random", "surprise", "fun"],
      action: () => {},
    },
    {
      name: "Show Tech Stack Badge",
      help: "Reveal badges of all technologies I use",
      keywords: ["stack", "tech", "badge"],
      action: () => {},
    },
    {
      name: "Show Fun Fact About Me",
      help: "Display a random fun fact",
      keywords: ["fun", "fact", "about"],
      action: () => {},
    },

    // Miscellaneous
    {
      name: "Help",
      help: "Show a list of all commands",
      keywords: ["support", "info", "guide"],
      action: () => {},
    },
    {
      name: "Exit Command Palette",
      help: "Close the command palette",
      keywords: ["close", "quit", "exit"],
      action: () => {},
    },
  ];

  const navigateAction = (section: section) => {
    setCommandPallete(false);
    setCurrentSection(section);
  }

  const fuse = new Fuse(commandPaletteItems, {
    keys: ["name", "help", "keywords"],
    threshold: 0.3,
  });

  const searchResults = query
    ? fuse
        .search(query)
        .map((result) => result.item)
        .slice(0, 5)
    : commandPaletteItems.slice(0, 5);

    useEffect(() => {
        const onKeyPress = (e: KeyboardEvent) => {
             if (e.key === "ArrowDown"){
                e.preventDefault();
                setSelectedIndex(prev => Math.min(prev + 1, searchResults.length - 1));
            }
            
            if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedIndex(prev => Math.max(prev - 1, 0));
            }

            if (e.key === "Enter") {
                e.preventDefault();
                searchResults[selectedIndex]?.action();
            }
        }

        window.addEventListener("keydown", onKeyPress);

        return () => window.removeEventListener("keydown", onKeyPress);
    }, [selectedIndex, searchResults])

  return (
    <div className="absolute w-full h-full z-50 flex justify-center bg-black/90 text-white">
      <div className="w-1/2">
        <div className="w-full relative">
            <FaArrowLeftLong color="white" size={28} onClick={() => setCommandPallete(false)} className="absolute top-1/2 -left-20 transform -translate-y-1/2 cursor-pointer" />
          <input
            autoFocus
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="Search here"
            className="border-gray-300 border px-4 py-3 w-full bg-black rounded-sm h-max my-18"
          />
        </div>

        <div className="w-full">
          {searchResults.map((item, index) => (
            <div
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className={`w-full border cursor-pointer select-none hover:bg-gray-100/10 border-gray-100/40 px-6 py-3 ${selectedIndex === index ? "bg-gray-100/10" : ""}`}
              key={index}
              onClick={() => item.action()}
            >
              <p>{item.name}</p>
              <p className="text-gray-500">{item.help}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommandPallete;
