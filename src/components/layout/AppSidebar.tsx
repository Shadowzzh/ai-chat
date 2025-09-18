import Logo from "@/assets/logo.svg";
import { NavChat } from "@/components/layout/NavChat";
import { NavMain } from "@/components/layout/NavMain";
import { NavUser } from "@/components/layout/NavUser";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import Image from "next/image";
import type * as React from "react";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	return (
		<Sidebar collapsible="icon" {...props}>
			<SidebarHeader
				className={cn(
					"flex h-12 flex-row items-center gap-2",
					"overflow-hidden",
				)}
			>
				<Image className={cn("w-8", "object-contain")} src={Logo} alt="logo" />

				<span
					className={cn(
						"font-semibold text-base",
						" whitespace-nowrap",
						"group-data-[state=collapsed]:hidden",
					)}
				>
					Gen Image.
				</span>
			</SidebarHeader>

			<SidebarContent>
				<NavMain />
				<NavChat />
			</SidebarContent>

			<SidebarFooter>
				<NavUser />
			</SidebarFooter>
		</Sidebar>
	);
}
