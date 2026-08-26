import React from "react";
import { FaEnvelope, FaFilePdf, FaGithub, FaLinkedin } from "react-icons/fa";

const links = [
  { label: "GitHub", href: "https://github.com/Ojas025", icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/deshpande-ojas", icon: FaLinkedin },
  { label: "Email", href: "mailto:ojasd025@gmail.com", icon: FaEnvelope },
  { label: "Resume", href: "/Ojas_Resume_v3.pdf", icon: FaFilePdf },
];

const ConnectSection = () => {
  return (
    <section aria-labelledby="connect-heading" className="max-w-xl pt-3 sm:pt-12">
      <p className="mb-3 font-mono text-sm text-neutral-500">CONNECT.md</p>
      <h2 id="connect-heading" className="font-display text-4xl leading-none sm:text-6xl">
        LET&apos;S BUILD.
      </h2>
      <p className="mt-4 max-w-md text-pretty font-sans text-base leading-relaxed text-neutral-700 sm:text-lg">
        Reach out for AI engineering roles, collaborations, or a technical conversation.
      </p>
      <nav aria-label="Contact links" className="mt-7 flex flex-wrap gap-3">
        {links.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            className="inline-flex min-h-11 items-center gap-2 border-2 border-black bg-white px-4 py-2 font-mono text-sm font-bold shadow-[3px_3px_0_0_rgba(0,0,0,1)] transition-[transform,box-shadow,background-color] duration-150 hover:bg-[color-mix(in_srgb,var(--accent-yellow)_30%,white)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_rgba(0,0,0,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <Icon aria-hidden="true" />
            {label}
          </a>
        ))}
      </nav>
    </section>
  );
};

export default ConnectSection
