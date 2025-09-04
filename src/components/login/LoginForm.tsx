"use client";

import { Github } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";

export function LoginForm({
	className,
	...props
}: React.ComponentProps<"div">) {
	const [isRegister, setIsRegister] = useState(false);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!email) return;

		await signIn("nodemailer", { email, callbackUrl: "/" });
		console.log("🚀 ~ handleSubmit ~ email:", email);

		if (isRegister) {
			// 处理邮箱注册逻辑
			// 调用你的注册 API
		} else {
			// 处理登录逻辑
		}
	};

	return (
		<div className={cn("flex flex-col gap-6", className)} {...props}>
			<form>
				<div className="flex flex-col gap-6">
					<div className="flex flex-col items-center gap-2">
						<h1 className="font-bold text-xl">欢迎回来</h1>
						<div className="text-center text-sm">
							还没有账户？
							<Link href="#" className="underline underline-offset-4">
								注册
							</Link>
						</div>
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
							disabled={!email}
							type="submit"
							className="w-full"
							onClick={handleSubmit}
						>
							登录
						</Button>
					</div>
					<div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-border after:border-t">
						<span className="relative z-10 bg-background px-2 text-muted-foreground">
							或者
						</span>
					</div>
					<div className="grid gap-4 sm:grid-cols-1">
						<Button
							variant="outline"
							type="button"
							className="w-full"
							onClick={() => signIn("github", { callbackUrl: "/" })}
						>
							<Github />
							Github 登录
						</Button>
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
