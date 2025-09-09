import { HelpCircle, Search, Settings } from "lucide-react";
import type * as React from "react";

import {
	SidebarGroup,
	SidebarGroupContent,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";

// const items = [
// {
// 	title: "设置",
// 	url: "#",
// 	icon: Settings,
// },
// {
// 	title: "获取帮助",
// 	url: "#",
// 	icon: HelpCircle,
// },
// {
// 	title: "搜索",
// 	url: "#",
// 	icon: Search,
// },
// ];

export function NavSecondary({
	...props
}: React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
	return (
		<SidebarGroup {...props}>
			<SidebarGroupContent>
				{/* <SidebarMenu>
					{items.map((item) => (
						<SidebarMenuItem key={item.title}>
							<SidebarMenuButton asChild>
								<a href={item.url}>
									<item.icon />
									<span>{item.title}</span>
								</a>
							</SidebarMenuButton>
						</SidebarMenuItem>
					))}
				</SidebarMenu> */}
			</SidebarGroupContent>
		</SidebarGroup>
	);
}
