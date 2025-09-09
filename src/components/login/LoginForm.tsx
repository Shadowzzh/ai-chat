"use client";

import { PopupAuthButton } from "@/components/auth/PopupAuthButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { validateEmail, validatePassword } from "@/lib/validation";
import { useLogin } from "@/stores/auth/useLogin";
import { Github, Loader2Icon } from "lucide-react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export function LoginWithPassword({
	className,
	...props
}: React.ComponentProps<"div">) {
	{
		const [email, setEmail] = useState("");
		const [password, setPassword] = useState("");

		const { login, isLoading } = useLogin({
			successMessage: "登录成功！",
			errorMessage: "登录失败，请检查邮箱和密码",
		});

		const isEmailValid = validateEmail(email).isValid;
		const isPasswordValid = validatePassword(password).isValid;

		const canSubmit = Boolean(!isLoading && isEmailValid && isPasswordValid);

		const handleSubmit = async (e: React.FormEvent) => {
			e.preventDefault();
			if (!canSubmit) return;

			const result = await login("password", { email, password });

			if (result.success) {
				toast.success("登录成功");
			} else {
				if (result.error === "CredentialsSignin") {
					toast.error("邮箱或密码错误");
				} else {
					toast.error("登录失败");
				}
			}
		};

		return (
			<div className={cn("flex flex-col gap-6", className)} {...props}>
				<form>
					<div className="flex flex-col gap-6">
						<div className="flex flex-col gap-6">
							<div className="grid gap-3">
								<Label htmlFor="email">邮箱</Label>
								<Input
									id="email"
									type="email"
									placeholder="m@example.com"
									disabled={isLoading}
									value={email}
									maxLength={50}
									onChange={(e) => {
										const newEmail = e.target.value;
										setEmail(newEmail);
									}}
									autoComplete="email"
									required
								/>
							</div>

							<div className="grid gap-3">
								<Label htmlFor="email">密码</Label>
								<Input
									id="password"
									type="password"
									placeholder="密码"
									disabled={isLoading}
									value={password}
									maxLength={20}
									onChange={(e) => {
										const newPassword = e.target.value;
										setPassword(newPassword);
									}}
									autoComplete="current-password"
									required
								/>
							</div>

							<Button
								disabled={canSubmit === false}
								type="submit"
								className="w-full"
								onClick={handleSubmit}
							>
								{isLoading && <Loader2Icon className="animate-spin" />}
								登录
							</Button>
						</div>
					</div>
				</form>
			</div>
		);
	}
}

export function LoginPasswordless() {
	const router = useRouter();

	const { isLoading } = useLogin({});

	return (
		<div className={cn("flex flex-col gap-6")}>
			<form className="flex flex-col gap-6">
				<div className="grid grid-cols-2 gap-3">
					<PopupAuthButton
						provider="github"
						className="w-full"
						btnProps={{
							disabled: isLoading,
						}}
						onSuccess={() => {
							router.push("/");
						}}
					>
						<Github />
						Github 登录
					</PopupAuthButton>

					<PopupAuthButton
						provider="google"
						className="w-full"
						btnProps={{
							disabled: isLoading,
						}}
						onSuccess={() => {
							router.push("/");
						}}
					>
						<svg
							className="h-4 w-4"
							viewBox="0 0 24 24"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							aria-label="Google logo"
						>
							<title>Google logo</title>
							<path
								d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
								fill="#4285F4"
							/>
							<path
								d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
								fill="#34A853"
							/>
							<path
								d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
								fill="#FBBC05"
							/>
							<path
								d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
								fill="#EA4335"
							/>
						</svg>
						Google 登录
					</PopupAuthButton>
				</div>
			</form>
		</div>
	);
}

export function RegisterForm() {
	const [email, setEmail] = useState("");
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!email) return;

		setLoading(true);
		try {
			const result = await signIn("resend", {
				email,
				callbackUrl: "/",
				redirect: false,
			});

			if (result?.ok) {
			} else {
				console.error("邮箱登录失败:", result?.error);
			}
			toast.success("已发送验证链接，请注意查收邮箱");
		} catch (error) {
			console.error("邮箱登录错误:", error);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className={cn("flex flex-col gap-6")}>
			<form className="flex flex-col gap-6">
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
					disabled={!email || loading}
					type="submit"
					className="w-full"
					onClick={handleSubmit}
				>
					{loading && <Loader2Icon className="animate-spin" />}
					发送验证
				</Button>
			</form>
		</div>
	);
}

export function LoginForm(props: React.ComponentProps<"div">) {
	const [isRegister, setIsRegister] = useState(false);
	const { isLoading } = useLogin({});

	if (isRegister) {
		return (
			<>
				<div className="flex flex-col items-center gap-2">
					<h1 className={cn("font-bold text-xl")}>欢迎注册 🎉</h1>
					<div className="text-center text-primary/50 text-sm">
						已有账户？
						<Button
							size={"sm"}
							variant="link"
							className="cursor-pointer"
							disabled={isLoading}
							onClick={() => isLoading === false && setIsRegister(!isRegister)}
						>
							去登录
						</Button>
					</div>
				</div>
				<RegisterForm />
			</>
		);
	}

	return (
		<>
			<div className="flex flex-col items-center gap-2">
				<h1 className="font-bold text-xl">欢迎回来 🎉</h1>
				<div className="text-center text-primary/50 text-sm">
					还没有账户？
					<Button
						size={"sm"}
						variant="link"
						className="cursor-pointer"
						disabled={isLoading}
						onClick={() => isLoading === false && setIsRegister(!isRegister)}
					>
						来注册
					</Button>
				</div>
			</div>
			<LoginWithPassword />

			<div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-border after:border-t">
				<span className="relative z-10 bg-background px-2 text-muted-foreground">
					免密登录
				</span>
			</div>

			<LoginPasswordless />

			<div className="text-balance text-center text-muted-foreground text-xs *:[a]:underline *:[a]:underline-offset-4 *:[a]:hover:text-primary">
				点击继续，即表示您同意我们的<Link href="#">服务条款</Link> 和
				<Link href="#">隐私政策</Link>。
			</div>
		</>
	);
}
