<script lang="ts">
	import type { Snippet } from 'svelte';
	import { listboxVariants, type ListboxSlots, type ListboxVariantProps } from './listbox.variants.js';
	import { setListboxContext } from './listbox-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor, SlotsToClasses } from '../../types/shared.js';

	let {
		selectionMode = 'none',
		selectedKeys = $bindable<string[]>([]),
		disallowEmptySelection = false,
		variant = 'flat',
		color = 'default',
		radius = 'lg',
		hideSelectedIcon = false,
		emptyContent = 'No items.',
		isEmpty = false,
		topContent,
		bottomContent,
		onAction,
		onSelectionChange,
		class: className = '',
		classNames,
		children
	}: {
		selectionMode?: 'none' | 'single' | 'multiple';
		selectedKeys?: string[];
		disallowEmptySelection?: boolean;
		variant?: NonNullable<ListboxVariantProps['variant']>;
		color?: AvelixUIColor;
		radius?: ListboxVariantProps['radius'];
		hideSelectedIcon?: boolean;
		emptyContent?: string | Snippet;
		isEmpty?: boolean;
		topContent?: Snippet;
		bottomContent?: Snippet;
		onAction?: (key: string) => void;
		onSelectionChange?: (keys: string[]) => void;
		class?: string;
		classNames?: SlotsToClasses<ListboxSlots>;
		children?: Snippet;
	} = $props();

	const slots = $derived(listboxVariants({ variant, color, radius }));

	setListboxContext({
		get variant() {
			return variant;
		},
		get color() {
			return color;
		},
		get radius() {
			return radius;
		},
		get selectionMode() {
			return selectionMode;
		},
		get hideSelectedIcon() {
			return hideSelectedIcon;
		},
		isSelected(key: string) {
			return selectedKeys.includes(key);
		},
		toggleKey(key: string) {
			if (selectionMode === 'none') return;
			let next: string[];
			if (selectionMode === 'single') {
				if (selectedKeys.includes(key)) {
					next = disallowEmptySelection ? selectedKeys : [];
				} else {
					next = [key];
				}
			} else {
				if (selectedKeys.includes(key)) {
					next =
						disallowEmptySelection && selectedKeys.length <= 1
							? selectedKeys
							: selectedKeys.filter((k) => k !== key);
				} else {
					next = [...selectedKeys, key];
				}
			}
			selectedKeys = next;
			onSelectionChange?.(next);
		},
		onAction(key: string) {
			onAction?.(key);
		}
	});
</script>

<div class={cn(slots.base(), classNames?.base, className)}>
	{@render topContent?.()}
	{#if isEmpty}
		<div class={cn(slots.emptyContent(), classNames?.emptyContent)}>
			{#if typeof emptyContent === 'string'}{emptyContent}{:else}{@render emptyContent()}{/if}
		</div>
	{:else}
		<ul role="listbox" aria-multiselectable={selectionMode === 'multiple'} class={cn(slots.list(), classNames?.list)}>
			{@render children?.()}
		</ul>
	{/if}
	{@render bottomContent?.()}
</div>
