<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getTableContext } from './table-context.svelte.js';
	import { Checkbox } from '../checkbox/index.js';
	import { cn } from '../../utils/cn.js';

	let { class: className = '', children }: { class?: string; children?: Snippet } = $props();
	const ctx = getTableContext();

	const allSelected = $derived(
		Boolean(ctx && ctx.allRowKeys.length > 0 && ctx.selectedKeys.length === ctx.allRowKeys.length)
	);
	const someSelected = $derived(
		Boolean(ctx && ctx.selectedKeys.length > 0 && ctx.selectedKeys.length < ctx.allRowKeys.length)
	);
</script>

<thead class={cn(ctx?.slots.thead(), ctx?.classNames?.thead, className)}>
	<tr class="outline-none">
		{#if ctx?.selectionMode === 'multiple'}
			<th class={cn(ctx.slots.th(), 'w-11 pe-2', ctx.classNames?.th)}>
				<Checkbox
					isSelected={allSelected}
					isIndeterminate={someSelected}
					color={ctx.color}
					size="sm"
					onValueChange={() => ctx.toggleAll()}
					aria-label="Select all rows"
				/>
			</th>
		{:else if ctx?.selectionMode === 'single'}
			<th class={cn(ctx.slots.th(), 'w-4', ctx.classNames?.th)}></th>
		{/if}
		{@render children?.()}
	</tr>
</thead>
