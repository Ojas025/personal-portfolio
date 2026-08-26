import React from "react";
import { FiGitCommit } from "react-icons/fi";
import type { RepoCommits } from "@/lib/github";

/**
 * Vertical commit timeline. Each commit is a node on a rail with its short
 * SHA, first line of the message, and date.
 */
const CommitGraph = ({ commits }: { commits?: RepoCommits }) => {
  if (!commits || commits.recent.length === 0) {
    return (
      <p className="font-mono text-base text-neutral-500">No commit history found.</p>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <ol className="space-y-3">
        {commits.recent.slice(0, 4).map((c, i) => (
          <li
            key={c.sha}
            className={`relative flex min-w-0 gap-3 pl-6 ${
              i === commits.recent.length - 1
                ? ""
                : "after:absolute after:left-[6px] after:top-3 after:h-[calc(100%+0.75rem)] after:w-px after:bg-neutral-300"
            }`}
          >
            <span
              className={`absolute left-0 top-[6px] h-3 w-3 rounded-full border-2 border-black ${
                i === 0 ? "bg-[var(--accent-green)]" : "bg-white"
              }`}
            />

            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-sm font-bold text-black">
                {c.message}
              </p>
              <p className="font-mono text-xs text-neutral-500">
                <span className="text-neutral-400">{c.sha}</span> ·{" "}
                {new Date(c.date).toLocaleDateString()}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-auto flex items-center gap-2 border-t-2 border-black pt-3 font-mono text-xs font-bold text-neutral-700">
        <FiGitCommit size={16} />
        {commits.total} commits total
      </p>
    </div>
  );
};

export default CommitGraph;
