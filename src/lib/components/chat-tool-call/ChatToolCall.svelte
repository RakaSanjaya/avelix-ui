<script lang="ts">
	import type { Snippet } from 'svelte';
	import {
		chatToolCallVariants,
		type ChatToolCallSlots,
		type ChatToolCallVariantProps
	} from './chat-tool-call.variants.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';
	import { Spinner } from '../spinner/index.js';

	let {
		title,
		status = 'running',
		radius = 'lg',
		duration,
		isExpanded = $bindable(false),
		icon: customIcon,
		class: className = '',
		classNames,
		children
	}: ChatToolCallVariantProps & {
		title: string;
		duration?: string;
		isExpanded?: boolean;
		icon?: Snippet;
		class?: string;
		classNames?: SlotsToClasses<ChatToolCallSlots>;
		children?: Snippet;
	} = $props();

	const slots = $derived(chatToolCallVariants({ status, radius }));
	const hasContent = $derived(Boolean(children));
</script>

<div class={cn(slots.base(), classNames?.base, className)}>
	<button
		type="button"
		aria-expanded={hasContent ? isExpanded : undefined}
		disabled={!hasContent}
		onclick={() => {
			if (hasContent) isExpanded = !isExpanded;
		}}
		class={cn(slots.trigger(), !hasContent && 'cursor-default hover:bg-transparent', classNames?.trigger)}
	>
		<div class={cn(slots.titleWrap(), classNames?.titleWrap)}>
			{#if customIcon}
				{@render customIcon()}
			{:else if status === 'running'}
				<Spinner size="sm" color="primary" class="scale-75" />
			{:else}
				<span class={cn(slots.statusDot(), classNames?.statusDot)}></span>
			{/if}
			<span class={cn(slots.title(), classNames?.title)}>{title}</span>
		</div>

		<div class="flex items-center gap-2 shrink-0">
			{#if duration}
				<span class={cn(slots.duration(), classNames?.duration)}>{duration}</span>
			{/if}
			{#if hasContent}
				<Icon
					name="chevron-down"
					class={cn('size-3.5 text-default-400 transition-transform duration-150', isExpanded && 'rotate-180')}
				/>
			{/if}
		</div>
	</button>

	{#if hasContent && isExpanded}
		<div class={cn(slots.content(), classNames?.content)}>
			{@render children?.()}
		</div>
	{/if}
</div>
