<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Tabs as TabsPrimitive } from 'bits-ui';
	import { tabsVariants, type TabsSlots, type TabsVariantProps } from './tabs.variants.js';
	import { setTabsContext } from './tabs-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	export interface TabDefinition {
		key: string;
		title: string | Snippet;
		content?: string | Snippet;
		disabled?: boolean;
	}

	let {
		selectedKey = $bindable(''),
		items,
		variant = 'solid',
		color = 'default',
		size = 'md',
		radius = 'md',
		fullWidth = false,
		isVertical = false,
		placement = 'top',
		isDisabled = false,
		destroyInactiveTabPanel = false,
		onSelectionChange,
		class: className = '',
		classNames,
		children
	}: TabsVariantProps & {
		selectedKey?: string;
		items?: TabDefinition[];
		placement?: 'top' | 'bottom' | 'start' | 'end';
		isDisabled?: boolean;
		destroyInactiveTabPanel?: boolean;
		onSelectionChange?: (key: string) => void;
		class?: string;
		classNames?: SlotsToClasses<TabsSlots>;
		children?: Snippet;
	} = $props();

	let tabListEl: HTMLElement | undefined = $state();
	let cursorStyle = $state('');

	const effectiveVertical = $derived(isVertical || placement === 'start' || placement === 'end');

	const slots = $derived(
		tabsVariants({ variant, color, size, radius, fullWidth, isVertical: effectiveVertical })
	);

	setTabsContext({
		get activeKey() {
			return selectedKey;
		},
		get variant() {
			return variant ?? 'solid';
		},
		get fullWidth() {
			return fullWidth ?? false;
		},
		get isVertical() {
			return effectiveVertical;
		},
		get slots() {
			return slots;
		},
		get classNames() {
			return classNames;
		},
		get destroyInactiveTabPanel() {
			return destroyInactiveTabPanel;
		}
	});

	function updateCursor() {
		if (!tabListEl) return;
		const activeTrigger = tabListEl.querySelector<HTMLElement>('[data-state="active"]');
		if (!activeTrigger) {
			cursorStyle = 'opacity: 0;';
			return;
		}
		const left = activeTrigger.offsetLeft;
		const top = activeTrigger.offsetTop;
		const width = activeTrigger.offsetWidth;
		const height = activeTrigger.offsetHeight;

		if (variant === 'underlined') {
			if (effectiveVertical) {
				cursorStyle = `width: 2px; height: ${height}px; top: 0; left: auto; right: 0; bottom: auto; transform: translateY(${top}px); opacity: 1;`;
			} else {
				cursorStyle = `width: ${width}px; height: 2px; top: auto; left: 0; bottom: 0; transform: translateX(${left}px); opacity: 1;`;
			}
		} else {
			cursorStyle = `width: ${width}px; height: ${height}px; top: 0; left: 0; bottom: auto; transform: translate(${left}px, ${top}px); opacity: 1;`;
		}
	}

	$effect(() => {
		selectedKey;
		variant;
		size;
		radius;
		color;
		fullWidth;
		effectiveVertical;
		items;
		queueMicrotask(updateCursor);
	});

	$effect(() => {
		if (!tabListEl || typeof ResizeObserver === 'undefined') return;
		const observer = new ResizeObserver(() => updateCursor());
		observer.observe(tabListEl);
		return () => observer.disconnect();
	});
</script>

<TabsPrimitive.Root
	bind:value={selectedKey}
	orientation={effectiveVertical ? 'vertical' : 'horizontal'}
	onValueChange={(v) => onSelectionChange?.(v)}
	class={cn(
		slots.base(),
		placement === 'bottom' && 'flex-col-reverse',
		placement === 'end' && 'flex-row-reverse',
		isDisabled && 'opacity-disabled pointer-events-none',
		classNames?.base,
		className
	)}
>
	{#if items}
		<div
			bind:this={tabListEl}
			class={cn('relative', fullWidth ? 'flex w-full' : 'inline-flex', effectiveVertical && 'flex-col')}
		>
			<TabsPrimitive.List class={cn(slots.tabList(), classNames?.tabList)}>
				<span aria-hidden="true" class={cn(slots.cursor(), classNames?.cursor)} style={cursorStyle}></span>
				{#each items as item (item.key)}
					<TabsPrimitive.Trigger
						value={item.key}
						disabled={item.disabled || isDisabled}
						class={cn(slots.tab(), classNames?.tab)}
					>
						<span class={cn(slots.tabContent(), classNames?.tabContent)}>
							{#if typeof item.title === 'string'}
								{item.title}
							{:else}
								{@render item.title()}
							{/if}
						</span>
					</TabsPrimitive.Trigger>
				{/each}
			</TabsPrimitive.List>
		</div>
		{#each items as item (item.key)}
			{#if !destroyInactiveTabPanel || selectedKey === item.key}
				<TabsPrimitive.Content value={item.key} class={cn(slots.panel(), classNames?.panel)}>
					{#if typeof item.content === 'string'}
						{item.content}
					{:else if item.content}
						{@render item.content()}
					{/if}
				</TabsPrimitive.Content>
			{/if}
		{/each}
	{:else}
		{@render children?.()}
	{/if}
</TabsPrimitive.Root>
