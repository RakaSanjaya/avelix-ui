<script lang="ts">
	import type { Snippet } from 'svelte';
	import { sidebarVariants, type SidebarSlots, type SidebarVariantProps } from './sidebar.variants.js';
	import { setSidebarContext } from './sidebar-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor, SlotsToClasses } from '../../types/shared.js';

	let {
		isCollapsed = $bindable(false),
		activeKey = $bindable(''),
		variant = 'bordered',
		radius = 'md',
		color = 'primary',
		onSelect,
		header,
		footer,
		class: className = '',
		classNames,
		children
	}: SidebarVariantProps & {
		isCollapsed?: boolean;
		activeKey?: string;
		color?: AvelixUIColor;
		onSelect?: (key: string) => void;
		header?: Snippet;
		footer?: Snippet;
		class?: string;
		classNames?: SlotsToClasses<SidebarSlots>;
		children?: Snippet;
	} = $props();

	const slots = $derived(sidebarVariants({ isCollapsed, variant, radius }));

	setSidebarContext({
		get isCollapsed() {
			return isCollapsed;
		},
		get radius() {
			return radius;
		},
		get activeKey() {
			return activeKey;
		},
		get color() {
			return color;
		},
		selectKey(key: string) {
			activeKey = key;
			onSelect?.(key);
		}
	});
</script>

<aside class={cn(slots.base(), classNames?.base, className)} aria-label="Sidebar navigation">
	{#if header}
		<div class={cn(slots.header(), classNames?.header)}>
			{@render header()}
		</div>
	{/if}

	<nav class={cn(slots.body(), classNames?.body)}>
		{@render children?.()}
	</nav>

	{#if footer}
		<div class={cn(slots.footer(), classNames?.footer)}>
			{@render footer()}
		</div>
	{/if}
</aside>
