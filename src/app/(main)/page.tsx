import { Assistant } from "@/components/assistant-ui/assistant";
import { Chat } from "@/components/home/Chat";
import { cn } from "@/lib/utils";

export default function Page() {
	return (
		<>
			<div
				className={cn(
					"overflow-hidden",
					"h-[calc(100vh-var(--header-height))]",
				)}
			>
				<div className="flex flex-1 flex-col">
					<div className="@container/main h- flex h-[calc(100vh-var(--header-height))] flex-1 flex-col gap-2">
						<Assistant />
					</div>
				</div>
			</div>
		</>
	);
}
