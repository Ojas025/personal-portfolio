"use client";

import { useRef, useState } from "react";
import InfoSection from "./InfoSection";
import ConnectSection from "./ConnectSection";

export type HeaderProps = {
  name: string;
  subheading: string;
};

const AboutMe = ({ name, subheading }: HeaderProps) => {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const [isInfo, setIsInfo] = useState<boolean>(true);

  const scrollToSection = () => {
    targetRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="flex flex-col w-full h-screen items-center grid-bg justify-center font-sans">
      {isInfo ? <InfoSection name={name} subheading={subheading} handleClick={() => setIsInfo(prev => !prev)} /> : <ConnectSection />}
    </div>
  );
};

export default AboutMe;
