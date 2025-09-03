"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useSidebar } from "@/components/ui/sidebar";
import { mergeWithDefaults } from "@/lib/utils";
import { Bell, CreditCard, LogOut, UserRound } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

const defaultUserData = {
	name: "匿名用户",
	email: "-",
	image: "",
};

export function NavUserContent() {
	const { isMobile } = useSidebar();
	const { data: session } = useSession();

	const user = mergeWithDefaults(defaultUserData, session?.user);

	return (
		<DropdownMenuContent
			className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
			side={isMobile ? "bottom" : "right"}
			align="end"
			sideOffset={4}
		>
			<DropdownMenuLabel className="p-0 font-normal">
				<div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
					<Avatar className="h-8 w-8 rounded-lg">
						<AvatarImage src={user.image} alt={user.name} />
						<AvatarFallback className="rounded-lg">CN</AvatarFallback>
					</Avatar>
					<div className="grid flex-1 text-left text-sm leading-tight">
						<span className="truncate font-medium">{user.name}</span>
						<span className="truncate text-muted-foreground text-xs">
							{user.email}
						</span>
					</div>
				</div>
			</DropdownMenuLabel>
			<DropdownMenuSeparator />
			<DropdownMenuGroup>
				<DropdownMenuItem>
					<UserRound />
					账户
				</DropdownMenuItem>
				<DropdownMenuItem>
					<CreditCard />
					账单
				</DropdownMenuItem>
				<DropdownMenuItem>
					<Bell />
					通知
				</DropdownMenuItem>
			</DropdownMenuGroup>
			<DropdownMenuSeparator />
			<DropdownMenuItem onClick={() => signOut({ redirectTo: "/login" })}>
				<LogOut />
				登出
			</DropdownMenuItem>
		</DropdownMenuContent>
	);
}
