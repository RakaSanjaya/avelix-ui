<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Toggle } from 'bits-ui';
	import { buttonVariants, type ButtonVariantProps } from '../button/button.variants.js';
	import { ripple } from '../../actions/ripple.svelte.js';
	import { cn } from '../../utils/cn.js';

	let {
		isSelected = $bindable(false),
		variant = 'flat',
		color = 'primary',
		size = 'md',
		radius,
		isIconOnly = false,
		isDisabled = false,
		disableRipple = false,
		disableAnimation = false,
		onChange,
		class: className = '',
		children,
		...restProps
	}: {
		isSelected?: boolean;
		variant?: ButtonVariantProps['variant'];
		color?: ButtonVariantProps['color'];
		size?: ButtonVariantProps['size'];
		radius?: ButtonVariantProps['radius'];
		isIconOnly?: boolean;
		isDisabled?: boolean;
		disableRipple?: boolean;
		disableAnimation?: boolean;
		onChange?: (pressed: boolean) => void;
		class?: string;
		children?: Snippet;
		[key: string]: unknown;
	} = $props();

	const activeVariant = $derived(isSelected ? 'solid' : variant);
</script>

<Toggle.Root
	bind:pressed={isSelected}
	onPressedChange={(v) => onChange?.(v)}
	disabled={isDisabled}
	data-selected={isSelected ? 'true' : undefined}
	data-disabled={isDisabled ? 'true' : undefined}
	class={cn(
		buttonVariants({
			variant: activeVariant,
			color: isSelected ? color : 'default',
			size,
			radius,
			isIconOnly,
			disableAnimation
		}),
		className
	)}
	{...restProps}
>
	{#snippet child({ props })}
		<button
			{...props}
			use:ripple={{ disabled: disableRipple || disableAnimation || isDisabled }}
		>
			{@render children?.()}
		</button>
	{/snippet}
</Toggle.Root>
