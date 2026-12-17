<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { spinnerVariants, type SpinnerSlots, type SpinnerVariantProps } from './spinner.variants.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	let {
		size = 'md',
		color = 'primary',
		labelColor = 'foreground',
		variant = 'default',
		label,
		class: className = '',
		classNames,
		...restProps
	}: HTMLAttributes<HTMLDivElement> &
		SpinnerVariantProps & {
			label?: string;
			classNames?: SlotsToClasses<SpinnerSlots>;
		} = $props();

	const slots = $derived(spinnerVariants({ size, color, labelColor, variant }));
</script>

<div
	role="status"
	aria-label={label ?? 'Loading'}
	class={cn(slots.base(), classNames?.base, className)}
	{...restProps}
>
	<div class={cn(slots.wrapper(), classNames?.wrapper)}>
		{#if variant === 'default'}
			<i class={cn(slots.circle1(), '[animation-duration:0.8s]', classNames?.circle1)}></i>
			<i class={cn(slots.circle2(), '[animation-duration:0.8s] opacity-50', classNames?.circle2)}></i>
		{:else if variant === 'simple'}
			<svg class="w-full h-full animate-spin" viewBox="0 0 24 24" fill="none">
				<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" />
				<path
					class="opacity-90"
					fill="currentColor"
					d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
				/>
			</svg>
		{:else if variant === 'gradient'}
			<div
				class="w-full h-full rounded-full animate-spin [background:conic-gradient(from_0deg,transparent_0deg_90deg,currentColor_360deg)] [mask:radial-gradient(farthest-side,transparent_calc(100%-3px),#000_calc(100%-2px))]"
			></div>
		{:else if variant === 'dots'}
			{#each [0, 1, 2] as idx}
				<i
					class={cn(slots.dots(), classNames?.dots)}
					style="animation: avelix-dots-blink 1.2s ease-in-out {idx * 0.16}s infinite;"
				></i>
			{/each}
		{:else if variant === 'wave'}
			{#each [0, 1, 2, 3] as idx}
				<i
					class={cn(
						'w-1 h-4/5 rounded-full bg-current',
						size === 'sm' && 'w-0.5',
						size === 'lg' && 'w-1.5',
						classNames?.dots
					)}
					style="animation: avelix-wave-bar 1s ease-in-out {idx * 0.12}s infinite;"
				></i>
			{/each}
		{:else if variant === 'spinner'}
			{#each Array.from({ length: 12 }, (_, idx) => idx) as idx}
				<span
					class="absolute left-[46%] top-[6%] w-[8%] h-[24%] rounded-full bg-current origin-[50%_180%]"
					style="transform: rotate({idx * 30}deg); animation: avelix-spinner-fade 1s linear {(idx - 12) * 0.083}s infinite;"
				></span>
			{/each}
		{/if}
	</div>
	{#if label}
		<span class={cn(slots.label(), classNames?.label)}>{label}</span>
	{/if}
</div>
