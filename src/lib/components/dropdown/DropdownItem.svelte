<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DropdownMenu as DropdownPrimitive } from 'bits-ui';
	import { listboxVariants, type ListboxVariantProps } from '../listbox/listbox.variants.js';
	import { getDropdownContext } from './dropdown-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor } from '../../types/shared.js';

	let {
		key = '',
		description,
		shortcut,
		variant,
		color,
		isDisabled = false,
		showDivider = false,
		startContent,
		endContent,
		onclick,
		class: className = '',
		children
	}: {
		key?: string;
		description?: string;
		shortcut?: string;
		variant?: NonNullable<ListboxVariantProps['variant']>;
		color?: AvelixUIColor;
		isDisabled?: boolean;
		showDivider?: boolean;
		startContent?: Snippet;
		endContent?: Snippet;
		onclick?: () => void;
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getDropdownContext();
	const slots = $derived(
		listboxVariants({
			variant: variant ?? ctx?.variant ?? 'flat',
			color: color ?? ctx?.color ?? 'default',
			radius: ctx?.radius ?? 'lg'
		})
	);
</script>

<DropdownPrimitive.Item
	disabled={isDisabled}
	onSelect={() => {
		if (key) ctx?.onAction?.(key);
		onclick?.();
	}}
	class={cn(slots.item(), className)}
>
	{#if startContent}
		<span class="shrink-0 flex items-center">{@render startContent()}</span>
	{/if}
	<div class={slots.itemWrapper()}>
		<span class={slots.itemTitle()}>{@render children?.()}</span>
		{#if description}
			<span class={slots.itemDescription()}>{description}</span>
		{/if}
	</div>
	{#if shortcut}
		<kbd class={slots.shortcut()}>{shortcut}</kbd>
	{/if}
	{#if endContent}
		<span class="shrink-0 flex items-center">{@render endContent()}</span>
	{/if}
</DropdownPrimitive.Item>
{#if showDivider}
	<DropdownPrimitive.Separator class={slots.divider()} />
{/if}
