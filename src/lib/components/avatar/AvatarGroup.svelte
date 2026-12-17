<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { setAvatarGroupContext } from './avatar-context.svelte.js';
	import Avatar from './Avatar.svelte';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor, AvelixUIRadius, AvelixUISize } from '../../types/shared.js';

	let {
		max = 5,
		total,
		size = 'md',
		color = 'default',
		radius = 'full',
		isBordered = true,
		isDisabled = false,
		isGrid = false,
		renderCount,
		class: className = '',
		children,
		...restProps
	}: HTMLAttributes<HTMLDivElement> & {
		max?: number;
		total?: number;
		size?: AvelixUISize;
		color?: AvelixUIColor;
		radius?: AvelixUIRadius;
		isBordered?: boolean;
		isDisabled?: boolean;
		isGrid?: boolean;
		renderCount?: Snippet<[number]>;
		children?: Snippet;
	} = $props();

	setAvatarGroupContext({
		get size() {
			return size;
		},
		get color() {
			return color;
		},
		get radius() {
			return radius;
		},
		get isBordered() {
			return isBordered;
		},
		get isDisabled() {
			return isDisabled;
		},
		get isGrid() {
			return isGrid;
		}
	});

	const remainingCount = $derived(total && total > max ? total - max : 0);
</script>

<div
	role="group"
	class={cn(
		'flex items-center justify-center h-auto w-max',
		isGrid ? 'grid grid-cols-4 gap-3' : '',
		className
	)}
	{...restProps}
>
	{@render children?.()}
	{#if remainingCount > 0}
		{#if renderCount}
			{@render renderCount(remainingCount)}
		{:else}
			<Avatar name={`+${remainingCount}`} class="bg-default-200 text-default-700 font-medium">
				{#snippet fallback()}
					<span class="text-tiny font-semibold">+{remainingCount}</span>
				{/snippet}
			</Avatar>
		{/if}
	{/if}
</div>
