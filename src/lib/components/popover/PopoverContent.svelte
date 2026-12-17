<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Popover as PopoverPrimitive } from 'bits-ui';
	import { fade, scale } from 'svelte/transition';
	import { getPopoverContext } from './popover-context.svelte.js';
	import { mapPlacement } from '../../utils/placement.js';
	import { cn } from '../../utils/cn.js';

	let {
		class: className = '',
		children
	}: {
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getPopoverContext();
	const floatingPos = $derived(mapPlacement(ctx?.placement ?? 'bottom'));
</script>

<PopoverPrimitive.Portal>
	{#if ctx?.backdrop !== 'transparent'}
		<PopoverPrimitive.Overlay forceMount>
			{#snippet child({ props, open })}
				{#if open}
					<div
						{...props}
						transition:fade={{ duration: 150 }}
						class={cn(ctx?.slots.backdrop(), ctx?.classNames?.backdrop)}
					></div>
				{/if}
			{/snippet}
		</PopoverPrimitive.Overlay>
	{/if}

	<PopoverPrimitive.Content
		forceMount
		side={floatingPos.side}
		align={floatingPos.align}
		sideOffset={ctx?.offset ?? 7}
	>
		{#snippet child({ props, wrapperProps, open })}
			{#if open}
				<div {...wrapperProps} class="z-50">
					<div
						{...props}
						transition:scale={{ duration: 160, start: 0.94, opacity: 0 }}
						class={cn(ctx?.slots.content(), ctx?.classNames?.content, className)}
					>
						{#if ctx?.showArrow}
							<PopoverPrimitive.Arrow class={cn(ctx?.slots.arrow(), ctx?.classNames?.arrow)} />
						{/if}
						{@render children?.()}
					</div>
				</div>
			{/if}
		{/snippet}
	</PopoverPrimitive.Content>
</PopoverPrimitive.Portal>
