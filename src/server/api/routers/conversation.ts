import { conversations } from "@/server/db/schema";
import z from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";

export const conversationRouter = createTRPCRouter({
	/** create conversation */
	createConversation: protectedProcedure
		.input(
			z.object({
				title: z.string().optional(),
			}),
		)
		.mutation(async ({ input, ctx }) => {
			const [conversationId] = await ctx.db
				.insert(conversations)
				.values({
					userId: ctx.session.user.id,
					title: input.title || "新对话",
				})
				.returning();

			return conversationId!;
		}),

	getConversations: protectedProcedure.query(async ({ ctx }) => {
		const conversation = await ctx.db.query.conversations.findMany({
			where: (conversations, { eq }) =>
				eq(conversations.userId, ctx.session.user.id),
			orderBy: (conversations, { desc }) => [desc(conversations.updatedAt)],
		});

		return conversation;
	}),

	/** find conversation by id */
	findConversationById: protectedProcedure
		.input(z.string())
		.query(async ({ input, ctx }) => {
			const conversation = await ctx.db.query.conversations.findFirst({
				where: (conversations, { eq }) => eq(conversations.id, input),
			});

			if (!conversation || conversation.userId !== ctx.session.user.id) {
				throw new Error("未找到会话");
			}

			return conversation;
		}),

	getMessages: protectedProcedure
		.input(z.string())
		.query(async ({ input, ctx }) => {
			const msgs = await ctx.db.query.messages.findMany({
				where: (messages, { eq }) => eq(messages.conversationId, input),
				orderBy: (messages, { asc }) => [asc(messages.createdAt)],
			});

			return msgs;
		}),
});
