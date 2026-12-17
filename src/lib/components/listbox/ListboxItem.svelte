<script lang="ts">
	import type { Snippet } from 'svelte';
	import { listboxVariants, type ListboxVariantProps } from './listbox.variants.js';
	import { getListboxContext } from './listbox-context.svelte.js';
	import { ripple } from '../../actions/ripple.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		key,
		title,
		description,
		shortcut,
		variant,
		color,
		isDisabled = false,
		showDivider = false,
		startContent,
		endContent,
		selectedIcon,
		onclick,
		class: className = '',
		children
	}: {
		key: string;
		title?: string;
		description?: string;
		shortcut?: string;
		variant?: NonNullable<ListboxVariantProps['variant']>;
		color?: AvelixUIColor;
		isDisabled?: boolean;
		showDivider?: boolean;
		startContent?: Snippet;
		endContent?: Snippet;
		selectedIcon?: Snippet<[{ isSelected: boolean }]>;
		onclick?: (e: MouseEvent) => void;
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getListboxContext();
	const effVariant = $derived(variant ?? ctx?.variant ?? 'flat');
	const effColor = $derived(color ?? ctx?.color ?? 'default');
	const effRadius = $derived(ctx?.radius ?? 'lg');
	const isSelected = $derived(ctx?.isSelected(key) ?? false);
	const slots = $derived(listboxVariants({ variant: effVariant, color: effColor, radius: effRadius }));

	function handleSelect(e: MouseEvent) {
		if (isDisabled) return;
		ctx?.toggleKey(key);
		ctx?.onAction?.(key);
		onclick?.(e);
	}
</script>

<li role="presentation" class="list-none">
	<button
		type="button"
		role="option"
		aria-selected={isSelected}
		disabled={isDisabled}
		data-selected={isSelected ? 'true' : undefined}
		data-disabled={isDisabled ? 'true' : undefined}
		use:ripple={{ disabled: isDisabled }}
		onclick={handleSelect}
		class={cn(slots.item(), isSelected && 'font-medium', className)}
	>
		{#if startContent}
			<span class="shrink-0 flex items-center">{@render startContent()}</span>
		{/if}
		<div class={slots.itemWrapper()}>
			<span class={slots.itemTitle()}>
				{#if children}
					{@render children()}
				{:else}
					{title}
				{/if}
			</span>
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
		{#if ctx?.selectionMode !== 'none' && !ctx?.hideSelectedIcon}
			{#if selectedIcon}
				{@render selectedIcon({ isSelected })}
			{:else if isSelected}
				<Icon name="check" class={slots.selectedIcon()} />
			{/if}
		{/if}
	</button>
	{#if showDivider}
		<div role="separator" class={slots.divider()}></div>
	{/if}
</li>
