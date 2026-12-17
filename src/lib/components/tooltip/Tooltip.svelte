<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Tooltip as TooltipPrimitive } from 'bits-ui';
	import { scale } from 'svelte/transition';
	import { popoverVariants, type PopoverVariantProps } from '../popover/popover.variants.js';
	import { mapPlacement } from '../../utils/placement.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIPlacement } from '../../types/shared.js';

	let {
		content,
		isOpen = $bindable(false),
		delay = 0,
		closeDelay = 300,
		placement = 'top',
		offset = 7,
		showArrow = false,
		color = 'default',
		size = 'md',
		radius = 'md',
		shadow = 'sm',
		isDisabled = false,
		class: className = '',
		children
	}: Omit<PopoverVariantProps, 'backdrop'> & {
		content: string | Snippet;
		isOpen?: boolean;
		delay?: number;
		closeDelay?: number;
		placement?: AvelixUIPlacement;
		offset?: number;
		showArrow?: boolean;
		isDisabled?: boolean;
		class?: string;
		children?: Snippet;
	} = $props();

	const slots = $derived(popoverVariants({ color, size, radius, shadow }));
	const floatingPos = $derived(mapPlacement(placement));
</script>

<TooltipPrimitive.Provider delayDuration={delay} skipDelayDuration={closeDelay} disabled={isDisabled}>
	<TooltipPrimitive.Root bind:open={isOpen}>
		<TooltipPrimitive.Trigger>
			{#snippet child({ props })}
				<span {...props} class="inline-flex">
					{@render children?.()}
				</span>
			{/snippet}
		</TooltipPrimitive.Trigger>
		<TooltipPrimitive.Portal>
			<TooltipPrimitive.Content
				forceMount
				side={floatingPos.side}
				align={floatingPos.align}
				sideOffset={offset}
			>
				{#snippet child({ props, wrapperProps, open })}
					{#if open}
						<div {...wrapperProps} class="z-50">
							<div
								{...props}
								transition:scale={{ duration: 130, start: 0.94, opacity: 0 }}
								class={cn(slots.content(), 'px-2.5 py-1', className)}
							>
								{#if showArrow}
									<TooltipPrimitive.Arrow class={slots.arrow()} />
								{/if}
								{#if typeof content === 'string'}
									{content}
								{:else}
									{@render content()}
								{/if}
							</div>
						</div>
					{/if}
				{/snippet}
			</TooltipPrimitive.Content>
		</TooltipPrimitive.Portal>
	</TooltipPrimitive.Root>
</TooltipPrimitive.Provider>
