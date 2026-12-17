<script lang="ts">
	import { cn } from '../../utils/cn.js';
	import type { ChartColor, ScatterPoint } from './chart.types.js';
	import { chartColor, clamp, formatCompact, niceTicks, seriesColor } from './chart.utils.js';
	import { chartAxisClass, chartGridClass } from './chart.variants.js';
	import ChartTooltip from './ChartTooltip.svelte';

	let {
		points = [],
		height = 240,
		showGrid = true,
		xLabel,
		yLabel,
		valueFormatter = formatCompact,
		ariaLabel = 'Scatter chart',
		class: className = ''
	}: {
		points?: ScatterPoint[];
		height?: number;
		showGrid?: boolean;
		xLabel?: string;
		yLabel?: string;
		valueFormatter?: (value: number) => string;
		ariaLabel?: string;
		class?: string;
	} = $props();

	const xScale = $derived(
		niceTicks(Math.min(...points.map((point) => point.x)), Math.max(...points.map((point) => point.x)), 4)
	);
	const yScale = $derived(
		niceTicks(Math.min(...points.map((point) => point.y)), Math.max(...points.map((point) => point.y)), 4)
	);

	const knownPoints = $derived(
		points.map((point, index) => ({
			...point,
			color: point.color ?? seriesColor({ name: point.label ?? `Point ${index + 1}`, data: [] }, index)
		}))
	);

	let hovered = $state<(ScatterPoint & { color: ChartColor }) | null>(null);

	function leftFor(value: number): number {
		return clamp(((value - xScale.min) / (xScale.max - xScale.min || 1)) * 100, 0, 100);
	}

	function topFor(value: number): number {
		return clamp((1 - (value - yScale.min) / (yScale.max - yScale.min || 1)) * 100, 0, 100);
	}
</script>

<div class={cn('w-full', className)}>
	<div class="grid grid-cols-[2.25rem_1fr] grid-rows-[1fr_auto] gap-x-2" style:height={`${height}px`}>
		<div class="row-start-1 col-start-1 flex flex-col justify-between py-0.5 text-end">
			{#each [...yScale.ticks].reverse() as tick}
				<span class={chartAxisClass}>{valueFormatter(tick)}</span>
			{/each}
		</div>

		<div class="relative row-start-1 col-start-2 min-w-0" role="group" aria-label={ariaLabel}>
			<svg
				viewBox="0 0 600 200"
				preserveAspectRatio="none"
				class="absolute inset-0 h-full w-full"
				aria-hidden="true"
			>
				{#if showGrid}
					{#each yScale.ticks as tick}
						{@const y = 6 + (1 - (tick - yScale.min) / (yScale.max - yScale.min || 1)) * 188}
						<line x1="0" x2="600" y1={y} y2={y} class={chartGridClass} stroke-width="1" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />
					{/each}
					{#each xScale.ticks as tick}
						{@const x = ((tick - xScale.min) / (xScale.max - xScale.min || 1)) * 600}
						<line y1="0" y2="200" x1={x} x2={x} class={chartGridClass} stroke-width="1" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />
					{/each}
				{/if}
			</svg>

			{#each knownPoints as point, index}
				<button
					type="button"
					class="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-content1 shadow-xs outline-none transition-all duration-150 hover:scale-125 hover:ring-4 hover:ring-primary/20 focus-visible:scale-125 focus-visible:ring-2 focus-visible:ring-primary/40"
					style:left={`${leftFor(point.x)}%`}
					style:top={`${topFor(point.y)}%`}
					style:width={`${point.size ?? 8}px`}
					style:height={`${point.size ?? 8}px`}
					style:background={chartColor(point.color)}
					style:opacity={hovered && hovered !== point ? 0.45 : 1}
					aria-label={`${point.label ?? `Point ${index + 1}`}: ${valueFormatter(point.x)}, ${valueFormatter(point.y)}`}
					onpointerenter={() => (hovered = point)}
					onpointerleave={() => (hovered = null)}
					onfocus={() => (hovered = point)}
					onblur={() => (hovered = null)}
				></button>
			{/each}

			{#if hovered}
				<ChartTooltip
					open
					left={`${clamp(leftFor(hovered.x), 10, 90)}%`}
					top="60px"
					title={hovered.label ?? 'Data point'}
					items={[
						{ label: xLabel ?? 'X', value: valueFormatter(hovered.x), color: hovered.color },
						{ label: yLabel ?? 'Y', value: valueFormatter(hovered.y), color: hovered.color }
					]}
				/>
			{/if}
		</div>

		<div class="col-start-2 row-start-2 mt-2 flex justify-between gap-2">
			{#each xScale.ticks as tick}
				<span class={chartAxisClass}>{valueFormatter(tick)}</span>
			{/each}
		</div>
	</div>
	{#if xLabel || yLabel}
		<div class="mt-1 flex justify-between text-[10px] text-default-400">
			<span>{yLabel ?? ''}</span>
			<span>{xLabel ?? ''}</span>
		</div>
	{/if}
</div>
