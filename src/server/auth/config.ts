import { DrizzleAdapter } from "@auth/drizzle-adapter";
import type { DefaultSession, NextAuthConfig } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import Resend from "next-auth/providers/resend";

import { env } from "@/env";
import { checkUserStatus } from "@/server/api/routers/auth";
import { db } from "@/server/db";
import {
	accounts,
	sessions,
	users,
	verificationTokens,
} from "@/server/db/schema";
import bcrypt from "bcryptjs";

/**
 * Module augmentation for `next-auth` types. Allows us to add custom properties to the `session`
 * object and keep type safety.
 *
 * @see https://next-auth.js.org/getting-started/typescript#module-augmentation
 */
declare module "next-auth" {
	interface Session extends DefaultSession {
		user: {
			id: string;
			passwordSet: boolean;
			/**  */
			passwordSetupAutoPrompt: boolean;
			// ...other properties
			// role: UserRole;
		} & DefaultSession["user"];
	}

	// interface User {
	//   // ...other properties
	//   // role: UserRole;
	// }
}

// const agent = new SocksProxyAgent("socks5://127.0.0.1:49402");
/**
 * Options for NextAuth.js used to configure adapters, providers, callbacks, etc.
 *
 * @see https://next-auth.js.org/configuration/options
 */
export const authConfig = {
	trustHost: true, // 关键，确保 NextAuth 知道当前 host 是可信的
	session: {
		strategy: "jwt", // 使用 JWT 策略以支持 Credentials provider
		maxAge: 90 * 24 * 60 * 60, // 3个月 (90天)
		updateAge: 30 * 24 * 60 * 60, // 1个月 (30天)
	},
	providers: [
		GithubProvider({
			clientId: env.GITHUB_ID,
			clientSecret: env.GITHUB_SECRET,
		}),
		GoogleProvider({
			clientId: env.GOOGLE_CLIENT_ID,
			clientSecret: env.GOOGLE_CLIENT_SECRET,
		}),
		Resend({
			apiKey: env.AUTH_RESEND_KEY,
			from: env.EMAIL_FROM,
		}),
		CredentialsProvider({
			name: "credentials",
			credentials: {
				email: { label: "邮箱", type: "email" },
				password: { label: "密码", type: "password" },
			},
			async authorize(credentials) {
				if (!credentials?.email || !credentials?.password) {
					return null;
				}

				const user = await db.query.users.findFirst({
					where: (users, { eq }) =>
						eq(users.email, credentials.email as string),
				});

				if (!user || !user.password) {
					return null;
				}

				const isPasswordValid = await bcrypt.compare(
					credentials.password as string,
					user.password,
				);

				if (!isPasswordValid) {
					return null;
				}

				return {
					id: user.id,
					email: user.email,
					name: user.name,
					image: user.image,
					passwordSet: Boolean(user.password),
				};
			},
		}),
		// Nodemailer({
		// 	server: {
		// 		pool: true,
		// 		maxConnections: 1,
		// 		maxMessages: 100,
		// 		rateDelta: 20000,
		// 		rateLimit: 5,

		// 		connectionTimeout: 10 * 1000,
		// 		greetingTimeout: 5000,
		// 		socketTimeout: 10000,

		// 		host: env.EMAIL_SERVER_HOST,
		// 		port: env.EMAIL_SERVER_PORT,
		// 		secure: env.EMAIL_SERVER_SECURE,

		// 		auth: {
		// 			user: env.EMAIL_SERVER_USER,
		// 			pass: env.EMAIL_SERVER_PASSWORD,
		// 		},
		// 	},
		// 	from: env.EMAIL_FROM,
		// 	async sendVerificationRequest({ identifier, url, provider }) {
		// 		const transport = createTransport(provider.server);
		// 		await transport.sendMail({
		// 			to: identifier,
		// 			from: provider.from,
		// 			subject: "登录链接 - AI Chat Next",
		// 			html: `<p>点击以下链接登录：</p><p><a href="${url}">${url}</a></p>`,
		// 		});
		// 	},
		// }),
		/**
		 * ...add more providers here.
		 *
		 * Most other providers require a bit more work than the Discord provider. For example, the
		 * GitHub provider requires you to add the `refresh_token_expires_in` field to the Account
		 * model. Refer to the NextAuth.js docs for the provider you want to use. Example:
		 *
		 * @see https://next-auth.js.org/providers/github
		 */
	],
	adapter: DrizzleAdapter(db, {
		usersTable: users,
		accountsTable: accounts,
		sessionsTable: sessions,
		verificationTokensTable: verificationTokens,
	}),
	callbacks: {
		async signIn({ user, account }) {
			if (account?.provider === "credentials" && user?.id) {
				return true;
			}
			return true;
		},
		async jwt({ token, user }) {
			if (user) {
				token.id = user.id;
			}
			return token;
		},
		async session({ session, token }) {
			if (token.id) {
				const res = await checkUserStatus(db, token.id as string);

				return {
					...session,
					user: {
						...session.user,
						id: token.id as string,
						...res,
					},
				};
			}

			return {
				...session,
				user: {
					...session.user,
					id: token.id as string,
					passwordSet: false,
					passwordSetupAutoPrompt: false,
				},
			};
		},
	},
} satisfies NextAuthConfig;
