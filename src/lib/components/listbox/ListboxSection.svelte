<script lang="ts">
	import type { Snippet } from 'svelte';
	import { listboxVariants } from './listbox.variants.js';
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

<li role="presentation" class={cn(slots.section(), className)}>
	{#if title}
		<span class={slots.heading()}>{title}</span>
	{/if}
	<ul role="group" class={slots.list()}>
		{@render children?.()}
	</ul>
	{#if showDivider}
		<div role="separator" class={slots.divider()}></div>
	{/if}
</li>
