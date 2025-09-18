"use client";

import {
	ActionBarPrimitive,
	BranchPickerPrimitive,
	ComposerPrimitive,
	ErrorPrimitive,
	MessagePrimitive,
	ThreadPrimitive,
} from "@assistant-ui/react";
import {
	ArrowDownIcon,
	ArrowUpIcon,
	CheckIcon,
	ChevronLeftIcon,
	ChevronRightIcon,
	CopyIcon,
	PencilIcon,
	RefreshCwIcon,
	Square,
} from "lucide-react";
import type { FC } from "react";

import {
	ComposerAddAttachment,
	ComposerAttachments,
	UserMessageAttachments,
} from "@/components/assistant-ui/attachment";
import { MarkdownText } from "@/components/assistant-ui/markdown-text";
import { ToolFallback } from "@/components/assistant-ui/tool-fallback";
import { TooltipIconButton } from "@/components/assistant-ui/tooltip-icon-button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import * as m from "motion/react-m";

export const Thread: FC = () => {
	return (
		<LazyMotion features={domAnimation}>
			<MotionConfig reducedMotion="user">
				<ThreadPrimitive.Root
					className="aui-root aui-thread-root @container flex h-full flex-col bg-background"
					style={{
						["--thread-max-width" as string]: "54rem",
					}}
				>
					<ThreadPrimitive.Viewport className="aui-thread-viewport flex h-[calc(100vh-var(--header-height))] flex-col ">
						<div className={cn("min-h-0 flex-1 overflow-y-scroll")}>
							<div className={cn("p-8")}>
								<ThreadWelcome />

								<ThreadPrimitive.Messages
									components={{
										UserMessage,
										EditComposer,
										AssistantMessage,
									}}
								/>
							</div>
						</div>

						<div className="flex-shrink-0 px-8">
							<Composer />
						</div>
					</ThreadPrimitive.Viewport>
				</ThreadPrimitive.Root>
			</MotionConfig>
		</LazyMotion>
	);
};

const ThreadScrollToBottom: FC = () => {
	return (
		<ThreadPrimitive.ScrollToBottom asChild>
			<TooltipIconButton
				tooltip="滚动到底部"
				variant="outline"
				className="aui-thread-scroll-to-bottom absolute bottom-44 z-10 self-center rounded-full p-4 disabled:invisible dark:bg-background dark:hover:bg-accent"
			>
				<ArrowDownIcon />
			</TooltipIconButton>
		</ThreadPrimitive.ScrollToBottom>
	);
};

const ThreadWelcome: FC = () => {
	return (
		<ThreadPrimitive.Empty>
			<div className="aui-thread-welcome-root mx-auto my-auto flex w-full max-w-[var(--thread-max-width)] flex-grow flex-col">
				<div className="aui-thread-welcome-center flex h-[50vh] w-full flex-grow flex-col items-center justify-center">
					<div className="aui-thread-welcome-message flex size-full flex-col items-center justify-center">
						<m.div
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: 10 }}
							className={cn(
								"aui-thread-welcome-message-motion-1 font-semibold text-4xl",
								"mb-6",
							)}
						>
							你好！
						</m.div>
						<m.div
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: 10 }}
							transition={{ delay: 0.1 }}
							className="aui-thread-welcome-message-motion-2 text-2xl text-muted-foreground/65"
						>
							今天我能帮你做些什么？
						</m.div>
					</div>
				</div>
			</div>
		</ThreadPrimitive.Empty>
	);
};

const ThreadWelcomeSuggestions: FC = () => {
	return (
		<div className="aui-thread-welcome-suggestions grid w-full @md:grid-cols-2 gap-2">
			{[
				{
					title: "天气怎么样",
					label: "在杭州",
					action: "杭州的天气怎么样？",
				},
				{
					title: "讲一个故事",
					label: "关于人生",
					action: "给我讲一个关于人生的故事",
				},
			].map((suggestedAction, index) => (
				<m.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: 20 }}
					transition={{ delay: 0.05 * index }}
					key={`suggested-action-${suggestedAction.title}-${index}`}
					className="aui-thread-welcome-suggestion-display @md:[&:nth-child(n+3)]:block [&:nth-child(n+3)]:hidden"
				>
					<ThreadPrimitive.Suggestion
						prompt={suggestedAction.action}
						method="replace"
						autoSend
						asChild
					>
						<Button
							variant="ghost"
							className="aui-thread-welcome-suggestion !cursor-pointer h-auto w-full flex-1 @md:flex-col flex-wrap items-start justify-start gap-1 rounded-3xl border px-5 py-4 text-left text-sm dark:hover:bg-accent/60"
							aria-label={suggestedAction.action}
						>
							<span className="aui-thread-welcome-suggestion-text-1 font-medium">
								{suggestedAction.title}
							</span>
							<span className="aui-thread-welcome-suggestion-text-2 text-muted-foreground">
								{suggestedAction.label}
							</span>
						</Button>
					</ThreadPrimitive.Suggestion>
				</m.div>
			))}
		</div>
	);
};

