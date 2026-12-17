<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getTableContext } from './table-context.svelte.js';
	import { cn } from '../../utils/cn.js';

	let {
		align = 'start',
		class: className = '',
		children
	}: {
		align?: 'start' | 'center' | 'end';
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getTableContext();
</script>

<td
	class={cn(
		ctx?.slots.td(),
		align === 'center' && 'text-center',
		align === 'end' && 'text-end',
		ctx?.classNames?.td,
		className
	)}
>
	{@render children?.()}
</td>
