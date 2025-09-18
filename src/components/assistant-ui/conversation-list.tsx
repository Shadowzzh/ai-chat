import { cn } from "@/lib/utils";
import { api } from "@/trpc/react";
import { formatDistanceToNow } from "date-fns";
import { zhCN } from "date-fns/locale";
import { MessageSquareIcon } from "lucide-react";

export const ConversationList = ({
	onSelectConversation,
	currentConversationId,
}: {
	onSelectConversation: (id: string) => void;
	currentConversationId: string | null;
}) => {
	const { data: conversations, refetch } =
		api.conversation.getConversations.useQuery();

	return (
		<div className="flex h-full flex-col">
			<div className="border-b p-4">
				<h2 className="flex items-center gap-2 font-semibold text-lg">
					<MessageSquareIcon className="h-5 w-5" />
					对话历史
				</h2>
			</div>

			<div className="flex-1 overflow-y-auto">
				{conversations?.length === 0 ? (
					<div className="p-4 text-center text-muted-foreground">
						<p>还没有对话</p>
						<p className="mt-1 text-sm">开始新的聊天，自动创建对话</p>
					</div>
				) : (
					conversations?.map((conversation) => (
						<ConversationItem
							key={conversation.id}
							conversation={conversation}
							isActive={currentConversationId === conversation.id}
							onSelect={() => onSelectConversation(conversation.id)}
						/>
					))
				)}
			</div>
		</div>
	);
};

const ConversationItem = ({
	conversation,
	isActive,
	onSelect,
}: {
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	conversation: any;
	isActive: boolean;
	onSelect: () => void;
}) => {
	return (
		<div
			className={cn(
				`group cursor-pointer border-b p-3 hover:bg-muted/50 ${
					isActive ? "border-l-4 border-l-primary bg-muted" : ""
				}`,
			)}
		>
			<div className="flex items-center justify-between">
				<div className="flex-1">
					<div className="line-clamp-2 font-medium text-sm">
						{conversation.title}
					</div>
					<div className="mt-1 text-muted-foreground text-xs">
						{/* {conversation._count.messages} 条消息 · {" "} */}
						{formatDistanceToNow(new Date(conversation.updatedAt), {
							locale: zhCN,
							addSuffix: true,
						})}
					</div>
				</div>
			</div>
		</div>
	);
};
