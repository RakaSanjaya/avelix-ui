<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DropdownMenu as DropdownPrimitive } from 'bits-ui';
	import { setDropdownContext } from './dropdown-context.svelte.js';
	import type { AvelixUIColor, AvelixUIPlacement, AvelixUIRadius } from '../../types/shared.js';
	import type { ListboxVariantProps } from '../listbox/listbox.variants.js';

	let {
		isOpen = $bindable(false),
		placement = 'bottom-start',
		offset = 6,
		variant = 'flat',
		color = 'default',
		radius = 'lg',
		onOpenChange,
		onAction,
		children
	}: {
		isOpen?: boolean;
		placement?: AvelixUIPlacement;
		offset?: number;
		variant?: NonNullable<ListboxVariantProps['variant']>;
		color?: AvelixUIColor;
		radius?: AvelixUIRadius;
		onOpenChange?: (open: boolean) => void;
		onAction?: (key: string) => void;
		children?: Snippet;
	} = $props();

	setDropdownContext({
		get placement() {
			return placement;
		},
		get offset() {
			return offset;
		},
		get variant() {
			return variant;
		},
		get color() {
			return color;
		},
		get radius() {
			return radius;
		},
		onAction(key: string) {
			onAction?.(key);
		}
	});
</script>

<DropdownPrimitive.Root bind:open={isOpen} {onOpenChange}>
	{@render children?.()}
</DropdownPrimitive.Root>
