<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getTableContext } from './table-context.svelte.js';
	import { Checkbox } from '../checkbox/index.js';
	import { cn } from '../../utils/cn.js';

	let {
		key,
		isDisabled = false,
		class: className = '',
		children
	}: {
		key: string;
		isDisabled?: boolean;
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getTableContext();

	$effect(() => {
		ctx?.registerRowKey(key);
		return () => ctx?.unregisterRowKey(key);
	});

	const isSelected = $derived(ctx?.selectedKeys.includes(key) ?? false);
</script>

<tr
	data-selected={isSelected ? 'true' : undefined}
	data-disabled={isDisabled ? 'true' : undefined}
	aria-selected={ctx?.selectionMode !== 'none' ? isSelected : undefined}
	onclick={() => {
		if (!isDisabled && ctx?.selectionMode !== 'none') {
			ctx?.toggleRow(key);
		}
	}}
	class={cn(
		ctx?.slots.tr(),
		isDisabled && 'opacity-disabled pointer-events-none',
		ctx?.classNames?.tr,
		className
	)}
>
	{#if ctx?.selectionMode === 'multiple'}
		<td
			class={cn(ctx.slots.td(), 'w-11 pe-2', ctx.classNames?.td)}
			onclick={(e) => e.stopPropagation()}
		>
			<Checkbox
				{isSelected}
				color={ctx.color}
				size="sm"
				{isDisabled}
				onValueChange={() => ctx.toggleRow(key)}
				aria-label={`Select row ${key}`}
			/>
		</td>
	{:else if ctx?.selectionMode === 'single'}
		<td class={cn(ctx.slots.td(), 'w-3 px-0 ps-2', ctx.classNames?.td)}>
			{#if isSelected}
				<span class="block w-1 h-5 rounded-full bg-primary"></span>
			{/if}
		</td>
	{/if}
	{@render children?.()}
</tr>