const Composer: FC = () => {
	return (
		<>
			<div
				className={cn(
					"aui-composer-wrapper bottom-0 mx-auto flex w-full max-w-[var(--thread-max-width)] flex-col gap-4 overflow-visible rounded-t-3xl bg-background pb-4 md:pb-6",
				)}
			>
				<ThreadScrollToBottom />
				<ThreadPrimitive.Empty>
					<ThreadWelcomeSuggestions />
				</ThreadPrimitive.Empty>

				<ComposerPrimitive.Root className="aui-composer-root relative flex w-full flex-col rounded-3xl bg-muted px-1 pt-2 dark:border-muted-foreground/15">
					<ComposerAttachments />
					<ComposerPrimitive.Input
						placeholder="发送消息，Shift + Enter 换行"
						className="aui-composer-input mb-1 max-h-32 min-h-16 w-full resize-none bg-transparent px-3.5 pt-1.5 pb-3 text-base outline-none placeholder:text-muted-foreground focus:outline-primary"
						rows={1}
						autoFocus
						aria-label="Message input"
					/>
					<ComposerAction />
				</ComposerPrimitive.Root>
			</div>
		</>
	);
};

const ComposerAction: FC = () => {
	return (
		<div className="aui-composer-action-wrapper relative mx-1 mt-2 mb-2 flex items-center justify-between">
			<ComposerAddAttachment />

			<ThreadPrimitive.If running={false}>
				<ComposerPrimitive.Send asChild>
					<TooltipIconButton
						tooltip="发送信息"
						side="bottom"
						type="submit"
						variant="default"
						size="icon"
						className="aui-composer-send size-[34px] rounded-full p-1"
						aria-label="发送信息"
					>
						<ArrowUpIcon className="aui-composer-send-icon size-5" />
					</TooltipIconButton>
				</ComposerPrimitive.Send>
			</ThreadPrimitive.If>

			<ThreadPrimitive.If running>
				<ComposerPrimitive.Cancel asChild>
					<Button
						type="button"
						variant="default"
						size="icon"
						className="aui-composer-cancel size-[34px] rounded-full border border-muted-foreground/60 hover:bg-primary/75 dark:border-muted-foreground/90"
						aria-label="停止生成"
					>
						<Square className="aui-composer-cancel-icon size-3.5 fill-white dark:fill-black" />
					</Button>
				</ComposerPrimitive.Cancel>
			</ThreadPrimitive.If>
		</div>
	);
};

const MessageError: FC = () => {
	return (
		<MessagePrimitive.Error>
			<ErrorPrimitive.Root className="aui-message-error-root mt-2 rounded-md border border-destructive bg-destructive/10 p-3 text-destructive text-sm dark:bg-destructive/5 dark:text-red-200">
				<ErrorPrimitive.Message className="aui-message-error-message line-clamp-2" />
			</ErrorPrimitive.Root>
		</MessagePrimitive.Error>
	);
};

const AssistantMessage: FC = () => {
	return (
		<MessagePrimitive.Root asChild>
			<div
				className="aui-assistant-message-root fade-in slide-in-from-bottom-1 relative mx-auto w-full max-w-[var(--thread-max-width)] animate-in py-4 duration-200 last:mb-24"
				data-role="assistant"
			>
				<div className="aui-assistant-message-content mx-2 break-words text-foreground leading-7">
					<MessagePrimitive.Parts
						components={{
							Text: MarkdownText,
							tools: { Fallback: ToolFallback },
						}}
					/>
					<MessageError />
				</div>

				<div className={cn("aui-assistant-message-footer mt-2 ml-2 flex")}>
					<BranchPicker />
					<AssistantActionBar />
				</div>
			</div>
		</MessagePrimitive.Root>
	);
};

