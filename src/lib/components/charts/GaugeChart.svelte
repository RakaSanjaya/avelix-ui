<script lang="ts">
	import { cn } from '../../utils/cn.js';
	import type { ChartColor } from './chart.types.js';
	import {
		arcPath,
		chartColor,
		clamp,
		formatCompact,
		polarPoint,
		popupPosition,
		type PopupPosition
	} from './chart.utils.js';
	import ChartTooltip from './ChartTooltip.svelte';

	let {
		value = 0,
		minValue = 0,
		maxValue = 100,
		target,
		label,
		valueLabel,
		color = 'primary',
		size = 200,
		strokeWidth = 14,
		valueFormatter = formatCompact,
		ariaLabel,
		class: className = ''
	}: {
		value?: number;
		minValue?: number;
		maxValue?: number;
		target?: number;
		label?: string;
		valueLabel?: string;
		color?: ChartColor;
		size?: number;
		strokeWidth?: number;
		valueFormatter?: (value: number) => string;
		ariaLabel?: string;
		class?: string;
	} = $props();

	const startAngle = 135;
	const endAngle = 405;
	const sweep = endAngle - startAngle;
	const center = 100;
	const radius = 78;
	const percentage = $derived(
		clamp(((value - minValue) / (maxValue - minValue || 1)) * 100, 0, 100)
	);
	const displayValue = $derived(valueLabel ?? valueFormatter(value));
	const gaugePath = $derived(arcPath(center, center, radius, startAngle, endAngle));
	const targetAngle = $derived(
		target === undefined
			? undefined
			: startAngle + clamp(((target - minValue) / (maxValue - minValue || 1)) * 100, 0, 100) / 100 * sweep
	);
	const targetInner = $derived(
		targetAngle === undefined
			? undefined
			: polarPoint(center, center, radius - strokeWidth / 2 - 5, targetAngle)
	);
	const targetOuter = $derived(
		targetAngle === undefined
			? undefined
			: polarPoint(center, center, radius + strokeWidth / 2 + 5, targetAngle)
	);

	let rootEl: HTMLDivElement | undefined = $state();
	let hovered = $state(false);
	let popup = $state<PopupPosition>({ left: '50%', top: '50%' });

	function handleHover(event: PointerEvent) {
		hovered = true;
		popup = popupPosition(event, rootEl);
	}

	const hoveredItems = $derived.by(() => {
		const items = [{ label: 'Current', value: displayValue, color }];
		if (target !== undefined) {
			items.push({ label: 'Target', value: valueFormatter(target), color });
		}
		items.push({ label: 'Progress', value: `${percentage.toFixed(1)}%`, color });
		if (target !== undefined) {
			items.push({
				label: 'Remaining',
				value: valueFormatter(Math.max(0, target - value)),
				color
			});
		}
		return items;
	});
</script>

<div
	bind:this={rootEl}
	role="presentation"
	class={cn('relative flex w-full flex-col items-center', className)}
	onpointerenter={handleHover}
	onpointermove={handleHover}
	onpointerleave={() => (hovered = false)}
>
	<div
		class="relative"
		style:width={`${size}px`}
		style:height={`${size * 0.78}px`}
		role="progressbar"
		aria-valuenow={value}
		aria-valuemin={minValue}
		aria-valuemax={maxValue}
		aria-label={ariaLabel ?? label ?? 'Gauge'}
	>
		<svg viewBox="0 0 200 156" class="h-full w-full overflow-visible">
			<path
				d={gaugePath}
				fill="none"
				stroke="var(--avelix-default-200)"
				stroke-width={strokeWidth}
				stroke-linecap="round"
			/>
			<path
				d={gaugePath}
				fill="none"
				stroke={chartColor(color)}
				stroke-width={strokeWidth}
				stroke-linecap="round"
				stroke-dasharray={`${(percentage / 100) * 2 * Math.PI * radius * (sweep / 360)} 1000`}
			/>
			{#if targetInner && targetOuter}
				<line
					x1={targetInner.x}
					y1={targetInner.y}
					x2={targetOuter.x}
					y2={targetOuter.y}
					stroke="var(--avelix-foreground)"
					stroke-width="2"
					stroke-linecap="round"
				/>
			{/if}
		</svg>
		<div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-6 text-center">
			<span class="text-3xl font-bold tabular-nums text-foreground">{displayValue}</span>
			{#if label}
				<span class="max-w-[150px] truncate text-tiny text-default-400">{label}</span>
			{/if}
		</div>
	</div>
	<div class="mt-1 flex w-full max-w-[240px] justify-between px-2 text-[10px] tabular-nums text-default-400">
		<span>{valueFormatter(minValue)}</span>
		{#if target !== undefined}
			<span>Target {valueFormatter(target)}</span>
		{/if}
		<span>{valueFormatter(maxValue)}</span>
	</div>

	<ChartTooltip
		open={hovered}
		left={popup.left}
		top={popup.top}
		title={label ?? 'Gauge'}
		items={hoveredItems}
	/>
</div>
