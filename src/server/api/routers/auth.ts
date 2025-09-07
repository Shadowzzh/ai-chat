import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { users } from "@/server/db/schema";
import z from "zod";

const registerSchema = z.object({
	email: z.string().email("请输入有效的邮箱地址"),
	password: z.string().min(6, "密码至少需要6个字符"),
});

const checkUserSchema = z.object({
	email: z.string().email(),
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
});
