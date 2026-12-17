<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Toolbar as ToolbarPrimitive } from 'bits-ui';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIOrientation, AvelixUIRadius } from '../../types/shared.js';

	let {
		orientation = 'horizontal',
		radius = 'md',
		class: className = '',
		children,
		...restProps
	}: {
		orientation?: AvelixUIOrientation;
		radius?: AvelixUIRadius;
		class?: string;
		children?: Snippet;
		[key: string]: unknown;
	} = $props();

	const radiusClass: Record<AvelixUIRadius, string> = {
		none: 'rounded-none',
		sm: 'rounded-small',
		md: 'rounded-medium',
		lg: 'rounded-large',
		full: 'rounded-full'
	};
</script>

<ToolbarPrimitive.Root
	{orientation}
	class={cn(
		'inline-flex items-center gap-1 p-1.5 rounded-medium bg-content1 border border-divider/60',
		radiusClass[radius],
		orientation === 'vertical' ? 'flex-col' : 'flex-row',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</ToolbarPrimitive.Root>
