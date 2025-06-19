import commands from "./commands.json";
import { Command, LinkKey } from "@/interfaces/cli";
import { links } from "./constants";

export function highlightLinks(cmd: Command["cmd"], response: string) {
  let flag = false;

  if (cmd.type === 2 && !response.startsWith("Unknown")) {
    if (cmd.command.split(" ")[0] === "cd") {
      flag = true;
    }
  }

  if (flag) {
    return (
      <div>
        <span>{response.split(" ").slice(0, 2).join(" ")} </span>
        <a
          href={response.split(" ")[2]}
          target="_blank"
          className="text-blue-500 hover:underline hover:underline-offset-4"
        >
          {response.split(" ")[2]}
        </a>
      </div>
    );
  }

  return <p>{response}</p>;
}

export const getCommand = (cmd: string) => {
  const command = commands.find((c) => c.cmd === cmd);
  return command ?? null;
};

export const openLink = (type: LinkKey) => {
  window.open(links[type], "_blank", "noopener,noreferrer");
};

export const callbacks: Record<string, () => void> = {
    "cd github": () => openLink("github"),
    "cd linkedin": () => openLink("linkedin"),
    "cd leetcode": () => openLink("leetcode"),
  };
