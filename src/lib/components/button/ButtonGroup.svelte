<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { setButtonGroupContext } from './button-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor, AvelixUIRadius, AvelixUISize, AvelixUIVariant } from '../../types/shared.js';

	let {
		size = 'md',
		color = 'default',
		variant = 'solid',
		radius,
		fullWidth = false,
		isDisabled = false,
		disableAnimation = false,
		disableRipple = false,
		class: className = '',
		children,
		...restProps
	}: HTMLAttributes<HTMLDivElement> & {
		size?: AvelixUISize;
		color?: AvelixUIColor;
		variant?: AvelixUIVariant;
		radius?: AvelixUIRadius;
		fullWidth?: boolean;
		isDisabled?: boolean;
		disableAnimation?: boolean;
		disableRipple?: boolean;
		children?: Snippet;
	} = $props();

	setButtonGroupContext({
		get size() {
			return size;
		},
		get color() {
			return color;
		},
		get variant() {
			return variant;
		},
		get radius() {
			return radius;
		},
		get isDisabled() {
			return isDisabled;
		},
		get fullWidth() {
			return fullWidth;
		},
		get disableAnimation() {
			return disableAnimation;
		},
		get disableRipple() {
			return disableRipple;
		}
	});
</script>

<div
	role="group"
	class={cn(
		'inline-flex items-center justify-center h-auto',
		fullWidth ? 'w-full [&>button]:flex-1 [&>a]:flex-1' : '',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>
