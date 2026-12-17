<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ToggleGroup } from 'bits-ui';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIOrientation, AvelixUIRadius } from '../../types/shared.js';

	let {
		type = 'single',
		value = $bindable(),
		orientation = 'horizontal',
		radius = 'md',
		isDisabled = false,
		class: className = '',
		children,
		...restProps
	}: {
		type?: 'single' | 'multiple';
		value?: string | string[];
		orientation?: AvelixUIOrientation;
		radius?: AvelixUIRadius;
		isDisabled?: boolean;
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

{#if type === 'multiple'}
	<ToggleGroup.Root
		type="multiple"
		bind:value={value as string[]}
		{orientation}
		disabled={isDisabled}
		class={cn(
			'inline-flex gap-1 p-1 rounded-medium bg-content2',
			radiusClass[radius],
			orientation === 'vertical' ? 'flex-col' : 'flex-row',
			className
		)}
		{...restProps}
	>
		{@render children?.()}
	</ToggleGroup.Root>
{:else}
	<ToggleGroup.Root
		type="single"
		bind:value={value as string}
		{orientation}
		disabled={isDisabled}
		class={cn(
			'inline-flex gap-1 p-1 rounded-medium bg-content2',
			radiusClass[radius],
			orientation === 'vertical' ? 'flex-col' : 'flex-row',
			className
		)}
		{...restProps}
	>
		{@render children?.()}
	</ToggleGroup.Root>
{/if}
