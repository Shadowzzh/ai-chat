import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import type { db as dbType } from "@/server/db";
import { users } from "@/server/db/schema";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import z from "zod";

export async function checkUserPassword(db: typeof dbType, userId: string) {
	const user = await db.query.users.findFirst({
		where: (users, { eq }) => eq(users.id, userId),
	});

	return Boolean(user?.password);
}

export async function checkUserStatus(db: typeof dbType, userId: string) {
	const user = await db.query.users.findFirst({
		where: (users, { eq }) => eq(users.id, userId),
	});

	return {
		passwordSet: Boolean(user?.password),
		passwordSetupAutoPrompt: Boolean(user?.passwordSetupAutoPrompt),
	};
}

const registerSchema = z.object({
	email: z.string().email("请输入有效的邮箱地址"),
	password: z.string().min(6, "密码至少需要6个字符"),
});

const checkUserSchema = z.object({
	email: z.string().email(),
});

const passwordSchema = z.object({
	password: z.string().min(6, "密码至少需要6个字符"),
});

export const authRouter = createTRPCRouter({
	register: publicProcedure
		.input(registerSchema)
		.mutation(async ({ input, ctx }) => {
			const { email, password } = input;

			const existingUser = await ctx.db.query.users.findFirst({
				where: (users, { eq }) => eq(users.email, email),
			});

			if (existingUser) {
				throw new Error("该邮箱已被注册");
			}

			const newUser = await ctx.db
				.insert(users)
				.values({
					email,
					password,
					emailVerified: new Date(),
				})
				.returning({
					id: users.id,
					name: users.name,
					email: users.email,
				});

			return {
				message: "注册成功",
				user: newUser[0],
			};
		}),

	checkEmail: publicProcedure
		.input(checkUserSchema)
		.query(async ({ input, ctx }) => {
			const { email } = input;

			const user = await ctx.db.query.users.findFirst({
				where: (users, { eq }) => eq(users.email, email),
				columns: {
					id: true,
					email: true,
				},
			});

			return {
				exists: !!user,
			};
		}),

	getUserByEmail: publicProcedure
		.input(checkUserSchema)
		.query(async ({ ctx, input }) => {
			const user = await ctx.db.query.users.findFirst({
				where: (users, { eq }) => eq(users.email, input.email),
			});

			return user;
		}),

	deferPasswordSetup: publicProcedure.mutation(async ({ ctx }) => {
		const session = ctx.session;
		if (!session?.user?.id) throw new Error("未登录或用户信息缺失");

		return await ctx.db
			.update(users)
			.set({ passwordSetupAutoPrompt: false })
			.where(eq(users.id, session.user.id));
	}),

	getPasswordStatus: publicProcedure.query(async ({ ctx }) => {
		const session = ctx.session;
		if (!session?.user?.id) throw new Error("未登录或用户信息缺失");

		return await checkUserPassword(ctx.db, session.user.id);
	}),

	setPassword: publicProcedure
		.input(passwordSchema)
		.mutation(async ({ ctx, input }) => {
			const session = ctx.session;
			if (!session?.user?.id) throw new Error("未登录或用户信息缺失");

			const saltRounds = 10;
			const hashedPassword = await bcrypt.hash(input.password, saltRounds);

			const target = await ctx.db
				.update(users)
				.set({ password: hashedPassword })
				.where(eq(users.id, session.user.id));
			return target;
		}),
});
