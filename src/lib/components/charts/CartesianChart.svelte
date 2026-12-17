<script lang="ts">
	import { cn } from '../../utils/cn.js';
	import type { ChartColor, ChartSeries } from './chart.types.js';
	import {
		areaPath,
		chartColor,
		clamp,
		formatCompact,
		linePath,
		niceTicks,
		seriesColor,
		type ChartPoint
	} from './chart.utils.js';
	import { chartAxisClass, chartGridClass } from './chart.variants.js';
	import ChartLegend from './ChartLegend.svelte';
	import ChartTooltip from './ChartTooltip.svelte';

	let {
		series = [],
		categories = [],
		height = 240,
		area = false,
		smooth = true,
		showGrid = true,
		showLegend = true,
		showTooltip = true,
		valueFormatter = formatCompact,
		color,
		ariaLabel = 'Chart',
		class: className = ''
	}: {
		series?: ChartSeries[];
		categories?: string[];
		height?: number;
		area?: boolean;
		smooth?: boolean;
		showGrid?: boolean;
		showLegend?: boolean;
		showTooltip?: boolean;
		valueFormatter?: (value: number) => string;
		color?: ChartColor;
		ariaLabel?: string;
		class?: string;
	} = $props();

	const uid = $props.id();
	const viewWidth = 600;
	const viewHeight = 200;
	const plotHeight = $derived(Math.max(100, height - 38));
	const pointCount = $derived(Math.max(categories.length, ...series.map((s) => s.data.length), 0));
	const hasData = $derived(pointCount > 1 && series.some((s) => s.data.length > 0));

	const scale = $derived.by(() => {
		const values = series.flatMap((s) => s.data);
		if (!values.length) return niceTicks(0, 1, 4);
		return niceTicks(Math.min(...values), Math.max(...values), 4);
	});

	const knownSeries = $derived(
		series.map((item, index) => ({
			...item,
			color: item.color ?? (series.length === 1 ? (color ?? seriesColor(item, index)) : seriesColor(item, index)),
			points: item.data.map<ChartPoint>((value, pointIndex) => ({
				x: pointCount > 1 ? (pointIndex / (pointCount - 1)) * viewWidth : 0,
				y:
					6 +
					(1 - (value - scale.min) / (scale.max - scale.min || 1)) *
						(viewHeight - 12)
			}))
		}))
	);

	const xLabels = $derived(
		categories.length
			? categories
			: Array.from({ length: pointCount }, (_, index) => String(index + 1))
	);

	const legendItems = $derived(
		knownSeries.map((item) => ({ label: item.name, color: item.color }))
	);

	let hoverIndex = $state<number | null>(null);

	function handlePointerMove(event: PointerEvent) {
		if (!showTooltip || !hasData) return;
		const target = event.currentTarget as HTMLElement;
		const rect = target.getBoundingClientRect();
		const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1);
		hoverIndex = Math.round(ratio * (pointCount - 1));
	}

	function handlePointerLeave() {
		hoverIndex = null;
	}

	const hoveredIndex = $derived(
		hoverIndex === null ? null : clamp(hoverIndex, 0, Math.max(0, pointCount - 1))
	);
	const hoveredLabel = $derived(
		hoveredIndex === null ? '' : (xLabels[hoveredIndex] ?? `Point ${hoveredIndex + 1}`)
	);
	const hoveredItems = $derived(
		knownSeries.map((item) => ({
			label: item.name,
			value: valueFormatter(item.data[hoveredIndex ?? 0] ?? 0),
			color: item.color
		}))
	);
	const pointLeft = $derived(
		hoveredIndex === null
			? '50%'
			: `${(hoveredIndex / Math.max(1, pointCount - 1)) * 100}%`
	);
	const hoveredLeft = $derived(
		hoveredIndex === null
			? '50%'
			: `${clamp((hoveredIndex / Math.max(1, pointCount - 1)) * 100, 10, 90)}%`
	);
	const hoveredTop = $derived.by(() => {
		if (hoveredIndex === null) return '64px';
		const topPoint = Math.min(
			...knownSeries
				.map((item) => item.points[hoveredIndex]?.y)
				.filter((value): value is number => typeof value === 'number')
		);
		const ratio = Number.isFinite(topPoint) ? topPoint / viewHeight : 0.5;
		return `${clamp(ratio * plotHeight, 64, plotHeight - 8)}px`;
	});
