import Logo from "@/assets/logo.svg";
import { NavMain } from "@/components/layout/NavMain";
import { NavSecondary } from "@/components/layout/NavSecondary";
import { NavUser } from "@/components/layout/NavUser";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import type * as React from "react";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	return (
		<Sidebar collapsible="icon" {...props}>
			<SidebarHeader>
				<SidebarMenu>
					<SidebarMenuItem className={cn("flex items-center gap-2")}>
						{/* <SidebarMenuButton
							asChild
							className="data-[slot=sidebar-menu-button]:!p-1.5"
						> */}
						<Image
							className={cn("w-8", "object-contain")}
							src={Logo}
							alt="logo"
						/>
						<span className="font-semibold text-base">Gen Image.</span>
						{/* </SidebarMenuButton> */}
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarHeader>

			<SidebarContent>
				<NavMain />
				{/* <NavDocuments items={data.documesnts} /> */}
				<NavSecondary className="mt-auto" />
			</SidebarContent>

			<SidebarFooter>
				<NavUser />
			</SidebarFooter>
		</Sidebar>
	);
}
