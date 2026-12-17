<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Slider as SliderPrimitive } from 'bits-ui';
	import { sliderVariants, type SliderSlots, type SliderVariantProps } from './slider.variants.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	export interface SliderMark {
		value: number;
		label: string;
	}

	let {
		value = $bindable<number | number[]>(0),
		minValue = 0,
		maxValue = 100,
		step = 1,
		label,
		showValue = true,
		showSteps = false,
		showTooltip = false,
		marks,
		formatOptions,
		color = 'primary',
		size = 'md',
		orientation = 'horizontal',
		isDisabled = false,
		startContent,
		endContent,
		onChange,
		class: className = '',
		classNames
	}: SliderVariantProps & {
		value?: number | number[];
		minValue?: number;
		maxValue?: number;
		step?: number;
		label?: string | Snippet;
		showValue?: boolean;
		showSteps?: boolean;
		showTooltip?: boolean;
		marks?: SliderMark[];
		formatOptions?: Intl.NumberFormatOptions;
		startContent?: Snippet;
		endContent?: Snippet;
		onChange?: (val: number | number[]) => void;
		class?: string;
		classNames?: SlotsToClasses<SliderSlots>;
	} = $props();

	const isMultiple = $derived(Array.isArray(value));

	function formatVal(v: number | number[]): string {
		const fmt = (n: number) => {
			if (!formatOptions) return String(n);
			try {
				return new Intl.NumberFormat(undefined, formatOptions).format(n);
			} catch {
				return String(n);
			}
		};
		return Array.isArray(v) ? `${fmt(v[0] ?? 0)} – ${fmt(v[1] ?? 0)}` : fmt(v);
	}

	const slots = $derived(sliderVariants({ color, size, orientation, isDisabled }));
</script>

<div class={cn(slots.base(), classNames?.base, className)}>
	{#if label || showValue}
		<div class={cn(slots.labelWrapper(), classNames?.labelWrapper)}>
			{#if label}
				<span class={cn(slots.label(), classNames?.label)}>
					{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
				</span>
			{/if}
			{#if showValue}
				<span class={cn(slots.value(), classNames?.value)}>
					{formatVal(value)}
				</span>
			{/if}
		</div>
	{/if}

	<div class={cn(slots.trackWrapper(), classNames?.trackWrapper)}>
		{#if startContent}
			<div class="shrink-0">{@render startContent()}</div>
		{/if}

		{#if isMultiple}
			<SliderPrimitive.Root
				type="multiple"
				bind:value={value as number[]}
				min={minValue}
				max={maxValue}
				{step}
				{orientation}
				disabled={isDisabled}
				onValueChange={(v) => onChange?.(v)}
				class={cn(slots.track(), classNames?.track)}
			>
				{#snippet children({ thumbItems, tickItems })}
					<SliderPrimitive.Range class={cn(slots.filler(), classNames?.filler)} />
					{#if showSteps}
						{#each tickItems as tick (tick.index)}
							<SliderPrimitive.Tick index={tick.index} class={cn(slots.step(), classNames?.step)} />
						{/each}
					{/if}
					{#each thumbItems as thumb (thumb.index)}
						<SliderPrimitive.Thumb index={thumb.index} class={cn(slots.thumb(), classNames?.thumb)}>
							{#snippet child({ props, active })}
								<span {...props} class={cn(slots.thumb(), classNames?.thumb)}>
									{#if showTooltip && active}
										<span class="absolute -top-8 px-2 py-0.5 rounded-small bg-content1 text-foreground text-tiny shadow-small whitespace-nowrap">
											{formatVal(thumb.value)}
										</span>
									{/if}
								</span>
							{/snippet}
						</SliderPrimitive.Thumb>
					{/each}
				{/snippet}
			</SliderPrimitive.Root>
		{:else}
			<SliderPrimitive.Root
				type="single"
				bind:value={value as number}
				min={minValue}
				max={maxValue}
				{step}
				{orientation}
				disabled={isDisabled}
				onValueChange={(v) => onChange?.(v)}
				class={cn(slots.track(), classNames?.track)}
			>
				{#snippet children({ thumbItems, tickItems })}
					<SliderPrimitive.Range class={cn(slots.filler(), classNames?.filler)} />
					{#if showSteps}
						{#each tickItems as tick (tick.index)}
							<SliderPrimitive.Tick index={tick.index} class={cn(slots.step(), classNames?.step)} />
						{/each}
					{/if}
					{#each thumbItems as thumb (thumb.index)}
						<SliderPrimitive.Thumb index={thumb.index} class={cn(slots.thumb(), classNames?.thumb)}>
							{#snippet child({ props, active })}
								<span {...props} class={cn(slots.thumb(), classNames?.thumb)}>
									{#if showTooltip && active}
										<span class="absolute -top-8 px-2 py-0.5 rounded-small bg-content1 text-foreground text-tiny shadow-small whitespace-nowrap">
											{formatVal(thumb.value)}
										</span>
									{/if}
								</span>
							{/snippet}
						</SliderPrimitive.Thumb>
					{/each}
				{/snippet}
			</SliderPrimitive.Root>
		{/if}

		{#if endContent}
			<div class="shrink-0">{@render endContent()}</div>
		{/if}
	</div>

	{#if marks && marks.length > 0}
		<div class="relative w-full flex justify-between mt-1">
			{#each marks as m (m.value)}
				<button
					type="button"
					onclick={() => {
						if (!isDisabled && !isMultiple) {
							value = m.value;
							onChange?.(m.value);
						}
					}}
					class={cn(slots.mark(), classNames?.mark)}
				>
					{m.label}
				</button>
			{/each}
		</div>
	{/if}
</div>
