<script lang="ts">
	import type { Snippet } from 'svelte';
	import { sidebarVariants } from './sidebar.variants.js';
	import { getSidebarContext } from './sidebar-context.svelte.js';
	import { cn } from '../../utils/cn.js';

	let {
		title,
		class: className = '',
		children
	}: {
		title?: string;
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getSidebarContext();
	const slots = sidebarVariants();
</script>

<div class={cn(slots.group(), className)}>
	{#if title && !ctx?.isCollapsed}
		<p class={slots.groupTitle()}>{title}</p>
	{:else if title && ctx?.isCollapsed}
		<div class="mx-2 my-1 border-t border-divider/50"></div>
	{/if}
	<div class="space-y-0.5">
		{@render children?.()}
	</div>
</div>
