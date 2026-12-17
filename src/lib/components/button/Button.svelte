<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { buttonVariants, type ButtonVariantProps } from './button.variants.js';
	import { getButtonGroupContext } from './button-context.svelte.js';
	import { ripple } from '../../actions/ripple.svelte.js';
	import { cn } from '../../utils/cn.js';
	import { Spinner } from '../spinner/index.js';

	type CommonProps = {
		variant?: ButtonVariantProps['variant'];
		color?: ButtonVariantProps['color'];
		size?: ButtonVariantProps['size'];
		radius?: ButtonVariantProps['radius'];
		fullWidth?: boolean;
		isIconOnly?: boolean;
		isDisabled?: boolean;
		isLoading?: boolean;
		spinnerPlacement?: 'start' | 'end';
		disableRipple?: boolean;
		disableAnimation?: boolean;
		href?: string;
		class?: string;
		startContent?: Snippet;
		endContent?: Snippet;
		spinner?: Snippet;
		children?: Snippet;
	};

	let {
		variant,
		color,
		size,
		radius,
		fullWidth,
		isIconOnly = false,
		isDisabled = false,
		isLoading = false,
		spinnerPlacement = 'start',
		disableRipple,
		disableAnimation,
		href,
		type = 'button',
		class: className = '',
		startContent,
		endContent,
		spinner,
		children,
		...restProps
	}: CommonProps &
		Omit<HTMLButtonAttributes, keyof CommonProps> &
		Omit<HTMLAnchorAttributes, keyof CommonProps> = $props();

	const group = getButtonGroupContext();

	const effVariant = $derived(variant ?? group?.variant ?? 'solid');
	const effColor = $derived(color ?? group?.color ?? 'default');
	const effSize = $derived(size ?? group?.size ?? 'md');
	const effRadius = $derived(radius ?? group?.radius);
	const effFullWidth = $derived(fullWidth ?? group?.fullWidth ?? false);
	const effDisabled = $derived(isDisabled || group?.isDisabled || isLoading);
	const effDisableAnim = $derived(disableAnimation ?? group?.disableAnimation ?? false);
	const effDisableRipple = $derived(
		disableRipple ?? group?.disableRipple ?? effDisableAnim ?? effDisabled
	);

	let pressed = $state(false);

	const computedClass = $derived(
		cn(
			buttonVariants({
				variant: effVariant,
				color: effColor,
				size: effSize,
				radius: effRadius,
				fullWidth: effFullWidth,
				isIconOnly,
				isInGroup: Boolean(group),
				disableAnimation: effDisableAnim
			}),
			className
		)
	);

	const spinnerColor = $derived(
		effVariant === 'solid' || effVariant === 'shadow' ? 'current' : effColor
	);
</script>

{#snippet loadingIndicator()}
	{#if spinner}
		{@render spinner()}
	{:else}
		<Spinner size="sm" color={spinnerColor} variant="simple" />
	{/if}
{/snippet}

{#if href && !effDisabled}
	<a
		{href}
		class={computedClass}
		data-disabled={effDisabled ? 'true' : undefined}
		data-pressed={pressed ? 'true' : undefined}
		data-loading={isLoading ? 'true' : undefined}
		use:ripple={{ disabled: effDisableRipple }}
		onpointerdown={() => (pressed = true)}
		onpointerup={() => (pressed = false)}
		onpointerleave={() => (pressed = false)}
		{...restProps}
	>
		{#if isLoading && spinnerPlacement === 'start'}
			{@render loadingIndicator()}
		{:else if startContent}
			{@render startContent()}
		{/if}
		{#if !(isIconOnly && isLoading)}
			{@render children?.()}
		{/if}
		{#if isLoading && spinnerPlacement === 'end'}
			{@render loadingIndicator()}
		{:else if endContent}
			{@render endContent()}
		{/if}
	</a>
{:else}
	<button
		{type}
		disabled={effDisabled}
		aria-disabled={effDisabled ? 'true' : undefined}
		aria-busy={isLoading ? 'true' : undefined}
		data-disabled={effDisabled ? 'true' : undefined}
		data-pressed={pressed && !effDisabled ? 'true' : undefined}
		data-loading={isLoading ? 'true' : undefined}
		class={computedClass}
		use:ripple={{ disabled: effDisableRipple }}
		onpointerdown={() => {
			if (!effDisabled) pressed = true;
		}}
		onpointerup={() => (pressed = false)}
		onpointerleave={() => (pressed = false)}
		{...restProps}
	>
		{#if isLoading && spinnerPlacement === 'start'}
			{@render loadingIndicator()}
		{:else if startContent}
			{@render startContent()}
		{/if}
		{#if !(isIconOnly && isLoading)}
			{@render children?.()}
		{/if}
		{#if isLoading && spinnerPlacement === 'end'}
			{@render loadingIndicator()}
		{:else if endContent}
			{@render endContent()}
		{/if}
	</button>
{/if}
