<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Tabs as TabsPrimitive } from 'bits-ui';
	import { getTabsContext } from './tabs-context.svelte.js';
	import { cn } from '../../utils/cn.js';

	let {
		value,
		disabled = false,
		class: className = '',
		children
	}: {
		value: string;
		disabled?: boolean;
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getTabsContext();
</script>

<TabsPrimitive.Trigger
	{value}
	{disabled}
	class={cn(ctx?.slots.tab(), ctx?.classNames?.tab, className)}
>
	<span class={cn(ctx?.slots.tabContent(), ctx?.classNames?.tabContent)}>
		{@render children?.()}
	</span>
</TabsPrimitive.Trigger>
