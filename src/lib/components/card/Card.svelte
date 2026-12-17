<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cardVariants, type CardSlots, type CardVariantProps } from './card.variants.js';
	import { setCardContext } from './card-context.svelte.js';
	import { ripple } from '../../actions/ripple.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	let {
		shadow = 'md',
		radius = 'lg',
		fullWidth = false,
		isHoverable = false,
		isPressable = false,
		isBlurred = false,
		isFooterBlurred = false,
		isDisabled = false,
		disableRipple = false,
		class: className = '',
		classNames,
		children,
		...restProps
	}: HTMLAttributes<HTMLElement> &
		CardVariantProps & {
			disableRipple?: boolean;
			classNames?: SlotsToClasses<CardSlots>;
			children?: Snippet;
		} = $props();

	let pressed = $state(false);

	const slots = $derived(
		cardVariants({
			shadow,
			radius,
			fullWidth,
			isHoverable,
			isPressable,
			isBlurred,
			isFooterBlurred,
			isDisabled
		})
	);

	setCardContext({
		get slots() {
			return slots;
		},
		get classNames() {
			return classNames;
		}
	});
</script>

{#if isPressable}
	<button
		type="button"
		disabled={isDisabled}
		data-pressed={pressed ? 'true' : undefined}
		class={cn(slots.base(), classNames?.base, className)}
		use:ripple={{ disabled: disableRipple || isDisabled }}
		onpointerdown={() => (pressed = true)}
		onpointerup={() => (pressed = false)}
		onpointerleave={() => (pressed = false)}
		{...restProps}
	>
		{@render children?.()}
	</button>
{:else}
	<div class={cn(slots.base(), classNames?.base, className)} {...restProps}>
		{@render children?.()}
	</div>
{/if}
