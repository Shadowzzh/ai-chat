"use client";

import { Button } from "@/components/ui/button";
import { usePopupAuth } from "@/lib/popupAuth";
import { cn } from "@/lib/utils";
import { useSession } from "next-auth/react";
import { useState } from "react";

interface PopupAuthButtonProps {
	provider: "github" | "google";
	children?: React.ReactNode;
	onSuccess?: () => void;
	onError?: (error: string) => void;
	className?: string;
	btnProps?: React.ComponentProps<typeof Button>;
}

export function PopupAuthButton({
	provider,
	children,
	onSuccess,
	onError,
	btnProps,
	className,
}: PopupAuthButtonProps) {
	const [isLoading, setIsLoading] = useState(false);
	const { update } = useSession();
	const { handlePopupAuth } = usePopupAuth();

	const handleLogin = () => {
		if (isLoading || btnProps?.disabled) return;

		setIsLoading(true);

		handlePopupAuth(
			provider,
			async () => {
				// 登录成功
				await update(); // 更新会话状态
				setIsLoading(false);
				onSuccess?.();
			},
			(error) => {
				// 登录失败
				console.error(error);
				setIsLoading(false);
				onError?.(error);
			},
			() => {
				// 用户取消登录
				setIsLoading(false);
			},
		);
	};

	return (
		<Button
			variant="outline"
			type="button"
			className={cn(className)}
			onClick={handleLogin}
			{...btnProps}
			disabled={isLoading || btnProps?.disabled}
		>
			{isLoading && (
				<div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
			)}
			{children}
		</Button>
	);
}
