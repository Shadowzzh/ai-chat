"use client";

import {
	SidebarGroup,
	SidebarGroupContent,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";

import { Edit } from "lucide-react";
import { useQueryState } from "nuqs";

export function NavMain() {
	const [_, setConversationId] = useQueryState("conversationId");

	return (
		<SidebarGroup>
			<SidebarGroupContent className="flex flex-col gap-2">
				<SidebarMenu>
					<SidebarMenuItem className="flex items-center gap-2">
						<SidebarMenuButton
							className="cursor-pointer"
							tooltip="新建对话"
							onClick={() => setConversationId(null)}
						>
							<Edit />
							<span>新建对话</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarGroupContent>
		</SidebarGroup>
	);
}
