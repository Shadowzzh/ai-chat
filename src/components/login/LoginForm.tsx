"use client";

import { PopupAuthButton } from "@/components/auth/PopupAuthButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Github, Loader2Icon } from "lucide-react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm({
	className,
	...props
}: React.ComponentProps<"div">) {
	const [isRegister, setIsRegister] = useState(false);
	const [email, setEmail] = useState("");
	const router = useRouter();

	const [isEmailLoading, setIsEmailLoading] = useState(false);
	const [emailSent, setEmailSent] = useState(false);

	const disabled = isEmailLoading;

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!email) return;

		setIsEmailLoading(true);
		try {
			const result = await signIn("resend", {
				email,
				callbackUrl: "/",
				redirect: false,
			});

			if (result?.ok) {
				setEmailSent(true);
			} else {
				console.error("邮箱登录失败:", result?.error);
			}
		} catch (error) {
			console.error("邮箱登录错误:", error);
		} finally {
			setIsEmailLoading(false);
		}
	};

	return (
		<div className={cn("flex flex-col gap-6", className)} {...props}>
			<form>
				<div className="flex flex-col gap-6">
					<div className="flex flex-col items-center gap-2">
						<h1 className="font-bold text-xl">欢迎回来</h1>
					</div>
					<div className="flex flex-col gap-6">
						<div className="grid gap-3">
							<Label htmlFor="email">邮箱</Label>
							<Input
								id="email"
								type="email"
								placeholder="m@example.com"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								autoComplete="email"
								required
							/>
						</div>

						<Button
							disabled={!email || isEmailLoading}
							type="submit"
							className="w-full"
							onClick={handleSubmit}
						>
							{isEmailLoading && <Loader2Icon className="animate-spin" />}
							登录
						</Button>
					</div>
					<div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-border after:border-t">
						<span className="relative z-10 bg-background px-2 text-muted-foreground">
							或者
						</span>
					</div>
					<div className="grid gap-4 sm:grid-cols-1">
						<PopupAuthButton
							provider="github"
							className="w-full"
							btnProps={{
								disabled,
							}}
							onSuccess={() => {
								router.push("/");
							}}
						>
							<Github />
							Github 登录
						</PopupAuthButton>
					</div>
				</div>
			</form>
			<div className="text-balance text-center text-muted-foreground text-xs *:[a]:underline *:[a]:underline-offset-4 *:[a]:hover:text-primary">
				点击继续，即表示您同意我们的<Link href="#">服务条款</Link> 和
				<Link href="#">隐私政策</Link>。
			</div>
		</div>
	);
}
