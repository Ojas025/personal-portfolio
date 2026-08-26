"use client";

import { useRef, useState } from "react";
import { FiMenu } from "react-icons/fi";
import InfoSection from "./InfoSection";
import ConnectSection from "./ConnectSection";
import HarnessInput from "./harness/HarnessInput";
import MessageCard from "./harness/MessageCard";
import FileSidebar from "./sidebar/FileSidebar";
import CurrentlyStrip from "./CurrentlyStrip";
import ProjectsShowcase from "./sections/ProjectsShowcase";
import ReadingSection from "./sections/ReadingSection";
import ExperienceSection from "./sections/ExperienceSection";
import SkillsSection from "./sections/SkillsSection";
import AchievementsSection from "./sections/AchievementsSection";
import RightPanel from "./RightPanel";

export interface AboutMeProps {
  name: string;
  subheading: string;
  isInfo: boolean;
  onToggleInfo: () => void;
}

interface SentMessage {
  id: number;
  text: string;
}

// Hard cap on retained messages; the clip container hides anything beyond
// the visible zone, so this only bounds memory — never the layout.
const MAX_MESSAGES = 8;

// Placeholder reply until the harness gets real responses.
const HARNESS_REPLY = "This feature is currently under development";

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
 * Desktop snaps section-by-section. Mobile uses proximity snap so normal
 * reading and nested card scrolling never fight the viewport.
 */
const AboutMe = ({ name, subheading, isInfo, onToggleInfo }: AboutMeProps) => {
  const [messages, setMessages] = useState<SentMessage[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const nextId = useRef<number>(0);
  const scrollRef = useRef<HTMLElement | null>(null);

  // Maps harness commands onto behaviors that exist today.
  const handleCommand = (command: string) => {
    if (command === "/connect" && isInfo) onToggleInfo();
  };

  // Only the reply is shown; the typed message is not echoed back.
  const handleSend = () => {
    nextId.current += 1;
    const reply: SentMessage = { id: nextId.current, text: HARNESS_REPLY };
    setMessages((prev) => [...prev, reply].slice(-MAX_MESSAGES));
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
    if (el) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ top: idx * el.clientHeight, behavior: reducedMotion ? "auto" : "smooth" });
    }
    setSidebarOpen(false);
  };

  return (
    <div className="flex h-dvh w-full">
      <FileSidebar
        open={sidebarOpen}
        onSelect={handleSelectFile}
        activeFile={SECTIONS[activeIdx]?.file}
      />

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close file explorer"
          onClick={() => setSidebarOpen(false)}
          className="absolute inset-0 z-40 bg-black/20 sm:hidden"
        />
      )}

      {/* Main screen: shrinks to the right while the sidebar pushes in. */}
      <div className="relative flex min-w-0 flex-1">
        {/* Hamburger stays persistent across all sections */}
        <button
          type="button"
          onClick={() => setSidebarOpen((prev) => !prev)}
          title={sidebarOpen ? "Close file explorer" : "Open file explorer"}
          aria-label={sidebarOpen ? "Close file explorer" : "Open file explorer"}
          aria-expanded={sidebarOpen}
          className="absolute left-5 top-5 z-30 cursor-pointer border-2 border-black bg-white p-2 shadow-[3px_3px_0_0_rgba(0,0,0,1)] transition-[transform,box-shadow] duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
        >
          <FiMenu size={20} />
        </button>

        {/* Snap container: each child section is exactly one viewport tall. */}
        <main
          ref={scrollRef}
          onScroll={handleScroll}
          className="relative h-dvh w-full touch-pan-y snap-y snap-proximity overflow-y-auto overflow-x-hidden overscroll-y-contain scroll-smooth grid-bg font-sans motion-reduce:scroll-auto sm:snap-mandatory"
        >
          {/* ABOUT — hero. NOW and harness are fixed to this section only. */}
          <section className="relative flex h-dvh snap-start flex-col px-6 pt-20 sm:px-16 sm:pt-14 lg:px-40">
            {isInfo ? (
              <InfoSection name={name} subheading={subheading} />
            ) : (
              <ConnectSection />
            )}

            {/* NOW strip — fixed to first section */}
            <CurrentlyStrip />

            {/* Harness dock — fixed to first section only */}
            <div className="absolute bottom-3 right-3 z-30 flex w-[calc(100vw-1.5rem)] flex-col sm:bottom-5 sm:right-5 sm:w-[26rem] sm:max-w-[calc(100vw-2.5rem)]">
              <div className="flex max-h-[45vh] flex-col justify-end gap-2 overflow-hidden pb-2">
                {messages.map((m) => (
                  <MessageCard key={m.id} text={m.text} />
                ))}
              </div>

              <HarnessInput
                onCommand={handleCommand}
                onSend={() => handleSend()}
              />
            </div>
          </section>

          {/* PROJECTS.md */}
          <ProjectsShowcase />

          {/* SKILLS.md */}
          <SkillsSection />

          {/* EXPERIENCE.md */}
          <ExperienceSection />

          {/* ACHIEVEMENTS.md */}
          <AchievementsSection />

          {/* READING.md */}
          <ReadingSection />
        </main>
      </div>

      {/* Right sticky panel: socials, resume — stays fixed across all sections */}
      <RightPanel />
    </div>
  );
};

export default AboutMe;
