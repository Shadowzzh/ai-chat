import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { conversations, messages } from "@/server/db/schema";
import { api } from "@/trpc/server";
import { google } from "@ai-sdk/google";
import { type UIMessage, convertToModelMessages, streamText } from "ai";
import { eq } from "drizzle-orm";

interface Message {
	id: string;
	role: UIMessage["role"];
	parts: Part[];
}

interface Part {
	type: "text";
	text: string;
}

export const maxDuration = 30;

export async function POST(req: Request) {
	try {
		const session = await auth();
		if (!session?.user) {
			return new Response("Unauthorized", { status: 401 });
		}

		const { messages: clientMessages, conversationId } = (await req.json()) as {
			messages: Message[];
			conversationId?: string;
		};

		let currentConversationId = conversationId;
		let isNewConversation = false;

		// if no conversationId, create a new conversation
		if (!currentConversationId) {
			const userMessage = clientMessages[clientMessages.length - 1];
			const lastPartText =
				userMessage?.parts?.[userMessage?.parts.length - 1]?.text;
			const title = lastPartText?.slice(0, 50) || "新对话";

			const conversation = await api.conversation.createConversation({
				title,
			});

			currentConversationId = conversation.id;
			isNewConversation = true;
		}

		// 保存用户消息
		const userMessage = clientMessages[clientMessages.length - 1];
		if (userMessage?.role === "user") {
			await db.insert(messages).values({
				conversationId: currentConversationId,
				role: "user",
				content: userMessage.parts,
			});
		}

		const result = streamText({
			model: google("models/gemini-1.5-flash"),
			messages: convertToModelMessages(clientMessages),
			onFinish: async (result) => {
				// 保存 AI 回复
				await db.insert(messages).values({
					conversationId: currentConversationId,
					role: "assistant",
					content: result.content as [{ type: "text"; text: string }],
				});

				// 更新会话时间
				await db
					.update(conversations)
					.set({ updatedAt: new Date() })
					.where(eq(conversations.id, currentConversationId));
			},
		});

		return result.toUIMessageStreamResponse();
	} catch (error) {
		console.error("Chat API error:", error);
		return new Response("Internal Server Error", { status: 500 });
	}
}
