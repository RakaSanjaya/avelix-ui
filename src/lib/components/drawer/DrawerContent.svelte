<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Dialog } from 'bits-ui';
	import { fade, fly } from 'svelte/transition';
	import { getDrawerContext } from './drawer-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		class: className = '',
		children
	}: {
		class?: string;
		children?: Snippet<[{ close: () => void }]>;
	} = $props();

	const ctx = getDrawerContext();

	const flyParams = $derived.by(() => {
		const p = ctx?.placement ?? 'right';
		if (p === 'left') return { x: -420, duration: 240 };
		if (p === 'top') return { y: -420, duration: 240 };
		if (p === 'bottom') return { y: 420, duration: 240 };
		return { x: 420, duration: 240 };
	});
</script>

<Dialog.Portal>
	<Dialog.Overlay forceMount>
		{#snippet child({ props, open })}
			{#if open}
				<div
					{...props}
					transition:fade={{ duration: 200 }}
					class={cn(ctx?.slots.backdrop(), ctx?.classNames?.backdrop)}
				></div>
			{/if}
		{/snippet}
	</Dialog.Overlay>

	<Dialog.Content
		forceMount
		interactOutsideBehavior={ctx?.isDismissable ? 'close' : 'ignore'}
	>
		{#snippet child({ props, open })}
			{#if open}
				<div class={cn(ctx?.slots.wrapper(), ctx?.classNames?.wrapper)}>
					<div
						{...props}
						transition:fly={flyParams}
						class={cn(ctx?.slots.base(), ctx?.classNames?.base, className)}
					>
						{#if !ctx?.hideCloseButton}
							<Dialog.Close
								aria-label="Close drawer"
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
