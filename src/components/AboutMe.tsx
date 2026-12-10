"use client";

import { useRef, useState } from "react";
import { FiMenu } from "react-icons/fi";
import Image from "next/image";
import InfoSection from "./InfoSection";
import DesktopHeadline from "./DesktopHeadline";
import DesktopIntro from "./DesktopIntro";
import ConnectSection from "./ConnectSection";
import FileSidebar from "./sidebar/FileSidebar";
import ProjectsShowcase from "./sections/ProjectsShowcase";
import ReadingSection from "./sections/ReadingSection";
import ExperienceSection from "./sections/ExperienceSection";
import SkillsSection from "./sections/SkillsSection";
import AchievementsSection from "./sections/AchievementsSection";
import RightPanel from "./RightPanel";
import Polaroid from "./Polaroid";

export interface AboutMeProps {
  name: string;
  subheading: string;
  isInfo: boolean;
  onToggleInfo: () => void;
}


/** Sidebar files in scroll order, with their section presentation. */
const SECTIONS: { file: string; title: string; accent: "orange" | "blue" | "purple" | "green" | "yellow" }[] = [
  { file: "ABOUT.md", title: "ABOUT", accent: "orange" },
  { file: "PROJECTS.md", title: "PROJECTS.md", accent: "blue" },
  { file: "SKILLS.md", title: "SKILLS", accent: "purple" },
  { file: "EXPERIENCE.md", title: "EXPERIENCE", accent: "green" },
  { file: "ACHIEVEMENTS.md", title: "ACHIEVEMENTS", accent: "yellow" },
  { file: "READING.md", title: "READING", accent: "orange" },
];


const AboutMe = ({ name, subheading, isInfo, onToggleInfo }: AboutMeProps) => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [chartColor, setChartColor] = useState<"purple" | "green">("purple");
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const scrollRef = useRef<HTMLElement | null>(null);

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
          {/* ABOUT — hero. */}
          <section className="relative flex h-dvh snap-start flex-col px-6 pt-20 sm:px-16 sm:pt-14 lg:px-40">
            {isInfo ? (
              <>
                <InfoSection name={name} subheading={subheading} />
                <div className="desktop-hero-content">
                  <div className="desktop-copy">
                    <DesktopHeadline text="About Me" />
										<DesktopIntro text="A final year CSE undergrad with a habit of going down technical rabbit holes.
                    I enjoy building AI systems, understanding the engineering beneath them, and pushing the limits of what they can do.
                    I believe good engineering fundamentals are what turn AI from a convenience into a powerful tool.
                    Currently building intelligent AI systems to not get replaced by them. " />
                  </div>
                  <div className="about-portrait" aria-label="Portrait of Ojas Deshpande">
                    <Polaroid src="/about-portrait.png" alt="Ojas Deshpande" />
                    <svg className="about-portrait__annotation" viewBox="0 0 500 360" aria-hidden="true">
                      <path d="M126 115C157 60 260 34 348 79C391 104 414 147 413 183C412 245 345 310 257 324C170 338 111 294 101 238C91 190 104 141 126 115" />
                      <path d="M424 59C401 66 379 77 360 88" />
                      <path d="M360 88l15-9M360 88l15 8" />
                    </svg>
                    <span className="about-portrait__label">That&apos;s me</span>
                  </div>
                  <div className="github-chart-panel">
                    <div className="github-chart-theme" role="group" aria-label="Contribution chart color">
                      <span>GITHUB CONTRIBUTIONS</span>
                      {/*{(["purple", "green"] as const).map((color) => (
                        <button
                          key={color}
                          type="button"
                          data-color={color}
                          aria-label={`${color} contribution chart`}
                          aria-pressed={chartColor === color}
                          onClick={() => setChartColor(color)}
                        />
                      ))}*/}
                    </div>
                    <a
                      href="https://github.com/Ojas025"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="github-chart"
                    >
                      <Image
                        src={chartColor === "purple" ? "/github-contributions.svg" : "/github-contributions-green.svg"}
                        alt={`Ojas Deshpande’s GitHub contribution calendar in ${chartColor}`}
                        width={663}
                        height={104}
                        loading="lazy"
                        unoptimized
                        className="h-auto w-full"
                      />
                    </a>
                  </div>
                </div>
              </>
            ) : (
              <ConnectSection />
            )}

            {/* Temporarily hidden: <CurrentlyStrip /> and harness dock. */}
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
