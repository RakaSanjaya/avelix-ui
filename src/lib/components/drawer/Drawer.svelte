<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Dialog } from 'bits-ui';
	import { drawerVariants, type DrawerSlots, type DrawerVariantProps } from './drawer.variants.js';
	import { setDrawerContext } from './drawer-context.svelte.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	let {
		isOpen = $bindable(false),
		placement = 'right',
		size = 'md',
		backdrop = 'opaque',
		radius = 'lg',
		isDismissable = true,
		hideCloseButton = false,
		onOpenChange,
		onClose,
		classNames,
		children
	}: DrawerVariantProps & {
		isOpen?: boolean;
		isDismissable?: boolean;
		hideCloseButton?: boolean;
		onOpenChange?: (open: boolean) => void;
		onClose?: () => void;
		classNames?: SlotsToClasses<DrawerSlots>;
		children?: Snippet;
	} = $props();

	const slots = $derived(drawerVariants({ placement, size, backdrop, radius }));

	setDrawerContext({
		get slots() {
			return slots;
		},
		get classNames() {
			return classNames;
		},
		get placement() {
			return placement ?? 'right';
		},
		get isDismissable() {
			return isDismissable;
		},
		get hideCloseButton() {
			return hideCloseButton;
		},
		close() {
			isOpen = false;
			onOpenChange?.(false);
			onClose?.();
		}
	});
</script>

<Dialog.Root
	bind:open={isOpen}
	onOpenChange={(open) => {
		onOpenChange?.(open);
		if (!open) onClose?.();
	}}
>
	{@render children?.()}
</Dialog.Root>
