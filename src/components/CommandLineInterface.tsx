"use client";

import React, { useEffect, useRef, useState } from "react";
import { themes } from "@/lib/constants";
import DraggableWrapper from "./DraggableWrapper";
import { callbacks, getCommand, highlightLinks } from "@/lib/cliHandlers";
import { CLIProps, Command } from "@/interfaces/cli";

function CommandLineInterface({ setView }: CLIProps) {
  const [history, setHistory] = useState<Command[]>([]);
  const [input, setInput] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [idx, setIdx] = useState<number>(history.length);
  const [tempValue, setTempValue] = useState<string>("");
  const [theme, setTheme] = useState<keyof typeof themes>("dark");

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (history.length)
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const display = (
    command: { command: string; type: number; args: string[] },
    response: string
  ) => {
		let index = 0;

		const interval = setInterval(() => {
		if (index < response.length) {
			const ch = response.charAt(index);

			setHistory((prev) => {
			const arr = [...prev];
			const curr = arr[arr.length - 1];
			const updatedResponse = curr.response + ch;
			arr[arr.length - 1] = { cmd: command, response: updatedResponse };
			return arr;
			});

			index++;
		} else {
			clearInterval(interval);
			setIsTyping(false);
			setTimeout(() => handleFocus(), 0);
		}
		}, 35);
  };

   useEffect(() => setTheme(localStorage.getItem("cli-theme") ?? "dark"), []);
   useEffect(() => setIdx(history.length - 1), [history]);

  const changeTheme = (theme: string) => {
    setTheme(theme);
	localStorage.setItem("cli-theme",theme);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const text = input.trim().toLowerCase();
      setInput("");

      if (!text) return;

      if (text === "clear" || text === "cls") {
        setHistory([]);
        return;
      }

      if (text === "close") {
        const closeCmd = { command: text, type: 1, args: [] };

        setHistory((prev) => [...prev, { cmd: closeCmd, response: "" }]);
        setIsTyping(true);

        display(closeCmd, "Closing Terminal...");
        setTimeout(() => {
          setView("gui");
        }, 2000);

        return;
      }

      const command = getCommand(text) ?? null;
      if (text.startsWith("theme")) {
        if (text.split(" ").length > 2 || !themes[text.split(" ")[1]]) {
          if (command) command.response = "";
        } else changeTheme(text.split(" ")[1]);
      }

      setIsTyping(true);

      const log: Command = {
        cmd: {
          command: command?.cmd ?? text,
          type: command?.cmd?.split(" ").length === 1 ? 1 : 2,
          args: command?.cmd?.split(" ").slice(1) || [],
        },
        response: "",
      };

      setHistory((prev) => [...prev, log]);
      const dnfResponse = `Unknown command: ${text}\nType 'help' to see a list of available commands.`;

      display(log.cmd, command?.response ?? dnfResponse);

      setTimeout(() => {
        const callback = callbacks[command?.cmd ?? text];
        if (callback) callback();
      }, 2000);
    } else if (["ArrowDown", "ArrowUp"].includes(e.key)) {
      if (inputRef.current) setTempValue(inputRef.current.value);

      let newIndex: number = idx;

      if (e.key === "ArrowUp") {
        if (idx - 1 >= 0) newIndex = idx - 1;
      } else if (e.key === "ArrowDown") {
        if (idx + 1 < history.length) newIndex = idx + 1;
      }

      setIdx(newIndex);
      const command =
        idx === history.length
          ? tempValue
          : history[newIndex]?.cmd.command ?? "";
      if (inputRef.current) {
        inputRef.current.value = command;
      }
    }
  };

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  const handleMoveCLI = (e: React.MouseEvent<HTMLDivElement>) => {
    console.log(e.target);
  };

  return (
    <div className="h-full w-full absolute top-0 left-0 bg-black/60 overflow-hidden z-51">
      <DraggableWrapper id="cli-window" dragHandleSelector=".draggable">
        <div
          className="h-[80vh] w-[80vw] mx-auto my-12 min-w-[30rem] shadow-black shadow-xl rounded-lg"
          onMouseDown={handleMoveCLI}
        >
          <div
            className={`draggable focus:outline-none w-full flex items-center justify-between px-6 h-10 rounded-t-lg select-none`}
            style={{ backgroundColor: themes[theme].head }}
          >
            <p className="text-sm">Command-Line Interface</p>
            <div
              id="control-btn"
              className="text-xl font-extralight flex gap-1 items-center cursor-pointer"
            >
              <span className="text-green-500">●</span>
              <span className="text-yellow-300">●</span>
              <span
                className="text-red-600"
                id="close-btn"
                onClick={() => setView("gui")}
              >
                ●
              </span>
            </div>
          </div>

          <div
            className={`h-full text-white font-mono p-8 rounded-b-lg text-sm overflow-y-auto
						[&::-webkit-scrollbar]:w-1
						[&::-webkit-scrollbar-track]:rounded-full
						[&::-webkit-scrollbar-track]:bg-gray-100
						[&::-webkit-scrollbar-thumb]:rounded-full
						[&::-webkit-scrollbar-thumb]:bg-gray-300
						dark:[&::-webkit-scrollbar-track]:bg-neutral-700
						dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500
					`}
            style={{ backgroundColor: themes[theme].body }}
            onClick={handleFocus}
          >
            <div className="whitespace-pre-wrap">
              {history.map((prompt, index) => {
                return (
                  <div
                    key={index}
                    className="mb-4"
                    style={{ color: themes[theme].text }}
                  >
                    <div>
                      <span>❯ {prompt.cmd.command}</span>
                    </div>
                    {highlightLinks(prompt.cmd, prompt.response)}
                  </div>
                );
              })}
            </div>
            <div ref={bottomRef}></div>
            <div className="flex" style={{ color: themes[theme].text }}>
              <span className="mr-2">❯ </span>
              <input
                disabled={isTyping}
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                spellCheck={false}
                className="bg-transparent outline-none w-full"
                autoFocus
                autoComplete="off"
                onKeyDown={handleKeyPress}
                id="input"
              />
            </div>
          </div>
        </div>
      </DraggableWrapper>
    </div>
  );
}

export default CommandLineInterface;
