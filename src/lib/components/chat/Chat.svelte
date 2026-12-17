<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import { chatVariants, type ChatSlots, type ChatVariantProps } from './chat.variants.js';
	import { ScrollShadow } from '../scroll-shadow/index.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		variant = 'bordered',
		radius = 'lg',
		shadow = 'none',
		autoScrollKey,
		isEmpty = false,
		header,
		emptyState,
		footer,
		class: className = '',
		classNames,
		children
	}: ChatVariantProps & {
		autoScrollKey?: unknown;
		isEmpty?: boolean;
		header?: Snippet;
		emptyState?: Snippet;
		footer?: Snippet;
		class?: string;
		classNames?: SlotsToClasses<ChatSlots>;
		children?: Snippet;
	} = $props();

	const slots = $derived(chatVariants({ variant, radius, shadow }));
	let scrollContainer: HTMLDivElement | undefined = $state();
	let showScrollBtn = $state(false);

	function scrollToBottom(smooth = true) {
		if (!scrollContainer) return;
		scrollContainer.scrollTo({
			top: scrollContainer.scrollHeight,
			behavior: smooth ? 'smooth' : 'auto'
		});
	}

	function handleScroll() {
		if (!scrollContainer) return;
		const dist =
			scrollContainer.scrollHeight - scrollContainer.scrollTop - scrollContainer.clientHeight;
		showScrollBtn = dist > 80;
	}

	$effect(() => {
		autoScrollKey;
		untrack(() => {
			if (!showScrollBtn) {
				queueMicrotask(() => scrollToBottom(true));
			}
		});
	});
</script>

<div class={cn(slots.base(), classNames?.base, className)}>
	{#if header}
		<div class={cn(slots.header(), classNames?.header)}>
			{@render header()}
		</div>
	{/if}

	<div class={cn(slots.body(), classNames?.body)}>
		{#if isEmpty && emptyState}
			<div class={cn(slots.emptyState(), classNames?.emptyState)}>
				{@render emptyState()}
			</div>
		{:else}
			<ScrollShadow class="flex-1 min-h-0">
				<div
					bind:this={scrollContainer}
					onscroll={handleScroll}
					class={cn(slots.messages(), 'h-full overflow-y-auto', classNames?.messages)}
				>
					{@render children?.()}
				</div>
			</ScrollShadow>
		{/if}

		{#if showScrollBtn}
			<button
				type="button"
				aria-label="Scroll to latest message"
				onclick={() => scrollToBottom(true)}
				class="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 h-7 px-2.5 rounded-full bg-content1 border border-divider/70 text-tiny font-medium text-foreground inline-flex items-center gap-1 hover:bg-default-100 cursor-pointer transition-all"
			>
				<Icon name="chevron-down" class="size-3.5" />
				<span>Latest</span>
			</button>
		{/if}
	</div>

	{#if footer}
		<div class={cn(slots.footer(), classNames?.footer)}>
			{@render footer()}
		</div>
	{/if}
</div>
