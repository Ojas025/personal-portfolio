/**
 * GitHub API client with an on-disk cache.
 *
 * Commits change slowly, so results are stored in `.data/github.json` and
 * reused for CACHE_TTL. That keeps repeated dev reloads and rebuilds off the
 * API. If the fetch fails — rate limit, outage, network — the last cached
 * snapshot is served instead of rendering empty panes.
 */

import { promises as fs } from "fs";
import path from "path";
import { PROJECTS } from "@/content/projects";

const GITHUB_API = "https://api.github.com";
const OWNER = process.env.GITHUB_OWNER ?? "Ojas025";
const HEADERS: Record<string, string> = {
  Accept: "application/vnd.github.v3+json",
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

/** How long a cached snapshot is considered fresh. */
const CACHE_TTL = 24 * 60 * 60 * 1000;

/** Cap on commits kept for the graph — enough to show recent history. */
const MAX_RECENT = 20;

const CACHE_FILE = path.join(process.cwd(), ".data", "github.json");

export interface RepoCommits {
  /** Total commits on the default branch, from the Link header's last page. */
  total: number;
  /** Most recent commits, newest first. */
  recent: { sha: string; message: string; date: string }[];
}

export type CommitsByProject = Record<string, RepoCommits>;

const EMPTY: RepoCommits = { total: 0, recent: [] };

interface CacheFile {
  fetchedAt: number;
  data: CommitsByProject;
}

async function readCache(): Promise<CacheFile | null> {
  try {
    return JSON.parse(await fs.readFile(CACHE_FILE, "utf8")) as CacheFile;
  } catch {
    return null;
  }
}

async function writeCache(data: CommitsByProject): Promise<void> {
  try {
    await fs.mkdir(path.dirname(CACHE_FILE), { recursive: true });
    await fs.writeFile(
      CACHE_FILE,
      JSON.stringify({ fetchedAt: Date.now(), data }, null, 2),
      "utf8",
    );
  } catch {
    // Read-only filesystem (e.g. serverless) — the fetch result still renders.
  }
}

/** Repo name from a github.com/<owner>/<repo> URL. */
function repoFromUrl(url?: string): string | null {
  const match = url?.match(/github\.com\/[^/]+\/([^/?#]+)/);
  return match ? match[1] : null;
}

/**
 * Total commits from the `Link: <...>; rel="last"` header.
 * The last page may be partial, so total = (lastPage - 1) * perPage + fetched.
 */
function totalFromLink(link: string | null, perPage: number, fetched: number): number {
  const last = link?.match(/<[^>]*[?&]page=(\d+)>;\s*rel="last"/);
  return last ? (Number(last[1]) - 1) * perPage + fetched : fetched;
}

async function fetchCommits(repo: string): Promise<RepoCommits> {
  const perPage = 100;
  const res = await fetch(`${GITHUB_API}/repos/${OWNER}/${repo}/commits?per_page=${perPage}`, {
    headers: HEADERS,
  });

  if (!res.ok) throw new Error(`GitHub API ${res.status} for ${repo}`);

  const commits: Record<string, unknown>[] = await res.json();
  if (!Array.isArray(commits)) throw new Error(`Unexpected payload for ${repo}`);

  return {
    total: totalFromLink(res.headers.get("link"), perPage, commits.length),
    recent: commits.slice(0, MAX_RECENT).map((c) => ({
      sha: String(c.sha).slice(0, 7),
      message: String((c.commit as { message: string }).message).split("\n")[0],
      date: String((c.commit as { author: { date: string } }).author.date),
    })),
  };
}

/** Fetch commits for every project that has a GitHub repo. */
async function fetchAll(projects: typeof PROJECTS): Promise<CommitsByProject> {
  const withRepo = projects
    .map((p) => ({ slug: p.slug, repo: repoFromUrl(p.github) }))
    .filter((p): p is { slug: string; repo: string } => Boolean(p.repo));

  const entries = await Promise.all(
    withRepo.map(async ({ slug, repo }) => {
      try {
        return [slug, await fetchCommits(repo)] as const;
      } catch (err) {
        console.error(`[github] ${slug}:`, err);
        return [slug, EMPTY] as const;
      }
    }),
  );

  return Object.fromEntries(entries);
}

/**
 * Commits for every project, from cache when fresh, otherwise fetched and
 * cached. Falls back to the last snapshot when the API is unreachable.
 */
export async function getProjectCommits(): Promise<CommitsByProject> {
  const cached = await readCache();

  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL) {
    return cached.data;
  }

  try {
    const fresh = await fetchAll(PROJECTS);
    const hasAny = Object.values(fresh).some((c) => c.total > 0);

    // Only cache a snapshot that actually fetched — an empty result would
    // otherwise be served as "fresh" for a day.
    if (hasAny) await writeCache(fresh);

    return fresh;
  } catch (err) {
    console.error("[github] fetch failed, serving last snapshot:", err);
    return cached?.data ?? {};
  }
}
