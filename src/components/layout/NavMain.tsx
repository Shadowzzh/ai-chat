import { Button } from "@/components/ui/button";
import {
	SidebarGroup,
	SidebarGroupContent,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";

import {
	BarChart3,
	CirclePlus,
	Folder,
	LayoutDashboard,
	List,
	Mail,
	Users,
} from "lucide-react";

const navMain = [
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
];
export function NavMain() {
	return (
		<SidebarGroup>
			<SidebarGroupContent className="flex flex-col gap-2">
				<SidebarMenu>
					<SidebarMenuItem className="flex items-center gap-2">
						<SidebarMenuButton
							tooltip="快速创建"
							className="min-w-8 bg-primary text-primary-foreground duration-200 ease-linear hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground"
						>
							<CirclePlus fill="currentColor" />
							<span>快速创建</span>
						</SidebarMenuButton>
						<Button
							size="icon"
							className="size-8 group-data-[collapsible=icon]:opacity-0"
							variant="outline"
						>
							<Mail />
							<span className="sr-only">收件箱</span>
						</Button>
					</SidebarMenuItem>
				</SidebarMenu>
				<SidebarMenu>
					{navMain.map((item) => (
						<SidebarMenuItem key={item.title}>
							<SidebarMenuButton tooltip={item.title}>
								{item.icon && <item.icon />}
								<span>{item.title}</span>
							</SidebarMenuButton>
						</SidebarMenuItem>
					))}
				</SidebarMenu>
			</SidebarGroupContent>
		</SidebarGroup>
	);
}
