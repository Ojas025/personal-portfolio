"use client";

import { useRef, useState } from "react";
import { FiMenu } from "react-icons/fi";
import InfoSection from "./InfoSection";
import ConnectSection from "./ConnectSection";
import HarnessInput from "./harness/HarnessInput";
import MessageCard from "./harness/MessageCard";
import FileSidebar from "./sidebar/FileSidebar";
import CurrentlyStrip from "./CurrentlyStrip";
import FileSection from "./sections/FileSection";
import ProjectsSection from "./sections/ProjectsSection";

export interface AboutMeProps {
  name: string;
  subheading: string;
  /** Lifted to GraphicalUserInterface so the command panel can drive it too. */
  isInfo: boolean;
  onToggleInfo: () => void;
  onToggleTheme?: () => void;
}

interface SentMessage {
  id: number;
  text: string;
}

// Hard cap on retained messages; the clip container hides anything beyond
// the visible zone, so this only bounds memory — never the layout.
const MAX_MESSAGES = 8;

/** Sidebar files in scroll order, with their section presentation. */
const SECTIONS: { file: string; title: string; accent: "orange" | "blue" | "purple" | "green" | "yellow" }[] = [
  { file: "ABOUT.md", title: "ABOUT", accent: "orange" },
  { file: "PROJECTS.md", title: "PROJECTS.md", accent: "blue" },
  { file: "SKILLS.md", title: "SKILLS", accent: "purple" },
  { file: "EXPERIENCE.md", title: "EXPERIENCE", accent: "green" },
  { file: "ACHIEVEMENTS.md", title: "ACHIEVEMENTS", accent: "yellow" },
  { file: "READING.md", title: "READING", accent: "orange" },
];


/**
 * Full page: file-explorer sidebar (push layout) + snap-scrolling
 * full-page sections + floating harness dock bottom-right.
 *
 * WHY scroll-snap: sections are page-sized (h-screen + snap-start on a
 * snap-mandatory container), so scrolling always lands on a complete
 * section — no partial views. The sidebar's active file follows the
 * scroll position, and clicking a file scrolls to its section.
 */
const AboutMe = ({ name, subheading, isInfo, onToggleInfo, onToggleTheme }: AboutMeProps) => {
  const [messages, setMessages] = useState<SentMessage[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const nextId = useRef<number>(0);
  const scrollRef = useRef<HTMLElement | null>(null);

  // Maps harness commands onto behaviors that exist today.
  const handleCommand = (command: string) => {
    if (command === "/connect" && isInfo) onToggleInfo();
  };

  const handleSend = (text: string) => {
    nextId.current += 1;
    setMessages((prev) => [...prev.slice(-(MAX_MESSAGES - 1)), { id: nextId.current, text }]);
  };

  // Scroll position -> active section index (sections are exactly viewport tall).
  const handleScroll = (e: React.UIEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const idx = Math.round(el.scrollTop / el.clientHeight);
    setActiveIdx(Math.max(0, Math.min(idx, SECTIONS.length - 1)));
  };

  // Sidebar click -> scroll the container so the section fills the view.
  const handleSelectFile = (file: string) => {
    const idx = SECTIONS.findIndex((s) => s.file === file);
    if (idx === -1) return;
    if (file === "ABOUT.md" && !isInfo) onToggleInfo();
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: idx * el.clientHeight, behavior: "smooth" });
  };

  return (
    <div className="flex h-screen w-full">
      <FileSidebar
        open={sidebarOpen}
        onSelect={handleSelectFile}
        activeFile={SECTIONS[activeIdx]?.file}
      />

      {/* Main screen: shrinks to the right while the sidebar pushes in. */}
      <div className="relative flex min-w-0 flex-1">
        <CurrentlyStrip />

        {/* Snap container: each child section is exactly one viewport tall. */}
        <main
          ref={scrollRef}
          onScroll={handleScroll}
          className="relative h-screen w-full snap-y snap-mandatory overflow-y-auto grid-bg font-sans"
        >
          {/* Hamburger scrolls with the content (absolute inside main) */}
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            title="Open file explorer"
            aria-label="open file explorer"
            className="absolute left-5 top-5 z-20 cursor-pointer border-2 border-black bg-white p-2 shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
          >
            <FiMenu size={20} />
          </button>

          {/* ABOUT — hero */}
          <section className="relative h-screen snap-start px-6 pt-14 sm:px-16 lg:px-40">
            {isInfo ? (
              <InfoSection name={name} subheading={subheading} />
            ) : (
              <ConnectSection />
            )}
          </section>

          {/* PROJECTS.md */}
          <ProjectsSection />

          {/* Subsequent sections */}
          {SECTIONS.slice(2).map((s) => (
            <FileSection key={s.file} file={s.file} title={s.title} accent={s.accent} />
          ))}
        </main>
      </div>

      {/* Floating dock, bottom-right: persistent across all sections.
          Sent messages stack directly on top of the harness card. The
          stack clips at its top (max-h + overflow-hidden) so only recent
          messages stay visible. */}
      <div className="fixed bottom-5 right-5 z-30 flex w-[24rem] max-w-[calc(100vw-2.5rem)] flex-col">
        <div className="flex max-h-[45vh] flex-col justify-end gap-2 overflow-hidden pb-2">
          {messages.map((m) => (
            <MessageCard key={m.id} text={m.text} />
          ))}
        </div>

        <HarnessInput
          onCommand={handleCommand}
          onToggleTheme={onToggleTheme}
          onSend={handleSend}
        />
      </div>
    </div>
  );
};

export default AboutMe;
