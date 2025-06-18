"use client";

import React, { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import commands from "@/lib/commands.json"
import { githubURL, linkedinURL } from "@/lib/constants";
// import DraggableWrapper from "./DraggableWrapper";

interface Command {
  cmd: string;
  response: string;
}

const getCommand = (cmd: string) => {
	const command = commands.find(c => c.cmd === cmd);
	return command ?? null; 
} 

interface CLIProps {
	setView: Dispatch<SetStateAction<"cli" | "gui">>;
}

function CommandLineInterface({ setView }: CLIProps) {

	const [history, setHistory] = useState<Command[]>([]);
	const [input, setInput] = useState<string>("");
	const [isTyping, setIsTyping] = useState<boolean>(false);

	const bottomRef = useRef<HTMLDivElement | null>(null);
	const inputRef = useRef<HTMLInputElement | null>(null);
	
	const toGithub = () => {
		window.open(githubURL,"_blank","noopener,noreferrer");
	}

	const toLinkedin = () => {
		window.open(linkedinURL,"_blank","noopener,noreferrer");
	}

	const callbacks: Record<string,() => void> = {
		"cd github": toGithub,
		"cd linkedin": toLinkedin
	}
	
	useEffect(() => {
		if (history.length) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [history])

	const display = async (command: string, response: string) => {
		let index = 0;

		const interval = setInterval(() => {
			if (index < response.length){
				const ch = response.charAt(index);

				setHistory(prev => {
					const arr = [...prev];
					const curr = arr[arr.length - 1];
					const updatedResponse = (curr.response + "") + ch;
					arr[arr.length - 1] = { cmd: command, response: updatedResponse };
					return arr;
				})
				
				index++;
			}
			else {
				clearInterval(interval);
				setIsTyping(false);
				setTimeout(() => handleFocus(), 0);
			}
		},35);
	}

	const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Enter"){
			const text = input.trim().toLowerCase();
			setInput("");

			if (!text) return;

			if (text === "clear" || text === "cls"){
				setHistory([]);
				return;
			}
			
			setIsTyping(true);
			const command = getCommand(text) ?? null;

			const log: Command = {
				"cmd": command?.cmd ?? text,
				"response": ""
			}

			setHistory((prev) => [...prev, log]);
			const dnfResponse = `Unknown command: ${text}\nType 'help' to see a list of available commands.`;

			display(command?.cmd ?? text, command?.response ?? dnfResponse);

			setTimeout(() => {
				const callback = callbacks[command?.cmd ?? text]
				if (callback) callback();
			},2000);
		}
	}

	const handleFocus = () => {
		inputRef.current?.focus();
	}

	const handleMoveCLI = (e: React.MouseEvent<HTMLDivElement>) => {
		console.log(e.target);
	}



  return (
	<div className="h-full w-full absolute top-0 left-0 bg-black/60">
		{/* <DraggableWrapper id="cli-window" dragHandleSelector=".draggable"> */}
			<div 
				className="h-[80vh] m-12 min-w-[30rem] shadow-black shadow-xl rounded-lg" 
				onMouseDown={handleMoveCLI}
			>

				<div className="draggable w-full flex items-center justify-between px-6 bg-[#222222] h-10 rounded-t-lg">
					<p className="text-sm">Command-Line Interface</p>
					<div className="text-xl font-extralight flex gap-1 items-center cursor-pointer">
						<span className="text-green-500">●</span>
						<span className="text-yellow-300">●</span>
						<span className="text-red-600" onClick={() => setView('gui')}>●</span>
					</div>
				</div>

				<div 
					className="bg-[#000000] h-full text-white font-mono p-8 rounded-b-lg text-sm overflow-y-auto
						[&::-webkit-scrollbar]:w-1
						[&::-webkit-scrollbar-track]:rounded-full
						[&::-webkit-scrollbar-track]:bg-gray-100
						[&::-webkit-scrollbar-thumb]:rounded-full
						[&::-webkit-scrollbar-thumb]:bg-gray-300
						dark:[&::-webkit-scrollbar-track]:bg-neutral-700
						dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500
					"
					onClick={handleFocus}
				>
					<div className="whitespace-pre-wrap">
						{
							history.map((prompt, index) => (
								<div key={index} className="mb-4">
									<div>
										<span>❯ {prompt.cmd}</span>
									</div>
									<div>{prompt.response}</div>
								</div>
							))
						}
					</div>
					<div ref={bottomRef}></div>	
					<div className="flex">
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
		{/* </DraggableWrapper> */}
	</div>	
  );
}

export default CommandLineInterface;
