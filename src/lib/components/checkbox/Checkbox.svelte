<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Checkbox as CheckboxPrimitive } from 'bits-ui';
	import {
		checkboxVariants,
		type CheckboxSlots,
		type CheckboxVariantProps
	} from './checkbox.variants.js';
	import { getCheckboxGroupContext } from './checkbox-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	const uid = $props.id();

	let {
		isSelected = $bindable(false),
		isIndeterminate = $bindable(false),
		value,
		name,
		color,
		size,
		radius,
		lineThrough,
		isDisabled = false,
		isReadOnly = false,
		isRequired = false,
		isInvalid,
		icon,
		onValueChange,
		class: className = '',
		classNames,
		children: labelChildren,
		...restProps
	}: CheckboxVariantProps & {
		isSelected?: boolean;
		isIndeterminate?: boolean;
		value?: string;
		name?: string;
		isDisabled?: boolean;
		isReadOnly?: boolean;
		isRequired?: boolean;
		icon?: Snippet<[{ isSelected: boolean; isIndeterminate: boolean }]>;
		onValueChange?: (checked: boolean) => void;
		class?: string;
		classNames?: SlotsToClasses<CheckboxSlots>;
		children?: Snippet;
		[key: string]: unknown;
	} = $props();

	const group = getCheckboxGroupContext();

	const effColor = $derived(color ?? group?.color ?? 'primary');
	const effSize = $derived(size ?? group?.size ?? 'md');
	const effRadius = $derived(radius ?? group?.radius);
	const effDisabled = $derived(isDisabled || (group?.isDisabled ?? false));
	const effInvalid = $derived(isInvalid ?? group?.isInvalid ?? false);
	const effLineThrough = $derived(lineThrough ?? group?.lineThrough ?? false);

	const slots = $derived(
		checkboxVariants({
			color: effColor,
			size: effSize,
			radius: effRadius,
			lineThrough: effLineThrough,
			isInvalid: effInvalid
		})
	);
</script>

<CheckboxPrimitive.Root
	id={uid}
	bind:checked={isSelected}
	bind:indeterminate={isIndeterminate}
	{value}
	{name}
	disabled={effDisabled}
	readonly={isReadOnly}
	required={isRequired}
	onCheckedChange={(v) => onValueChange?.(v)}
	data-selected={isSelected ? 'true' : undefined}
	data-indeterminate={isIndeterminate ? 'true' : undefined}
	data-disabled={effDisabled ? 'true' : undefined}
	class={cn(slots.base(), classNames?.base, className)}
	{...restProps}
>
	{#snippet children({ checked, indeterminate })}
		<span
			aria-hidden="true"
			data-selected={checked ? 'true' : undefined}
			class={cn(slots.wrapper(), classNames?.wrapper)}
		>
			{#if icon}
				<span class={cn(slots.icon(), classNames?.icon)}>
					{@render icon({ isSelected: checked, isIndeterminate: indeterminate })}
				</span>
			{:else if indeterminate}
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" class={cn(slots.icon(), classNames?.icon)}>
					<line x1="5" x2="19" y1="12" y2="12" />
				</svg>
			{:else}
				<svg viewBox="0 0 17 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class={cn(slots.icon(), classNames?.icon)}>
					<polyline
						points="1 9 7 14 15 4"
						stroke-dasharray="22"
						stroke-dashoffset={checked ? '0' : '22'}
						class="transition-[stroke-dashoffset] duration-250 ease-linear delay-100"
					/>
				</svg>
			{/if}
		</span>
		{#if labelChildren}
			<span class={cn(slots.label(), classNames?.label)}>
				{@render labelChildren()}
			</span>
		{/if}
	{/snippet}
</CheckboxPrimitive.Root>