</script>

<div class={cn('w-full', className)}>
	{#if showLegend && legendItems.length > 0}
		<ChartLegend items={legendItems} class="mb-3" />
	{/if}

	{#if !hasData}
		<div
			class="flex items-center justify-center rounded-medium border border-dashed border-divider/70 bg-content2/40 text-tiny text-default-400"
			style:height={`${height}px`}
		>
			No chart data
		</div>
	{:else}
		<div
			class="grid grid-cols-[2.25rem_1fr] grid-rows-[1fr_auto] gap-x-2"
			style:height={`${height}px`}
			role="img"
			aria-label={ariaLabel}
		>
			<div class="row-start-1 col-start-1 flex flex-col justify-between py-0.5 text-end">
				{#each [...scale.ticks].reverse() as tick}
					<span class={chartAxisClass}>{valueFormatter(tick)}</span>
				{/each}
			</div>

			<div class="relative row-start-1 col-start-2 min-w-0">
				<svg
					viewBox={`0 0 ${viewWidth} ${viewHeight}`}
					preserveAspectRatio="none"
					class="absolute inset-0 h-full w-full overflow-visible"
					aria-hidden="true"
				>
					{#if area}
						<defs>
							{#each knownSeries as item, seriesIndex}
								<linearGradient id={`${uid}-area-${seriesIndex}`} x1="0" y1="0" x2="0" y2="1">
									<stop offset="0%" stop-color={chartColor(item.color)} stop-opacity="0.28" />
									<stop offset="85%" stop-color={chartColor(item.color)} stop-opacity="0.04" />
									<stop offset="100%" stop-color={chartColor(item.color)} stop-opacity="0" />
								</linearGradient>
							{/each}
						</defs>
					{/if}

					{#if showGrid}
						{#each scale.ticks as tick}
							{@const y = 6 + (1 - (tick - scale.min) / (scale.max - scale.min || 1)) * (viewHeight - 12)}
							<line
								x1="0"
								x2={viewWidth}
								y1={y}
								y2={y}
								class={chartGridClass}
								stroke-width="1"
								stroke-dasharray="3 3"
								vector-effect="non-scaling-stroke"
							/>
						{/each}
					{/if}

					{#each knownSeries as item, seriesIndex}
						{#if area}
							<path
								d={areaPath(item.points, viewHeight, smooth)}
								fill={`url(#${uid}-area-${seriesIndex})`}
								stroke="none"
							/>
						{/if}
						<path
							d={linePath(item.points, smooth)}
							fill="none"
							stroke={chartColor(item.color)}
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							vector-effect="non-scaling-stroke"
						/>
					{/each}
				</svg>

				<div
					class="absolute inset-0 cursor-crosshair"
					role="presentation"
					onpointermove={handlePointerMove}
					onpointerleave={handlePointerLeave}
				></div>

				{#if hoveredIndex !== null}
					<div
						class="pointer-events-none absolute inset-y-0 z-10 w-px border-s border-dashed border-default-400/70"
						style:left={pointLeft}
						aria-hidden="true"
					></div>
					{#each knownSeries as item}
						{@const point = item.points[hoveredIndex]}
						{#if point}
							<span
								class="pointer-events-none absolute z-10 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-content1 shadow-xs ring-4 ring-content1/70 transition-all duration-100"
								style:left={pointLeft}
								style:top={`${(point.y / viewHeight) * 100}%`}
								style:background={chartColor(item.color)}
								aria-hidden="true"
							></span>
						{/if}
					{/each}
					<ChartTooltip
						open
						left={hoveredLeft}
						top={hoveredTop}
						title={hoveredLabel}
						items={hoveredItems}
					/>
				{/if}
			</div>

			<div class="col-start-2 row-start-2 mt-2 flex justify-between gap-1 overflow-hidden">
				{#each xLabels as label, index}
					<span
						class={cn(
							chartAxisClass,
							'min-w-0 truncate text-center',
							hoveredIndex !== null && hoveredIndex === index && 'font-medium text-foreground'
						)}>{label}</span
					>
				{/each}
			</div>
		</div>
	{/if}
</div>
