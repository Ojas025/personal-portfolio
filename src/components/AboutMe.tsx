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
      <div className="flex flex-1 items-start justify-center px-8 pt-16 sm:justify-start sm:px-24">
        {isInfo ? (
          <InfoSection
            name={name}
            subheading={subheading}
            handleClick={onToggleInfo}
          />
        ) : (
          <ConnectSection />
        )}
      </div>

      <HarnessInput onCommand={handleCommand} onToggleTheme={onToggleTheme} />
    </div>
  );
};

export default AboutMe;