const AssistantActionBar: FC = () => {
	return (
		<ActionBarPrimitive.Root
			hideWhenRunning
			autohide="not-last"
			autohideFloat="single-branch"
			className="aui-assistant-action-bar-root -ml-1 col-start-3 row-start-2 flex gap-1 text-muted-foreground data-floating:absolute data-floating:rounded-md data-floating:border data-floating:bg-background data-floating:p-1 data-floating:shadow-sm"
		>
			<ActionBarPrimitive.Copy asChild>
				<TooltipIconButton tooltip="复制">
					<MessagePrimitive.If copied>
						<CheckIcon />
					</MessagePrimitive.If>
					<MessagePrimitive.If copied={false}>
						<CopyIcon />
					</MessagePrimitive.If>
				</TooltipIconButton>
			</ActionBarPrimitive.Copy>
			<ActionBarPrimitive.Reload asChild>
				<TooltipIconButton tooltip="重新生成">
					<RefreshCwIcon />
				</TooltipIconButton>
			</ActionBarPrimitive.Reload>
		</ActionBarPrimitive.Root>
	);
};

const UserMessage: FC = () => {
	return (
		<MessagePrimitive.Root asChild>
			<div
				className="aui-user-message-root fade-in slide-in-from-bottom-1 mx-auto grid w-full max-w-[var(--thread-max-width)] animate-in auto-rows-auto grid-cols-[minmax(72px,1fr)_auto] gap-y-2 px-2 py-4 duration-200 first:mt-3 last:mb-5 [&:where(>*)]:col-start-2"
				data-role="user"
			>
				<UserMessageAttachments />

				<div className="aui-user-message-content-wrapper relative col-start-2 min-w-0">
					<div className="aui-user-message-content break-words rounded-3xl bg-muted px-5 py-2.5 text-foreground">
						<MessagePrimitive.Parts />
					</div>
					<div className="aui-user-action-bar-wrapper -translate-x-full -translate-y-1/2 absolute top-1/2 left-0 pr-2">
						<UserActionBar />
					</div>
				</div>

				<BranchPicker className="aui-user-branch-picker -mr-1 col-span-full col-start-1 row-start-3 justify-end" />
			</div>
		</MessagePrimitive.Root>
	);
};

const UserActionBar: FC = () => {
	return (
		<ActionBarPrimitive.Root
			hideWhenRunning
			autohide="not-last"
			className="aui-user-action-bar-root flex flex-col items-end"
		>
			<ActionBarPrimitive.Edit asChild>
				<TooltipIconButton tooltip="Edit" className="aui-user-action-edit p-4">
					<PencilIcon />
				</TooltipIconButton>
			</ActionBarPrimitive.Edit>
		</ActionBarPrimitive.Root>
	);
};

const EditComposer: FC = () => {
	return (
		<div className="aui-edit-composer-wrapper mx-auto flex w-full max-w-[var(--thread-max-width)] flex-col gap-4 px-2 first:mt-4">
			<ComposerPrimitive.Root className="aui-edit-composer-root ml-auto flex w-full max-w-7/8 flex-col rounded-xl bg-muted">
				<ComposerPrimitive.Input
					className="aui-edit-composer-input flex min-h-[60px] w-full resize-none bg-transparent p-4 text-foreground outline-none"
					autoFocus
				/>

				<div className="aui-edit-composer-footer mx-3 mb-3 flex items-center justify-center gap-2 self-end">
					<ComposerPrimitive.Cancel asChild>
						<Button variant="ghost" size="sm" aria-label="取消编辑">
							取消
						</Button>
					</ComposerPrimitive.Cancel>
					<ComposerPrimitive.Send asChild>
						<Button size="sm" aria-label="更新">
							更新
						</Button>
					</ComposerPrimitive.Send>
				</div>
			</ComposerPrimitive.Root>
		</div>
	);
};

const BranchPicker: FC<BranchPickerPrimitive.Root.Props> = ({
	className,
	...rest
}) => {
	return (
		<BranchPickerPrimitive.Root
			hideWhenSingleBranch
			className={cn(
				"aui-branch-picker-root -ml-2 mr-2 inline-flex items-center text-muted-foreground text-xs",
				className,
			)}
			{...rest}
		>
			<BranchPickerPrimitive.Previous asChild>
				<TooltipIconButton tooltip="Previous">
					<ChevronLeftIcon />
				</TooltipIconButton>
			</BranchPickerPrimitive.Previous>
			<span className="aui-branch-picker-state font-medium">
				<BranchPickerPrimitive.Number /> / <BranchPickerPrimitive.Count />
			</span>
			<BranchPickerPrimitive.Next asChild>
				<TooltipIconButton tooltip="Next">
					<ChevronRightIcon />
				</TooltipIconButton>
			</BranchPickerPrimitive.Next>
		</BranchPickerPrimitive.Root>
	);
};
