<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Select as SelectPrimitive } from 'bits-ui';
	import { cn } from '../../utils/cn.js';

	let {
		title,
		showDivider = false,
		class: className = '',
		children
	}: {
		title?: string;
		showDivider?: boolean;
		class?: string;
		children?: Snippet;
	} = $props();
</script>

<SelectPrimitive.Group class={cn('mb-1 last:mb-0', className)}>
	{#if title}
		<SelectPrimitive.GroupHeading class="ps-2 py-1 text-tiny text-foreground-500 font-medium">
			{title}
		</SelectPrimitive.GroupHeading>
	{/if}
	{@render children?.()}
	{#if showDivider}
		<div role="separator" class="my-1 h-px bg-divider"></div>
	{/if}
</SelectPrimitive.Group>
