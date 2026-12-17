<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DropdownMenu as DropdownPrimitive } from 'bits-ui';
	import { scale } from 'svelte/transition';
	import { getDropdownContext } from './dropdown-context.svelte.js';
	import { mapPlacement } from '../../utils/placement.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIRadius } from '../../types/shared.js';

	let {
		ariaLabel = 'Dropdown menu',
		class: className = '',
		children
	}: {
		ariaLabel?: string;
		class?: string;
		children?: Snippet;
	} = $props();

	const menuRadiusClass: Record<AvelixUIRadius, string> = {
		none: 'rounded-none',
		sm: 'rounded-small',
		md: 'rounded-medium',
		lg: 'rounded-large',
		full: 'rounded-full'
	};

	const ctx = getDropdownContext();
	const pos = $derived(mapPlacement(ctx?.placement ?? 'bottom-start'));
	const radius = $derived(ctx?.radius ?? 'lg');
</script>

<DropdownPrimitive.Portal>
	<DropdownPrimitive.Content
		forceMount
		side={pos.side}
		align={pos.align}
		sideOffset={ctx?.offset ?? 6}
		aria-label={ariaLabel}
	>
		{#snippet child({ props, wrapperProps, open })}
			{#if open}
				<div {...wrapperProps} class="z-50">
					<div
						{...props}
						transition:scale={{ duration: 150, start: 0.94, opacity: 0 }}
						class={cn(
							'z-50 min-w-[200px] p-1.5 rounded-large bg-content1 text-foreground shadow-medium outline-none border border-divider/30',
							menuRadiusClass[radius],
							className
						)}
					>
						{@render children?.()}
					</div>
				</div>
			{/if}
		{/snippet}
	</DropdownPrimitive.Content>
</DropdownPrimitive.Portal>
