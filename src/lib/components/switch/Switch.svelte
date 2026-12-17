<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Switch as SwitchPrimitive } from 'bits-ui';
	import { switchVariants, type SwitchSlots, type SwitchVariantProps } from './switch.variants.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	let {
		isSelected = $bindable(false),
		color = 'primary',
		size = 'md',
		isDisabled = false,
		isRequired = false,
		name,
		value,
		thumbIcon,
		startContent,
		endContent,
		onValueChange,
		class: className = '',
		classNames,
		children: labelChildren
	}: SwitchVariantProps & {
		isSelected?: boolean;
		isDisabled?: boolean;
		isRequired?: boolean;
		name?: string;
		value?: string;
		thumbIcon?: Snippet<[{ isSelected: boolean }]>;
		startContent?: Snippet;
		endContent?: Snippet;
		onValueChange?: (checked: boolean) => void;
		class?: string;
		classNames?: SlotsToClasses<SwitchSlots>;
		children?: Snippet;
	} = $props();

	const slots = $derived(switchVariants({ color, size }));
</script>

<SwitchPrimitive.Root
	bind:checked={isSelected}
	disabled={isDisabled}
	required={isRequired}
	{name}
	{value}
	onCheckedChange={(v) => onValueChange?.(v)}
	class={cn(slots.base(), classNames?.base, className)}
>
	{#snippet children({ checked })}
		<span class={cn(slots.wrapper(), classNames?.wrapper)}>
			{#if startContent}
				<span class={cn(slots.startContent(), classNames?.startContent)}>
					{@render startContent()}
				</span>
			{/if}
			<SwitchPrimitive.Thumb class={cn(slots.thumb(), classNames?.thumb)}>
				{#if thumbIcon}
					<span class={cn(slots.thumbIcon(), classNames?.thumbIcon)}>
						{@render thumbIcon({ isSelected: checked })}
					</span>
				{/if}
			</SwitchPrimitive.Thumb>
			{#if endContent}
				<span class={cn(slots.endContent(), classNames?.endContent)}>
					{@render endContent()}
				</span>
			{/if}
		</span>
		{#if labelChildren}
			<span class={cn(slots.label(), classNames?.label)}>
				{@render labelChildren()}
			</span>
		{/if}
	{/snippet}
</SwitchPrimitive.Root>
