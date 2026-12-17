<script lang="ts">
	import type { Snippet } from 'svelte';
	import { sidebarVariants } from './sidebar.variants.js';
	import { getSidebarContext } from './sidebar-context.svelte.js';
	import { cn } from '../../utils/cn.js';

	let {
		itemKey,
		href,
		badge,
		isActive: forcedActive,
		isDisabled = false,
		icon: customIcon,
		onclick,
		class: className = '',
		children
	}: {
		itemKey: string;
		href?: string;
		badge?: string | number;
		isActive?: boolean;
		isDisabled?: boolean;
		icon?: Snippet;
		onclick?: () => void;
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getSidebarContext();
	const isCollapsed = $derived(ctx?.isCollapsed ?? false);
	const isActive = $derived(forcedActive ?? ctx?.activeKey === itemKey);
	const slots = $derived(sidebarVariants({ isCollapsed, radius: ctx?.radius ?? 'md' }));

	const activeColorMap: Record<string, string> = {
		default: 'bg-default-200/70 text-foreground',
		primary: 'bg-primary/12 text-primary',
		secondary: 'bg-secondary/12 text-secondary',
		success: 'bg-success/12 text-success',
		warning: 'bg-warning/15 text-warning-700 dark:text-warning',
		danger: 'bg-danger/12 text-danger'
	};

	function handlePress() {
		if (isDisabled) return;
		ctx?.selectKey(itemKey);
		onclick?.();
	}
</script>

{#if href && !isDisabled}
	<a
		{href}
		onclick={handlePress}
		aria-current={isActive ? 'page' : undefined}
		class={cn(
			slots.item(),
			isActive
				? (activeColorMap[ctx?.color ?? 'primary'] ?? activeColorMap.primary)
				: 'text-default-600 hover:bg-default-100/70 hover:text-foreground',
			className
		)}
	>
		{#if customIcon}
			<span class="shrink-0">{@render customIcon()}</span>
		{/if}
		{#if !isCollapsed}
			<span class="flex-1 truncate text-left">{@render children?.()}</span>
			{#if badge !== undefined}
				<span class="px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-default-100 text-default-600 shrink-0">
					{badge}
				</span>
			{/if}
		{/if}
	</a>
{:else}
	<button
		type="button"
		disabled={isDisabled}
		onclick={handlePress}
		aria-current={isActive ? 'page' : undefined}
		class={cn(
			slots.item(),
			isActive
				? (activeColorMap[ctx?.color ?? 'primary'] ?? activeColorMap.primary)
				: 'text-default-600 hover:bg-default-100/70 hover:text-foreground',
			className
		)}
	>
		{#if customIcon}
			<span class="shrink-0">{@render customIcon()}</span>
		{/if}
		{#if !isCollapsed}
			<span class="flex-1 truncate text-left">{@render children?.()}</span>
			{#if badge !== undefined}
				<span class="px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-default-100 text-default-600 shrink-0">
					{badge}
				</span>
			{/if}
		{/if}
	</button>
{/if}
