"use client";

import { api } from "@/trpc/react";
import { google } from "@ai-sdk/google";
import { useChat } from "@ai-sdk/react";
import { generateText } from "ai";
import { useState } from "react";

export const Chat = () => {
	const [input, setInput] = useState("什么是爱");
	const { messages, sendMessage } = useChat();
	console.log("🚀 ~ Chat ~ messages:", messages);

	return (
		<div className="flex flex-col ">
			{messages.map((message) => (
				<div key={message.id} className="whitespace-pre-wrap">
					{message.role === "user" ? "User: " : "AI: "}
					{message.parts.map((part, i) => {
						switch (part.type) {
							case "text":
								return <div key={`${message.id}-${i}`}>{part.text}</div>;
						}
					})}
				</div>
			))}

			<form
				onSubmit={(e) => {
					e.preventDefault();
					sendMessage({ text: input });
					setInput("");
				}}
			>
				<input
					className="fixed bottom-0 mb-8 w-full max-w-md rounded border border-zinc-300 p-2 shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
					value={input}
					placeholder="Say something..."
					onChange={(e) => setInput(e.currentTarget.value)}
				/>
			</form>
		</div>
	);
};
