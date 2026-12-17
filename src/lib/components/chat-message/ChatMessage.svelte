<script lang="ts">
	import type { Snippet } from 'svelte';
	import { chatVariants } from '../chat/chat.variants.js';
	import { Avatar } from '../avatar/index.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor, AvelixUIRadius } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		role = 'assistant',
		author,
		timestamp,
		avatarSrc,
		avatarName,
		avatarColor,
		content,
		radius = 'lg',
		isStreaming = false,
		isError = false,
		showCopy = true,
		onCopy,
		onRegenerate,
		actions,
		avatar,
		class: className = '',
		children
	}: {
		role?: 'user' | 'assistant' | 'system';
		author?: string;
		timestamp?: string;
		avatarSrc?: string;
		avatarName?: string;
		avatarColor?: AvelixUIColor;
		content?: string;
		radius?: AvelixUIRadius;
		isStreaming?: boolean;
		isError?: boolean;
		showCopy?: boolean;
		onCopy?: (text: string) => void;
		onRegenerate?: () => void;
		actions?: Snippet;
		avatar?: Snippet;
		class?: string;
		children?: Snippet;
	} = $props();

	const slots = chatVariants();
	let copied = $state(false);

	const radiusClass: Record<AvelixUIRadius, string> = {
		none: 'rounded-none',
		sm: 'rounded-small',
		md: 'rounded-medium',
		lg: 'rounded-large',
		full: 'rounded-full'
	};

	const isUser = $derived(role === 'user');
	const isSystem = $derived(role === 'system');
	const bubbleRadiusClass = $derived(
		radius === 'none' || radius === 'full'
			? radiusClass[radius]
			: `${radiusClass[radius]} ${isUser ? 'rounded-se-small' : 'rounded-ss-small'}`
	);

	async function handleCopy() {
		if (!content) return;
		try {
			await navigator.clipboard.writeText(content);
			copied = true;
			onCopy?.(content);
			setTimeout(() => (copied = false), 1600);
		} catch {
			// Ignore clipboard restriction
		}
	}
</script>

{#if isSystem}
	<div class={cn('flex justify-center py-1', className)}>
		<span class="px-3 py-1 rounded-full text-tiny text-default-500 bg-content2 border border-divider/50">
			{#if children}
				{@render children()}
			{:else}
				{content}
			{/if}
		</span>
	</div>
{:else}
	<div
		class={cn(
			slots.messageRow(),
			isUser ? 'flex-row-reverse' : 'flex-row',
			className
		)}
	>
		{#if avatar}
			{@render avatar()}
		{:else}
			<Avatar
				src={avatarSrc}
				name={avatarName ?? author ?? (isUser ? 'You' : 'AI')}
				size="sm"
				color={avatarColor ?? (isUser ? 'primary' : 'secondary')}
				class="mt-0.5 shrink-0"
			/>
		{/if}

		<div class={cn(slots.messageContentWrap(), isUser ? 'items-end' : 'items-start')}>
			{#if author || timestamp}
				<div class={slots.messageHeader()}>
					{#if author}
						<span class="font-medium text-default-600">{author}</span>
					{/if}
					{#if timestamp}
						<span>{timestamp}</span>
					{/if}
				</div>
			{/if}

			<div
				class={cn(
					slots.messageBubble(),
					isUser
						? `bg-primary text-primary-foreground shadow-xs ${bubbleRadiusClass}`
						: isError
							? `bg-danger-50 dark:bg-danger-50/20 border border-danger/40 text-danger ${bubbleRadiusClass}`
							: `bg-content2/80 dark:bg-content2 border border-divider/50 text-foreground ${bubbleRadiusClass}`
				)}
			>
				{#if children}
					{@render children()}
				{:else}
					<p class="whitespace-pre-wrap">{content}</p>
				{/if}
				{#if isStreaming}
					<span
						aria-hidden="true"
						class="inline-block w-1.5 h-4 ms-1 align-middle bg-current rounded-full animate-[avelix-caret-blink_0.9s_infinite]"
					></span>
				{/if}
			</div>

			{#if !isStreaming && (showCopy || onRegenerate || actions)}
				<div class={slots.messageActions()}>
					{#if showCopy && content}
						<button
							type="button"
							aria-label="Copy message"
							onclick={handleCopy}
							class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-small text-[11px] text-default-400 hover:text-foreground hover:bg-default-100 cursor-pointer transition-colors"
						>
							<Icon name={copied ? 'check' : 'copy'} class={cn('size-3', copied && 'text-success')} />
							<span>{copied ? 'Copied' : 'Copy'}</span>
						</button>
					{/if}
					{#if onRegenerate && !isUser}
						<button
							type="button"
							aria-label="Regenerate response"
							onclick={onRegenerate}
							class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-small text-[11px] text-default-400 hover:text-foreground hover:bg-default-100 cursor-pointer transition-colors"
						>
							<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3">
								<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
								<path d="M21 3v5h-5" />
								<path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
								<path d="M8 16H3v5" />
							</svg>
							<span>Retry</span>
						</button>
					{/if}
					{@render actions?.()}
				</div>
			{/if}
		</div>
	</div>
{/if}
