"use client";

import { NavUser } from "@/components/NavUser";
import { NavMain } from "@/components/layout/NavMain";
import { NavSecondary } from "@/components/layout/NavSecondary";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
	BarChart3,
	Bot,
	Building2,
	Camera,
	Database,
	FileBarChart,
	FileText,
	FileType,
	Folder,
	HelpCircle,
	LayoutDashboard,
	List,
	Search,
	Settings,
	Users,
} from "lucide-react";
import Link from "next/link";
import type * as React from "react";

const data = {
	user: {
		name: "shadcn",
		email: "m@example.com",
		avatar: "/avatars/shadcn.jpg",
	},
	navMain: [
		{
			title: "仪表板",
			url: "#",
			icon: LayoutDashboard,
		},
		{
			title: "生命周期",
			url: "#",
			icon: List,
		},
		{
			title: "分析",
			url: "#",
			icon: BarChart3,
		},
		{
			title: "项目",
			url: "#",
			icon: Folder,
		},
		{
			title: "团队",
			url: "#",
			icon: Users,
		},
	],
	navClouds: [
		{
			title: "捕获",
			icon: Camera,
			isActive: true,
			url: "#",
			items: [
				{
					title: "活跃提案",
					url: "#",
				},
				{
					title: "已归档",
					url: "#",
				},
			],
		},
		{
			title: "提案",
			icon: FileText,
			url: "#",
			items: [
				{
					title: "活跃提案",
					url: "#",
				},
				{
					title: "已归档",
					url: "#",
				},
			],
		},
		{
			title: "提示",
			icon: Bot,
			url: "#",
			items: [
				{
					title: "活跃提案",
					url: "#",
				},
				{
					title: "已归档",
					url: "#",
				},
			],
		},
	],
	navSecondary: [
		{
			title: "设置",
			url: "#",
			icon: Settings,
		},
		{
			title: "获取帮助",
			url: "#",
			icon: HelpCircle,
		},
		{
			title: "搜索",
			url: "#",
			icon: Search,
		},
	],
	documents: [
		{
			name: "数据图书馆",
			url: "#",
			icon: Database,
		},
		{
			name: "报告",
			url: "#",
			icon: FileBarChart,
		},
		{
			name: "Word助手",
			url: "#",
			icon: FileType,
		},
	],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	return (
		<Sidebar collapsible="icon" {...props}>
			<SidebarHeader>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton
							asChild
							className="data-[slot=sidebar-menu-button]:!p-1.5"
						>
							<Link href="#">
								<Building2 className="!size-5" />
								<span className="font-semibold text-base">Acme Inc.</span>
							</Link>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarHeader>
			<SidebarContent>
				<NavMain items={data.navMain} />
				{/* <NavDocuments items={data.documesnts} /> */}
				<NavSecondary items={data.navSecondary} className="mt-auto" />
			</SidebarContent>
			<SidebarFooter>
				<NavUser user={data.user} />
			</SidebarFooter>
		</Sidebar>
	);
}
