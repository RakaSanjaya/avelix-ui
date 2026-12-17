<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { chipVariants, type ChipSlots, type ChipVariantProps } from './chip.variants.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		variant = 'solid',
		color = 'default',
		size = 'md',
		radius = 'full',
		isDisabled = false,
		onClose,
		avatar,
		startContent,
		endContent,
		class: className = '',
		classNames,
		children,
		...restProps
	}: HTMLAttributes<HTMLDivElement> &
		ChipVariantProps & {
			onClose?: (e: MouseEvent) => void;
			avatar?: Snippet;
			startContent?: Snippet;
			endContent?: Snippet;
			classNames?: SlotsToClasses<ChipSlots>;
			children?: Snippet;
		} = $props();

	const slots = $derived(chipVariants({ variant, color, size, radius, isDisabled }));
</script>

<div class={cn(slots.base(), classNames?.base, className)} {...restProps}>
	{#if avatar}
		<span class={cn(slots.avatar(), classNames?.avatar)}>
			{@render avatar()}
		</span>
	{:else if variant === 'dot'}
		<span class={cn(slots.dot(), classNames?.dot)}></span>
	{/if}
	{#if startContent}
		{@render startContent()}
	{/if}
	<span class={cn(slots.content(), classNames?.content)}>
		{@render children?.()}
	</span>
	{#if endContent}
		{@render endContent()}
	{/if}
	{#if onClose}
		<button
			type="button"
			aria-label="Remove chip"
			disabled={isDisabled}
			onclick={onClose}
			class={cn(slots.closeButton(), 'inline-flex items-center justify-center pr-0.5', classNames?.closeButton)}
		>
			<Icon name="close" class="size-3.5" />
		</button>
	{/if}
</div>
