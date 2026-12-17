<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getBreadcrumbsContext } from './breadcrumbs-context.svelte.js';
	import { tv } from '../../utils/tv.js';
	import { cn } from '../../utils/cn.js';
	import Icon from '../../icons/Icon.svelte';

	const itemVariants = tv({
		slots: {
			base: 'flex items-center',
			item: [
				'flex gap-1 items-center cursor-pointer whitespace-nowrap outline-none tap-highlight-transparent',
				'focus-visible:avelix-focus-ring rounded-sm',
				'transition-opacity'
			],
			separator: 'text-default-400 px-1.5 select-none'
		},
		variants: {
			color: {
				default: { item: 'text-default-500 data-[current=true]:text-foreground' },
				foreground: { item: 'text-foreground/50 data-[current=true]:text-foreground' },
				primary: { item: 'text-primary/70 data-[current=true]:text-primary' },
				secondary: { item: 'text-secondary/70 data-[current=true]:text-secondary' },
				success: { item: 'text-success/70 data-[current=true]:text-success' },
				warning: { item: 'text-warning/70 data-[current=true]:text-warning' },
				danger: { item: 'text-danger/70 data-[current=true]:text-danger' }
			},
			size: {
				sm: { item: 'text-tiny' },
				md: { item: 'text-small' },
				lg: { item: 'text-medium' }
			},
			underline: {
				none: { item: 'no-underline' },
				hover: { item: 'hover:underline underline-offset-4' },
				always: { item: 'underline underline-offset-4' },
				active: { item: 'active:underline underline-offset-4' },
				focus: { item: 'focus:underline underline-offset-4' }
			},
			isCurrent: {
				true: { item: 'cursor-default font-medium' },
				false: { item: 'hover:opacity-80 active:opacity-disabled' }
			},
			isDisabled: {
				true: { item: 'opacity-disabled pointer-events-none cursor-default' },
				false: {}
			}
		}
	});

	let {
		href,
		isCurrent = false,
		isDisabled = false,
		isLast = false,
		separator,
		startContent,
		endContent,
		onclick,
		class: className = '',
		children
	}: {
		href?: string;
		isCurrent?: boolean;
		isDisabled?: boolean;
		isLast?: boolean;
		separator?: string | Snippet;
		startContent?: Snippet;
		endContent?: Snippet;
		onclick?: (e: MouseEvent) => void;
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getBreadcrumbsContext();

	const effDisabled = $derived(isDisabled || (ctx?.isDisabled ?? false));
	const slots = $derived(
		itemVariants({
			color: ctx?.color ?? 'foreground',
			size: ctx?.size ?? 'md',
			underline: ctx?.underline ?? 'none',
			isCurrent,
			isDisabled: effDisabled
		})
	);
</script>

<li class={cn(slots.base(), className)}>
	{#if href && !isCurrent && !effDisabled}
		<a {href} {onclick} class={slots.item()}>
			{@render startContent?.()}
			{@render children?.()}
			{@render endContent?.()}
		</a>
	{:else if isCurrent}
		<span aria-current="page" data-current="true" class={slots.item()}>
			{@render startContent?.()}
			{@render children?.()}
			{@render endContent?.()}
		</span>
	{:else}
		<button type="button" disabled={effDisabled} {onclick} class={slots.item()}>
			{@render startContent?.()}
			{@render children?.()}
			{@render endContent?.()}
		</button>
	{/if}
	{#if !isLast && !isCurrent}
		<span aria-hidden="true" class={slots.separator()}>
			{#if typeof separator === 'function'}
				{@render separator()}
			{:else if separator}
				{separator}
			{:else if ctx?.separator === '>'}
				<Icon name="chevron-right" class="size-3.5" />
			{:else}
				{ctx?.separator ?? '/'}
			{/if}
		</span>
	{/if}
</li>
