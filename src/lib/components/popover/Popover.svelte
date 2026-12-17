<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Popover as PopoverPrimitive } from 'bits-ui';
	import {
		popoverVariants,
		type PopoverSlots,
		type PopoverVariantProps
	} from './popover.variants.js';
	import { setPopoverContext } from './popover-context.svelte.js';
	import type { AvelixUIPlacement, SlotsToClasses } from '../../types/shared.js';

	let {
		isOpen = $bindable(false),
		placement = 'bottom',
		offset = 7,
		showArrow = false,
		color = 'default',
		size = 'md',
		radius = 'lg',
		shadow = 'md',
		backdrop = 'transparent',
		onOpenChange,
		classNames,
		children
	}: PopoverVariantProps & {
		isOpen?: boolean;
		placement?: AvelixUIPlacement;
		offset?: number;
		showArrow?: boolean;
		onOpenChange?: (open: boolean) => void;
		classNames?: SlotsToClasses<PopoverSlots>;
		children?: Snippet;
	} = $props();

	const slots = $derived(popoverVariants({ color, size, radius, shadow, backdrop }));

	setPopoverContext({
		get slots() {
			return slots;
		},
		get classNames() {
			return classNames;
		},
		get placement() {
			return placement;
		},
		get offset() {
			return offset;
		},
		get showArrow() {
			return showArrow;
		},
		get backdrop() {
			return backdrop ?? 'transparent';
		}
	});
</script>

<PopoverPrimitive.Root bind:open={isOpen} {onOpenChange}>
	{@render children?.()}
</PopoverPrimitive.Root>
