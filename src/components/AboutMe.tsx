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

  // Maps harness commands onto behaviors that exist today.
  const handleCommand = (command: string) => {
    if (command === "/connect" && isInfo) onToggleInfo();
  };

  const handleSend = (text: string) => {
    nextId.current += 1;
    setMessages((prev) => [...prev.slice(-(MAX_MESSAGES - 1)), { id: nextId.current, text }]);
  };

  // Sidebar files map to behaviors that exist today; unwritten files report
  // themselves as empty instead of dead-ending silently.
  const handleSelectFile = (file: string) => {
    if (file === "ABOUT.md") {
      if (!isInfo) onToggleInfo();
    } else {
      handleSend(`📄 ${file} — empty file. Content coming soon.`);
    }
  };

  return (
    <div className="flex h-screen w-full">
      <FileSidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen((prev) => !prev)}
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
        <div className="px-6 pt-14 sm:px-16 lg:px-40">
          {isInfo ? (
            <InfoSection name={name} subheading={subheading} />
          ) : (
            <ConnectSection />
          )}
        </div>

        {/* Message zone: fills leftover space, anchors cards to its bottom,
            clips overflow at the top so only on-screen messages remain.
            Padding lives only on the inner stack (absolute children ignore
            the parent's padding box) so cards align with the input edge. */}
        <div className="relative min-h-0 flex-1">
          <div className="absolute inset-0 flex flex-col justify-end gap-4 overflow-hidden px-6 pb-6 pt-28 sm:px-16 lg:px-40">
            {messages.map((m) => (
              <MessageCard key={m.id} text={m.text} />
            ))}
          </div>
        </div>

        <div className="px-6 pb-16 sm:px-16 lg:px-40">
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
