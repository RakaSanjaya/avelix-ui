<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Tabs as TabsPrimitive } from 'bits-ui';
	import { getTabsContext } from './tabs-context.svelte.js';
	import { cn } from '../../utils/cn.js';

	let {
		class: className = '',
		children
	}: {
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getTabsContext();
	let listWrapper: HTMLElement | undefined = $state();
	let cursorStyle = $state('');

	function updateCursor() {
		if (!listWrapper) return;
		const active = listWrapper.querySelector<HTMLElement>('[data-state="active"]');
		if (!active) {
			cursorStyle = 'opacity: 0;';
			return;
		}
		const left = active.offsetLeft;
		const top = active.offsetTop;
		const width = active.offsetWidth;
		const height = active.offsetHeight;

		if (ctx?.variant === 'underlined') {
			if (ctx.isVertical) {
				cursorStyle = `width: 2px; height: ${height}px; top: 0; left: auto; right: 0; bottom: auto; transform: translateY(${top}px); opacity: 1;`;
			} else {
				cursorStyle = `width: ${width}px; height: 2px; top: auto; left: 0; bottom: 0; transform: translateX(${left}px); opacity: 1;`;
			}
		} else {
			cursorStyle = `width: ${width}px; height: ${height}px; top: 0; left: 0; bottom: auto; transform: translate(${left}px, ${top}px); opacity: 1;`;
		}
	}

	$effect(() => {
		ctx?.activeKey;
		ctx?.variant;
		ctx?.fullWidth;
		ctx?.isVertical;
		queueMicrotask(updateCursor);
	});

	$effect(() => {
		if (!listWrapper || typeof ResizeObserver === 'undefined') return;
		const observer = new ResizeObserver(() => updateCursor());
		observer.observe(listWrapper);
		return () => observer.disconnect();
	});
</script>

<div
	bind:this={listWrapper}
	class={cn('relative', ctx?.fullWidth ? 'flex w-full' : 'inline-flex', ctx?.isVertical && 'flex-col')}
>
	<TabsPrimitive.List class={cn(ctx?.slots.tabList(), ctx?.classNames?.tabList, className)}>
		<span aria-hidden="true" class={cn(ctx?.slots.cursor(), ctx?.classNames?.cursor)} style={cursorStyle}></span>
		{@render children?.()}
	</TabsPrimitive.List>
</div>
