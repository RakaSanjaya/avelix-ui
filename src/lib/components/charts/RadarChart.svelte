<script lang="ts">
	import { cn } from '../../utils/cn.js';
	import type { ChartColor, ChartSeries } from './chart.types.js';
	import {
		chartColor,
		chartColorSoft,
		clamp,
		formatCompact,
		polarPoint,
		popupPosition,
		seriesColor,
		type PopupPosition
	} from './chart.utils.js';
	import ChartLegend from './ChartLegend.svelte';
	import ChartTooltip from './ChartTooltip.svelte';

	let {
		axes = [],
		series = [],
		height = 260,
		showLegend = true,
		valueFormatter = formatCompact,
		ariaLabel = 'Radar chart',
		class: className = ''
	}: {
		axes?: string[];
		series?: ChartSeries[];
		height?: number;
		showLegend?: boolean;
		valueFormatter?: (value: number) => string;
		ariaLabel?: string;
		class?: string;
	} = $props();

	const center = 120;
	const radius = 82;
	const levels = 4;

	const knownSeries = $derived(
		series.map((item, index) => ({
			...item,
			color: seriesColor(item, index)
		}))
	);

	const maxValue = $derived(
		Math.max(1, ...knownSeries.flatMap((item) => item.data.slice(0, axes.length)))
	);

	const axesPoints = $derived(
		axes.map((label, index) => {
			const angle = -90 + (index / Math.max(1, axes.length)) * 360;
			return { label, angle, point: polarPoint(center, center, radius, angle) };
		})
	);

	const rings = $derived(
		Array.from({ length: levels }, (_, levelIndex) => {
			const ringRadius = (radius * (levelIndex + 1)) / levels;
			return axes
				.map((_, axisIndex) => {
					const angle = -90 + (axisIndex / Math.max(1, axes.length)) * 360;
					const point = polarPoint(center, center, ringRadius, angle);
					return `${point.x},${point.y}`;
				})
				.join(' ');
		})
	);

	const seriesPolygons = $derived(
		knownSeries.map((item) => ({
			...item,
			points: axes
				.map((_, axisIndex) => {
					const value = clamp((item.data[axisIndex] ?? 0) / maxValue, 0, 1);
					const angle = -90 + (axisIndex / Math.max(1, axes.length)) * 360;
					return polarPoint(center, center, radius * value, angle);
				})
				.map((point) => `${point.x},${point.y}`)
				.join(' ')
		}))
	);

	const legendItems = $derived(
		knownSeries.map((item) => ({ label: item.name, color: item.color }))
	);

	let rootEl: HTMLDivElement | undefined = $state();
	let hovered = $state<null | {
		series: string;
		axis: string;
		value: number;
		color: ChartColor;
	}>(null);
	let popup = $state<PopupPosition>({ left: '50%', top: '50%' });

	function handleHover(
		event: PointerEvent,
		seriesName: string,
		axis: string,
		value: number,
		color: ChartColor
	) {
		hovered = { series: seriesName, axis, value, color };
		popup = popupPosition(event, rootEl);
	}
</script>

<div class={cn('w-full', className)}>
	{#if showLegend && legendItems.length > 0}
		<ChartLegend items={legendItems} class="mb-2" />
	{/if}

	<div
		bind:this={rootEl}
		class="relative mx-auto w-full max-w-[320px]"
		style:height={`${height}px`}
		role="img"
		aria-label={ariaLabel}
		onpointerleave={() => (hovered = null)}
	>
		<svg viewBox="0 0 240 240" class="h-full w-full overflow-visible">
			{#each rings as ring}
				<polygon
					points={ring}
					fill="none"
					stroke="var(--avelix-divider)"
					stroke-width="1"
					stroke-opacity="0.65"
				/>
			{/each}

			{#each axesPoints as axis}
				<line
					x1={center}
					y1={center}
					x2={axis.point.x}
					y2={axis.point.y}
					stroke="var(--avelix-divider)"
					stroke-width="1"
					stroke-opacity="0.65"
				/>
			{/each}

			{#each seriesPolygons as item}
				<polygon
					points={item.points}
					fill={chartColorSoft(item.color, 0.16)}
					stroke={chartColor(item.color)}
					stroke-width="2"
					stroke-linejoin="round"
				/>
				{#each item.data as value, index}
					{@const point = polarPoint(
						center,
						center,
						radius * clamp(value / maxValue, 0, 1),
						-90 + (index / Math.max(1, axes.length)) * 360
					)}
					<circle
						cx={point.x}
						cy={point.y}
						r={hovered?.series === item.name && hovered?.axis === axes[index] ? 4 : 2.5}
						fill={chartColor(item.color)}
						role="presentation"
						class="cursor-pointer transition-all"
						onpointerenter={(event) =>
							handleHover(event, item.name, axes[index], value, item.color)}
						onpointermove={(event) =>
							handleHover(event, item.name, axes[index], value, item.color)}
					/>
				{/each}
			{/each}

			{#each axesPoints as axis}
				{@const labelPoint = polarPoint(center, center, radius + 18, axis.angle)}
				<text
					x={labelPoint.x}
					y={labelPoint.y}
					text-anchor={labelPoint.x < center - 8 ? 'end' : labelPoint.x > center + 8 ? 'start' : 'middle'}
					dominant-baseline="middle"
					class="fill-default-500 text-[10px] font-medium"
				>
					{axis.label.length > 14 ? `${axis.label.slice(0, 13)}…` : axis.label}
				</text>
			{/each}
		</svg>
		<ChartTooltip
			open={Boolean(hovered)}
			left={popup.left}
			top={popup.top}
			title={hovered?.axis}
			items={hovered
				? [{ label: hovered.series, value: valueFormatter(hovered.value), color: hovered.color }]
				: []}
		/>
	</div>
</div>
