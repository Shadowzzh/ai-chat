import { type AuthProvider, useLoginStore } from "@/stores/auth/useLoginStore";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

interface LoginConfig {
	onSuccess?: (provider: AuthProvider) => void;
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	onError?: (error: any, provider: AuthProvider) => void;
	successMessage?: string;
	errorMessage?: string;
}

export const useLogin = (config: LoginConfig) => {
	const router = useRouter();
	const { startLogin, finishLogin, activeProvider, canStartLogin, isLoading } =
		useLoginStore();

	const status = useLoginStore((state) => state.status);

	const login = useCallback(
		async (
			provider: AuthProvider,
			options: { email?: string; password?: string; callbackUrl?: string },
		) => {
			if (!canStartLogin(provider)) {
				return { success: false };
			}

			startLogin(provider);

			try {
				// biome-ignore lint/suspicious/noImplicitAnyLet: <explanation>
				let result;
				switch (provider) {
					case "github":
						result = await signIn("github", {
							callbackUrl: options.callbackUrl || "/",
							redirect: false,
						});
						break;

					case "password":
						result = await signIn("credentials", {
							email: options.email,
							password: options.password,
							callbackUrl: options.callbackUrl || "/",
							redirect: false,
						});
						break;

					case "resend":
						if (!options.email) {
							throw new Error("邮箱不能为空");
						}

						result = await signIn("resend", {
							email: options.email,
							callbackUrl: options.callbackUrl || "/",
							redirect: false,
						});
						break;

					default:
						throw new Error(`不支持的登录方式: ${provider}`);
				}

				const success = !result?.error;

				if (success) {
					finishLogin({ success: true });
					config.onSuccess?.(provider);

					if (provider !== "resend") {
						router.push(options.callbackUrl || "/");
					}
				} else {
					throw new Error(result?.error || "登录失败");
				}

				return { success: true };
			} catch (error) {
				const errorMessage =
					error instanceof Error ? error.message : "登录失败";

				finishLogin({
					success: false,
					error: {
						code: "LOGIN_FAILED",
						message: errorMessage,
						provider,
					},
				});

				config.onError?.(error, provider);

				return { success: false, error: errorMessage };
			}
		},
		[startLogin, finishLogin, canStartLogin, router, config],
	);

	return {
		login,
		isLoading: isLoading(), // 调用方法获取计算值
		activeProvider,
		canStartLogin,
		status,
	};
};
