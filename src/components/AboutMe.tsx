"use client";

import InfoSection from "./InfoSection";
import ConnectSection from "./ConnectSection";
import HarnessInput from "./harness/HarnessInput";

export interface AboutMeProps {
  name: string;
  subheading: string;
  /** Lifted to GraphicalUserInterface so the command panel can drive it too. */
  isInfo: boolean;
  onToggleInfo: () => void;
  onToggleTheme?: () => void;
}

/**
 * Hero page: identity block top-left (per spec), harness docked bottom.
 * Layout is a full-height column so the harness never scrolls away.
 */
const AboutMe = ({ name, subheading, isInfo, onToggleInfo, onToggleTheme }: AboutMeProps) => {
  // Maps harness commands onto behaviors that exist today.
  const handleCommand = (command: string) => {
    if (command === "/connect" && isInfo) onToggleInfo();
  };

  return (
    <div className="flex h-screen w-full flex-col grid-bg font-sans">
      <div className="flex flex-1 items-start justify-start px-10 pt-24 sm:px-20 lg:px-32">
        {isInfo ? (
          <InfoSection name={name} subheading={subheading} />
        ) : (
          <ConnectSection />
        )}
      </div>

      {/* Inset from the viewport edge so the harness floats above the bottom. */}
      <div className="px-6 pb-16 sm:px-16 lg:px-40">
        <HarnessInput onCommand={handleCommand} onToggleTheme={onToggleTheme} />
      </div>
    </div>
  );
};

export default AboutMe;
