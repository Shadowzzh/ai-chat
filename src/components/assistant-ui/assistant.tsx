"use client";

import { Thread } from "@/components/assistant-ui/thread";
import { ThreadList } from "@/components/assistant-ui/thread-list";
import { AssistantRuntimeProvider } from "@assistant-ui/react";
import { useChatRuntime } from "@assistant-ui/react-ai-sdk";

export const Assistant = () => {
	const runtime = useChatRuntime();

	return (
		<AssistantRuntimeProvider runtime={runtime}>
			<div className="">
				{/* <ThreadList /> */}
				<Thread />
			</div>
		</AssistantRuntimeProvider>
	);
};
