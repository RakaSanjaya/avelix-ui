<script module lang="ts">
	import { tv, type VariantProps } from '../../utils/tv.js';

	export const circularProgressVariants = tv({
		slots: {
			base: 'flex flex-col justify-center gap-1 max-w-fit items-center',
			svgWrapper: 'relative block',
			svg: 'z-0 relative overflow-hidden',
			track: 'h-full stroke-default-300/50',
			indicator: 'h-full stroke-current transition-all duration-500 ease-avelix',
			value: 'absolute font-normal inset-0 flex items-center justify-center',
			label: 'text-foreground'
		},
		variants: {
			color: {
				default: { svg: 'text-default-400' },
				primary: { svg: 'text-primary' },
				secondary: { svg: 'text-secondary' },
				success: { svg: 'text-success' },
				warning: { svg: 'text-warning' },
				danger: { svg: 'text-danger' }
			},
			size: {
				sm: { svg: 'w-8 h-8', label: 'text-small', value: 'text-[0.55rem]' },
				md: { svg: 'w-10 h-10', label: 'text-small', value: 'text-[0.65rem]' },
				lg: { svg: 'w-12 h-12', label: 'text-medium', value: 'text-tiny' }
			},
			isIndeterminate: {
				true: { svg: 'animate-spin' },
				false: {}
			},
			isDisabled: {
				true: { base: 'opacity-disabled cursor-not-allowed' },
				false: {}
			}
		},
		defaultVariants: {
			color: 'primary',
			size: 'md',
			isIndeterminate: true,
			isDisabled: false
		}
	});

	export type CircularProgressVariantProps = VariantProps<typeof circularProgressVariants>;
	export type CircularProgressSlots = keyof ReturnType<typeof circularProgressVariants>;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	let {
		value,
		minValue = 0,
		maxValue = 100,
		strokeWidth,
		label,
		valueLabel,
		showValueLabel = false,
		formatOptions = { style: 'percent' },
		color = 'primary',
		size = 'md',
		isIndeterminate,
		isDisabled = false,
		class: className = '',
		classNames,
		...restProps
	}: HTMLAttributes<HTMLDivElement> &
		CircularProgressVariantProps & {
			value?: number;
			minValue?: number;
			maxValue?: number;
			strokeWidth?: number;
			label?: string | Snippet;
			valueLabel?: string | Snippet;
			showValueLabel?: boolean;
			formatOptions?: Intl.NumberFormatOptions;
			classNames?: SlotsToClasses<CircularProgressSlots>;
		} = $props();

	const indeterminate = $derived(isIndeterminate ?? value === undefined);
	const effectiveStroke = $derived(strokeWidth ?? (size === 'sm' ? 2 : 3));
	const center = 16;
	const radius = $derived(center - effectiveStroke);
	const circumference = $derived(2 * Math.PI * radius);

	const percentage = $derived(
		value === undefined
			? 25
			: Math.min(100, Math.max(0, ((value - minValue) / (maxValue - minValue || 1)) * 100))
	);

	const offset = $derived(circumference - (percentage / 100) * circumference);

	const formattedValue = $derived.by(() => {
		if (typeof valueLabel === 'string') return valueLabel;
		const ratio = formatOptions.style === 'percent' ? percentage / 100 : (value ?? 0);
		try {
			return new Intl.NumberFormat(undefined, formatOptions).format(ratio);
		} catch {
			return `${Math.round(percentage)}%`;
		}
	});

	const slots = $derived(
		circularProgressVariants({ color, size, isIndeterminate: indeterminate, isDisabled })
	);
</script>

<div
	role="progressbar"
	aria-valuenow={indeterminate ? undefined : value}
	aria-valuemin={minValue}
	aria-valuemax={maxValue}
	aria-label={typeof label === 'string' ? label : 'Progress'}
	class={cn(slots.base(), classNames?.base, className)}
	{...restProps}
>
	<div class={cn(slots.svgWrapper(), classNames?.svgWrapper)}>
		<svg
			viewBox="0 0 32 32"
			fill="none"
			stroke-width={effectiveStroke}
			class={cn(slots.svg(), classNames?.svg)}
		>
			<circle
				cx={center}
				cy={center}
				r={radius}
				role="presentation"
				stroke-dasharray={circumference}
				stroke-dashoffset={0}
				transform="rotate(-90 16 16)"
				stroke-linecap="round"
				class={cn(slots.track(), classNames?.track)}
			/>
			<circle
				cx={center}
				cy={center}
				r={radius}
				role="presentation"
				stroke-dasharray={circumference}
				stroke-dashoffset={offset}
				transform="rotate(-90 16 16)"
				stroke-linecap="round"
				class={cn(slots.indicator(), classNames?.indicator)}
			/>
		</svg>
		{#if showValueLabel && !indeterminate}
			<span class={cn(slots.value(), classNames?.value)}>
				{#if typeof valueLabel === 'function'}
					{@render valueLabel()}
				{:else}
					{formattedValue}
				{/if}
			</span>
		{/if}
	</div>
	{#if label}
		<span class={cn(slots.label(), classNames?.label)}>
			{#if typeof label === 'string'}
				{label}
			{:else}
				{@render label()}
			{/if}
		</span>
	{/if}
</div>
