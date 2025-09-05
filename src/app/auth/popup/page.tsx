"use client";

import { useSession } from "next-auth/react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function PopupLogin() {
	const { data: session, status } = useSession();
	const searchParams = useSearchParams();
	const provider = searchParams.get("provider");

	useEffect(() => {
		if (status === "loading") return;

		if (!provider) {
			window.close();
			return;
		}

		if (!session) {
			// 触发对应提供商的登录
			signIn(provider).catch((error) => {
				console.error("登录失败:", error);
				if (window.opener) {
					window.opener.postMessage(
						{ type: "AUTH_ERROR", error: error.message || "登录失败" },
						window.location.origin,
					);
				}
				window.close();
			});
		} else {
			// 登录成功，通知父窗口
			if (window.opener) {
				window.opener.postMessage(
					{ type: "AUTH_SUCCESS" },
					window.location.origin,
				);
			}
			window.close();
		}
	}, [session, status, provider]);

	const getProviderName = (provider: string) => {
		const names: Record<string, string> = {
			github: "GitHub",
			google: "Google",
		};
		return names[provider] || provider;
	};

	return (
		<div className="flex min-h-screen items-center justify-center bg-background">
			<div className="flex flex-col items-center space-y-4">
				<div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
				<div className="text-muted-foreground text-sm">
					{status === "loading"
						? "检查登录状态..."
						: `正在跳转到 ${getProviderName(provider || "")}...`}
				</div>
			</div>
		</div>
	);
}
