import { links } from "@/lib/constants";
import { Dispatch, SetStateAction } from "react";

export interface CLIProps {
  setView: Dispatch<SetStateAction<"cli" | "gui">>;
}

export interface Theme {
    head: string;
    body: string;
    text: string;
}

export interface Command {
  cmd: {
    command: string;
    type: number;
    args: string[];
  };
  response: string;
}

export type LinkKey = keyof typeof links;
