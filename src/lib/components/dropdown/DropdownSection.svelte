<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DropdownMenu as DropdownPrimitive } from 'bits-ui';
	import { listboxVariants } from '../listbox/listbox.variants.js';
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

	const slots = listboxVariants();
</script>

<DropdownPrimitive.Group class={cn(slots.section(), className)}>
	{#if title}
		<DropdownPrimitive.GroupHeading class={slots.heading()}>{title}</DropdownPrimitive.GroupHeading>
	{/if}
	{@render children?.()}
	{#if showDivider}
		<DropdownPrimitive.Separator class={slots.divider()} />
	{/if}
</DropdownPrimitive.Group>
