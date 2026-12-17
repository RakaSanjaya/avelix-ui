<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import { tableVariants, type TableSlots, type TableVariantProps } from './table.variants.js';
	import { setTableContext, type SortDescriptor } from './table-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor, SlotsToClasses } from '../../types/shared.js';

	let {
		ariaLabel = 'Data table',
		selectionMode = 'none',
		selectedKeys = $bindable<string[]>([]),
		sortDescriptor = $bindable<SortDescriptor | undefined>(undefined),
		color = 'primary',
		layout = 'auto',
		radius = 'lg',
		shadow = 'sm',
		hideHeader = false,
		isStriped = false,
		isCompact = false,
		isHeaderSticky = false,
		removeWrapper = false,
		topContent,
		bottomContent,
		bottomContentPlacement = 'inside',
		footer,
		onSelectionChange,
		onSortChange,
		class: className = '',
		classNames,
		children
	}: Omit<TableVariantProps, 'isSelectable'> & {
		ariaLabel?: string;
		selectionMode?: 'none' | 'single' | 'multiple';
		selectedKeys?: string[];
		sortDescriptor?: SortDescriptor;
		color?: AvelixUIColor;
		topContent?: Snippet;
		bottomContent?: Snippet;
		bottomContentPlacement?: 'inside' | 'outside';
		footer?: Snippet;
		onSelectionChange?: (keys: string[]) => void;
		onSortChange?: (descriptor: SortDescriptor) => void;
		class?: string;
		classNames?: SlotsToClasses<TableSlots>;
		children?: Snippet;
	} = $props();

	let allRowKeys = $state<string[]>([]);

	const slots = $derived(
		tableVariants({
			color,
			layout,
			radius,
			shadow,
			hideHeader,
			isStriped,
			isCompact,
			isHeaderSticky,
			isSelectable: selectionMode !== 'none',
			removeWrapper
		})
	);

	setTableContext({
		get slots() {
			return slots;
		},
		get classNames() {
			return classNames;
		},
		get selectionMode() {
			return selectionMode;
		},
		get color() {
			return color;
		},
		get selectedKeys() {
			return selectedKeys;
		},
		get allRowKeys() {
			return allRowKeys;
		},
		get sortDescriptor() {
			return sortDescriptor;
		},
		registerRowKey(key: string) {
			untrack(() => {
				if (!allRowKeys.includes(key)) {
					allRowKeys = [...allRowKeys, key];
				}
			});
		},
		unregisterRowKey(key: string) {
			untrack(() => {
				allRowKeys = allRowKeys.filter((k) => k !== key);
			});
		},
		toggleRow(key: string) {
			if (selectionMode === 'none') return;
			let next: string[];
			if (selectionMode === 'single') {
				next = selectedKeys.includes(key) ? [] : [key];
			} else {
				next = selectedKeys.includes(key)
					? selectedKeys.filter((k) => k !== key)
					: [...selectedKeys, key];
			}
			selectedKeys = next;
			onSelectionChange?.(next);
		},
		toggleAll() {
			if (selectionMode !== 'multiple') return;
			const next = selectedKeys.length === allRowKeys.length ? [] : [...allRowKeys];
			selectedKeys = next;
			onSelectionChange?.(next);
		},
		toggleSort(column: string) {
			const nextDir =
				sortDescriptor?.column === column && sortDescriptor.direction === 'ascending'
					? 'descending'
					: 'ascending';
			const next: SortDescriptor = { column, direction: nextDir };
			sortDescriptor = next;
			onSortChange?.(next);
		}
	});
</script>

<div class={cn(slots.base(), classNames?.base, className)}>
	{@render topContent?.()}
	<div class={cn(slots.wrapper(), classNames?.wrapper)}>
		<div class="w-full overflow-x-auto">
			<table aria-label={ariaLabel} class={cn(slots.table(), classNames?.table)}>
				{@render children?.()}
			</table>
		</div>
		{#if footer}
			<div class={cn(slots.tfoot(), 'px-4 py-2.5', classNames?.tfoot)}>
				{@render footer()}
			</div>
		{:else if bottomContent && bottomContentPlacement === 'inside'}
			<div class={cn(slots.tfoot(), 'px-4 py-2.5', classNames?.tfoot)}>
				{@render bottomContent()}
			</div>
		{/if}
	</div>
	{#if bottomContent && bottomContentPlacement === 'outside'}
		{@render bottomContent()}
	{/if}
</div>
