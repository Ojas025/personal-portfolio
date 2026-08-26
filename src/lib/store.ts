import { promises as fs } from "fs";
import path from "path";

/**
 * Like counters stored in a single JSON file, plus the IP hashes used to count
 * each visitor once per day. The filesystem is the store — fine for a
 * self-hosted single-instance deploy.
 */

const FILE = path.join(process.cwd(), ".data", "counters.json");
const TTL = 24 * 60 * 60 * 1000;

export type Kind = "likes";

interface Data {
  likes: Record<string, number>;
  /** "ipHash:kind:slug" -> expiry timestamp */
  seen: Record<string, number>;
}

const EMPTY: Data = { likes: {}, seen: {} };

async function read(): Promise<Data> {
  try {
    return { ...EMPTY, ...JSON.parse(await fs.readFile(FILE, "utf8")) };
  } catch {
    return { ...EMPTY };
  }
}

async function write(data: Data): Promise<void> {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(data, null, 2), "utf8");
}

/** Client IP from platform proxy headers. */
export function getIp(headers: Headers): string {
  const fwd = headers.get("x-forwarded-for");
  return (fwd ? fwd.split(",")[0].trim() : null) ?? headers.get("x-real-ip") ?? "unknown";
}

/** Hash the IP so raw addresses are never written to disk. */
export async function hashIp(ip: string): Promise<string> {
  const buf = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`${process.env.COUNTER_SALT ?? "salt"}:${ip}`),
  );
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .slice(0, 16)
    .join("");
}

/** Increment once per visitor per day. Returns the new count. */
export async function bump(kind: Kind, slug: string, ip: string): Promise<number> {
  const data = await read();
  const now = Date.now();

  // Drop expired dedupe keys so the file can't grow forever.
  for (const [k, exp] of Object.entries(data.seen)) {
    if (exp <= now) delete data.seen[k];
  }

  const key = `${await hashIp(ip)}:${kind}:${slug}`;
  if (!data.seen[key]) {
    data.seen[key] = now + TTL;
    data[kind][slug] = (data[kind][slug] ?? 0) + 1;
    await write(data);
  }

  return data[kind][slug] ?? 0;
}

/** Current counts for all projects. */
export async function counts(): Promise<{ likes: Record<string, number> }> {
  return { likes: (await read()).likes };
}
