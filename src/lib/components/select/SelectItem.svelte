<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Select as SelectPrimitive } from 'bits-ui';
	import { getSelectContext } from './select-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		value,
		label,
		description,
		disabled = false,
		class: className = '',
		children: labelChildren
	}: {
		value: string;
		label?: string;
		description?: string;
		disabled?: boolean;
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getSelectContext();

	$effect(() => {
		ctx?.registerItem(value, label ?? value);
	});

	const isVisible = $derived.by(() => {
		const q = ctx?.searchQuery?.trim().toLowerCase() ?? '';
		if (!q) return true;
		return `${label ?? value} ${description ?? ''} ${value}`.toLowerCase().includes(q);
	});
</script>

{#if isVisible}
	<SelectPrimitive.Item
		{value}
		label={label ?? value}
		{disabled}
		class={cn(
			'flex items-center justify-between gap-2 px-2.5 py-2 rounded-medium text-small cursor-pointer outline-none select-none transition-colors',
			'data-[highlighted]:bg-default-100 data-[selected]:bg-primary/12 data-[selected]:text-primary data-[selected]:font-medium',
			'data-[disabled]:opacity-disabled data-[disabled]:pointer-events-none',
			className
		)}
	>
		{#snippet children({ selected })}
			<div class="flex flex-col items-start min-w-0">
				<span class="truncate">
					{#if labelChildren}
						{@render labelChildren()}
					{:else}
						{label ?? value}
					{/if}
				</span>
				{#if description}
					<span class="text-tiny text-default-400">{description}</span>
				{/if}
			</div>
			{#if selected}
				<Icon name="check" class="size-3.5 shrink-0 text-primary" />
			{/if}
		{/snippet}
	</SelectPrimitive.Item>
{/if}
