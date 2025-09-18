"use client";
import type * as React from "react";

import {
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { api } from "@/trpc/react";
import { useQueryState } from "nuqs";

export function NavChat({
	...props
}: React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
	const { data: conversations = [] } =
		api.conversation.getConversations.useQuery();

	const [_, setConversationId] = useQueryState("conversationId");

	const handleSelectConversation = (id: string) => {
		setConversationId(id);
	};

	return (
		<SidebarGroup {...props}>
			<SidebarGroupContent>
				{conversations.length > 0 && (
					<SidebarGroupLabel>聊天记录</SidebarGroupLabel>
				)}

				<SidebarMenu>
					{conversations.map((item) => (
						<SidebarMenuItem key={item.id}>
							<SidebarMenuButton
								className={cn("cursor-pointer")}
								tooltip={item.title}
								onClick={() => handleSelectConversation(item.id)}
							>
								<span>{item.title}</span>
							</SidebarMenuButton>
						</SidebarMenuItem>
					))}
				</SidebarMenu>
			</SidebarGroupContent>
		</SidebarGroup>
	);
}
