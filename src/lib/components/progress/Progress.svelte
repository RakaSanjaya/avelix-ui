<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Progress as ProgressPrimitive } from 'bits-ui';
	import {
		progressVariants,
		type ProgressSlots,
		type ProgressVariantProps
	} from './progress.variants.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	let {
		value = 0,
		minValue = 0,
		maxValue = 100,
		label,
		valueLabel,
		showValueLabel = false,
		formatOptions = { style: 'percent' },
		color = 'primary',
		size = 'md',
		radius = 'full',
		isIndeterminate = false,
		isStriped = false,
		isDisabled = false,
		disableAnimation = false,
		class: className = '',
		classNames,
		...restProps
	}: ProgressVariantProps & {
		value?: number;
		minValue?: number;
		maxValue?: number;
		label?: string | Snippet;
		valueLabel?: string | Snippet;
		showValueLabel?: boolean;
		formatOptions?: Intl.NumberFormatOptions;
		class?: string;
		classNames?: SlotsToClasses<ProgressSlots>;
		[key: string]: unknown;
	} = $props();

	const percentage = $derived(
		Math.min(100, Math.max(0, ((value - minValue) / (maxValue - minValue || 1)) * 100))
	);

	const formattedValue = $derived.by(() => {
		if (typeof valueLabel === 'string') return valueLabel;
		const ratio = formatOptions.style === 'percent' ? percentage / 100 : value;
		try {
			return new Intl.NumberFormat(undefined, formatOptions).format(ratio);
		} catch {
			return `${Math.round(percentage)}%`;
		}
	});

	const slots = $derived(
		progressVariants({
			color,
			size,
			radius,
			isIndeterminate,
			isStriped,
			isDisabled,
			disableAnimation
		})
	);
</script>

<ProgressPrimitive.Root
	value={isIndeterminate ? null : value}
	min={minValue}
	max={maxValue}
	class={cn(slots.base(), classNames?.base, className)}
	{...restProps}
>
	{#if label || showValueLabel || valueLabel}
		<div class={cn(slots.labelWrapper(), classNames?.labelWrapper)}>
			{#if label}
				<span class={cn(slots.label(), classNames?.label)}>
					{#if typeof label === 'string'}
						{label}
					{:else}
						{@render label()}
					{/if}
				</span>
			{/if}
			{#if showValueLabel || valueLabel}
				<span class={cn(slots.value(), classNames?.value)}>
					{#if typeof valueLabel === 'function'}
						{@render valueLabel()}
					{:else}
						{formattedValue}
					{/if}
				</span>
			{/if}
		</div>
	{/if}
	<div class={cn(slots.track(), classNames?.track)}>
		<div
			class={cn(slots.indicator(), classNames?.indicator)}
			style={isIndeterminate ? undefined : `transform: translateX(-${100 - percentage}%)`}
		></div>
	</div>
</ProgressPrimitive.Root>
