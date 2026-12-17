<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getTableContext } from './table-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		key = '',
		allowsSorting = false,
		align = 'start',
		class: className = '',
		children
	}: {
		key?: string;
		allowsSorting?: boolean;
		align?: 'start' | 'center' | 'end';
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getTableContext();
	const isSorted = $derived(allowsSorting && key && ctx?.sortDescriptor?.column === key);
	const sortDir = $derived(isSorted ? ctx?.sortDescriptor?.direction : undefined);
</script>

<th
	scope="col"
	data-sortable={allowsSorting ? 'true' : undefined}
	data-sorted={isSorted ? 'true' : undefined}
	aria-sort={isSorted ? sortDir : undefined}
	onclick={() => {
		if (allowsSorting && key) ctx?.toggleSort(key);
	}}
	class={cn(
		ctx?.slots.th(),
		align === 'center' && 'text-center',
		align === 'end' && 'text-end',
		ctx?.classNames?.th,
		className
	)}
>
	<span class="inline-flex items-center">
		{@render children?.()}
		{#if allowsSorting}
			<Icon
				name="chevron-up"
				class={cn(
					ctx?.slots.sortIcon(),
					'size-3.5',
					sortDir === 'descending' && 'rotate-180',
					ctx?.classNames?.sortIcon
				)}
			/>
		{/if}
	</span>
</th>
