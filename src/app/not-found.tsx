import Link from "next/link";

/**
 * Custom 404 page — terminal-themed "file not found".
 * Styled with neo-brutalist design system.
 */
export default function NotFound() {
  return (
    <div className="flex h-screen items-center justify-center bg-white font-mono">
      <div className="max-w-lg border-2 border-black bg-white p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)]">
        <div className="mb-4 border-b-2 border-black pb-3">
          <p className="text-sm text-neutral-500">Error 404</p>
        </div>

        <div className="mb-6 space-y-2 text-sm">
          <p>
            <span className="text-[var(--accent-orange)]">❯</span>{" "}
            <span className="font-bold">cd</span> /projects
          </p>
          <p className="text-neutral-500">
            bash: cd: /projects: No such file or directory
          </p>
          <p>
            <span className="text-[var(--accent-orange)]">❯</span>{" "}
            <span className="font-bold">ls</span>
          </p>
          <p className="text-neutral-500">
            about.md  projects.md  skills.md  experience.md  reading.md
          </p>
          <p>
            <span className="text-[var(--accent-orange)]">❯</span>{" "}
            <span className="font-bold">cd</span> ~
          </p>
        </div>

        <Link
          href="/"
          className="inline-block border-2 border-black bg-white px-4 py-2 text-sm font-bold shadow-[3px_3px_0_0_rgba(0,0,0,1)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
        >
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
