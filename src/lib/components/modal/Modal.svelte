<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Dialog } from 'bits-ui';
	import { modalVariants, type ModalSlots, type ModalVariantProps } from './modal.variants.js';
	import { setModalContext } from './modal-context.svelte.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	let {
		isOpen = $bindable(false),
		size = 'md',
		radius = 'lg',
		backdrop = 'opaque',
		shadow = 'sm',
		placement = 'auto',
		scrollBehavior = 'normal',
		isDismissable = true,
		isKeyboardDismissDisabled = false,
		hideCloseButton = false,
		onOpenChange,
		onClose,
		classNames,
		children
	}: ModalVariantProps & {
		isOpen?: boolean;
		isDismissable?: boolean;
		isKeyboardDismissDisabled?: boolean;
		hideCloseButton?: boolean;
		onOpenChange?: (open: boolean) => void;
		onClose?: () => void;
		classNames?: SlotsToClasses<ModalSlots>;
		children?: Snippet;
	} = $props();

	const slots = $derived(
		modalVariants({ size, radius, backdrop, shadow, placement, scrollBehavior })
	);

	function close() {
		isOpen = false;
		onOpenChange?.(false);
		onClose?.();
	}

	setModalContext({
		get slots() {
			return slots;
		},
		get classNames() {
			return classNames;
		},
		get isDismissable() {
			return isDismissable;
		},
		get isKeyboardDismissDisabled() {
			return isKeyboardDismissDisabled;
		},
		get hideCloseButton() {
			return hideCloseButton;
		},
		close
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
