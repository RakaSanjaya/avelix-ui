<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Dialog } from 'bits-ui';
	import { fade, scale } from 'svelte/transition';
	import { getModalContext } from './modal-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		class: className = '',
		children
	}: {
		class?: string;
		children?: Snippet<[{ close: () => void }]>;
	} = $props();

	const ctx = getModalContext();
</script>

<Dialog.Portal>
	<Dialog.Overlay forceMount>
		{#snippet child({ props, open })}
			{#if open}
				<div
					{...props}
					transition:fade={{ duration: 180 }}
					class={cn(ctx?.slots.backdrop(), ctx?.classNames?.backdrop)}
				></div>
			{/if}
		{/snippet}
	</Dialog.Overlay>

	<Dialog.Content
		forceMount
		interactOutsideBehavior={ctx?.isDismissable ? 'close' : 'ignore'}
		escapeKeydownBehavior={ctx?.isKeyboardDismissDisabled ? 'ignore' : 'close'}
	>
		{#snippet child({ props, open })}
			{#if open}
				<div class={cn(ctx?.slots.wrapper(), ctx?.classNames?.wrapper)}>
					<div
						{...props}
						transition:scale={{ duration: 200, start: 0.96, opacity: 0 }}
						class={cn(ctx?.slots.base(), ctx?.classNames?.base, className)}
					>
						{#if !ctx?.hideCloseButton}
							<Dialog.Close
								aria-label="Close"
								class={cn(ctx?.slots.closeButton(), ctx?.classNames?.closeButton)}
							>
								<Icon name="close" class="size-4" />
							</Dialog.Close>
						{/if}
						{@render children?.({ close: () => ctx?.close() })}
					</div>
				</div>
			{/if}
		{/snippet}
	</Dialog.Content>
</Dialog.Portal>
