"use client";

import { useRef, useState } from "react";
import { FiMenu } from "react-icons/fi";
import InfoSection from "./InfoSection";
import ConnectSection from "./ConnectSection";
import HarnessInput from "./harness/HarnessInput";
import MessageCard from "./harness/MessageCard";
import FileSidebar from "./sidebar/FileSidebar";
import CurrentlyStrip from "./CurrentlyStrip";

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

/**
 * Hero page: file-explorer sidebar (push layout) + identity block top-left
 * + sent messages stacked above the harness docked at the bottom.
 *
 * WHY the hero has no flex-1: it keeps its natural height and never
 * reflows when messages appear/disappear. The message zone is
 * bottom-anchored and overflow-hidden so old messages truncate at the
 * top edge instead of pushing content around.
 */
const AboutMe = ({ name, subheading, isInfo, onToggleInfo, onToggleTheme }: AboutMeProps) => {
  const [messages, setMessages] = useState<SentMessage[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const nextId = useRef<number>(0);
  const heroRef = useRef<HTMLDivElement | null>(null);

  // Maps harness commands onto behaviors that exist today.
  const handleCommand = (command: string) => {
    if (command === "/connect" && isInfo) onToggleInfo();
  };

  const handleSend = (text: string) => {
    nextId.current += 1;
    setMessages((prev) => [...prev.slice(-(MAX_MESSAGES - 1)), { id: nextId.current, text }]);
  };

  // Sidebar files scroll to their section when one exists; unwritten
  // files report themselves as empty instead of dead-ending silently.
  const handleSelectFile = (file: string) => {
    if (file === "ABOUT.md") {
      if (!isInfo) onToggleInfo();
      heroRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      handleSend(`📄 ${file} — empty file. Content coming soon.`);
    }
  };

  return (
    <div className="flex h-screen w-full">
      <FileSidebar
        open={sidebarOpen}
        onSelect={handleSelectFile}
        activeFile={isInfo ? "ABOUT.md" : undefined}
      />

      {/* Main screen: shrinks to the right while the sidebar pushes in. */}
      <div className="relative flex min-w-0 flex-1 flex-col grid-bg font-sans">
        <button
          type="button"
          onClick={() => setSidebarOpen((prev) => !prev)}
          title="Open file explorer"
          aria-label="open file explorer"
          className="absolute left-5 top-5 z-20 cursor-pointer border-2 border-black bg-white p-2 shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
        >
          <FiMenu size={20} />
        </button>

        <CurrentlyStrip />

        {/* Shared edge: hero and harness use identical padding so their left
            borders always line up, regardless of viewport width. */}
        <div ref={heroRef} className="px-6 pt-14 sm:px-16 lg:px-40">
          {isInfo ? (
            <InfoSection name={name} subheading={subheading} />
          ) : (
            <ConnectSection />
          )}
        </div>

        {/* Floating dock, bottom-right: sent messages stack directly on top
            of the harness card and nowhere else. The stack clips at its top
            (max-h + overflow-hidden) so only recent messages stay visible. */}
        <div className="fixed bottom-5 right-5 z-30 flex w-[22rem] max-w-[calc(100vw-2.5rem)] flex-col">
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
    </div>
  );
};

export default AboutMe;
