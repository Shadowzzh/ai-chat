import { google } from "@ai-sdk/google";
import { convertToModelMessages, streamText } from "ai";

export async function POST(req: Request) {
	const { messages } = await req.json();

	const result = streamText({
		model: google("models/gemini-1.5-flash"),
		messages: convertToModelMessages(messages),
	});

	return result.toUIMessageStreamResponse();
}
