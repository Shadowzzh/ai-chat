"use client";

import { Thread } from "@/components/assistant-ui/thread";
import { cn } from "@/lib/utils";
import type { Message } from "@/server/db/schema";
import { api } from "@/trpc/react";
import { AssistantRuntimeProvider } from "@assistant-ui/react";
import {
	AssistantChatTransport,
	useChatRuntime,
} from "@assistant-ui/react-ai-sdk";
import type { UIMessage } from "ai";
import { useQueryState } from "nuqs";

const AssistantRender = (props: {
	data?: Message[];
	conversationId: string | null;
}) => {
	const { data, conversationId } = props;

	const messages: UIMessage[] =
		data?.map((msg) => ({
			id: msg.id,
			role: msg.role as "user" | "assistant",
			parts: msg.content,
		})) || [];

	const body = {
		...{ conversationId: conversationId ? conversationId : undefined },
	};

	const runtime = useChatRuntime({
		transport: new AssistantChatTransport({
			api: "/api/chat",
			body,
		}),
		messages,
	});

	return (
		<AssistantRuntimeProvider runtime={runtime}>
			<Thread />
		</AssistantRuntimeProvider>
	);
};

export const Assistant = () => {
	const [conversationId] = useQueryState("conversationId");

	const { data, isLoading } = api.conversation.getMessages.useQuery(
		conversationId!,
		{ enabled: !!conversationId },
	);

	if (isLoading) {
		return <div className={cn("p-4")}>Loading...</div>;
	}

	return (
		<AssistantRender
			key={conversationId}
			data={data}
			conversationId={conversationId}
		/>
	);
};
