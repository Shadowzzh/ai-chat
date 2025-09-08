"use client";

import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { validatePassword } from "@/lib/validation";
import { useSetPasswordStore } from "@/stores/auth/useSetPasswordStore";
import { api } from "@/trpc/react";
import { Loader2Icon } from "lucide-react";
import { useSession } from "next-auth/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

export const RequirePasswordSetup = () => {
	const { isOpen: isOpenDialog } = useSetPasswordStore();

	const session = useSession();
	const user = session.data?.user;

	const isOpen = useMemo(() => {
		if (isOpenDialog !== null) return isOpenDialog;
		if (user?.passwordSet) return false;

		return Boolean(user?.passwordSetupAutoPrompt);
	}, [isOpenDialog, user]);

	return (
		<SetPassword
			passwordSetupAutoPrompt={user?.passwordSetupAutoPrompt}
			isOpen={isOpen}
		/>
	);
};

export const SetPassword = (props: {
	isOpen: boolean | null;
	passwordSetupAutoPrompt?: boolean;
}) => {
	const { isOpen, passwordSetupAutoPrompt } = props;

	const [password, setPassword] = useState("");
	const { setIsOpen } = useSetPasswordStore();

	const { mutate: setPasswordMutation, isPending } =
		api.auth.setPassword.useMutation({
			onSuccess: () => {
				toast.success("密码设置成功");
				setIsOpen(false);
			},
			onError: (error) => {
				toast.error("密码设置失败");
				console.error("Error setting password:", error);
			},
		});

	const { mutate: setPasswordSetupAutoPrompt } =
		api.auth.deferPasswordSetup.useMutation();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (isPending) return;

		const { isValid, errors } = validatePassword(password);

		if (!isValid) {
			toast.error(errors.join(", "));
			return;
		}

		setPasswordMutation({ password });
	};

	const handleNextTime = (e: React.FormEvent) => {
		e.preventDefault();
		setIsOpen(false);

		if (passwordSetupAutoPrompt === true) {
			setPasswordSetupAutoPrompt();
		}
	};

	return (
		<Dialog open={isOpen ?? undefined} onOpenChange={setIsOpen}>
			<form onSubmit={handleSubmit}>
				<DialogContent
					className="ring-4 ring-neutral-200/80 sm:max-w-md"
					onKeyDown={(e) => {
						if (e.key === "Enter" && !e.shiftKey && !isPending) {
							handleSubmit(e);
						}
					}}
				>
					<DialogHeader>
						<DialogTitle>设置密码</DialogTitle>
						<DialogDescription>
							请设置一个密码，你下次就可以用密码登录了。
						</DialogDescription>
					</DialogHeader>
					<div className="flex items-center gap-2">
						<div className="grid flex-1 gap-2">
							<Label htmlFor="link" className="sr-only">
								Link
							</Label>

							<Input
								id="link"
								type="password"
								placeholder="至少 6 位字符，不包含特殊字符。"
								disabled={isPending}
								value={password}
								maxLength={20}
								onChange={(e) => setPassword(e.target.value)}
								required
								autoComplete="current-password"
							/>
						</div>
					</div>

					<DialogFooter>
						<DialogClose asChild>
							<Button
								className="cursor-pointer"
								type="button"
								variant="secondary"
								onClick={handleNextTime}
							>
								下次一定
							</Button>
						</DialogClose>

						<Button
							className="cursor-pointer"
							type="submit"
							onClick={handleSubmit}
							disabled={isPending}
						>
							{isPending && <Loader2Icon className="animate-spin" />}
							提交
						</Button>
					</DialogFooter>
				</DialogContent>
			</form>
		</Dialog>
	);
};
