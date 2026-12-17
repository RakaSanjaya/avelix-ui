<script lang="ts">
	import { cn } from '../../utils/cn.js';
	import type { ChartColor, ChartSeries } from './chart.types.js';
	import {
		chartColor,
		clamp,
		formatCompact,
		niceTicks,
		popupPosition,
		seriesColor,
		type PopupPosition
	} from './chart.utils.js';
	import { chartAxisClass, chartGridClass } from './chart.variants.js';
	import ChartLegend from './ChartLegend.svelte';
	import ChartTooltip from './ChartTooltip.svelte';

	let {
		series = [],
		categories = [],
		height = 240,
		orientation = 'vertical',
		stacked = false,
		showGrid = true,
		showLegend = true,
		showTooltip = true,
		valueFormatter = formatCompact,
		color,
		ariaLabel = 'Bar chart',
		class: className = ''
	}: {
		series?: ChartSeries[];
		categories?: string[];
		height?: number;
		orientation?: 'vertical' | 'horizontal';
		stacked?: boolean;
		showGrid?: boolean;
		showLegend?: boolean;
		showTooltip?: boolean;
		valueFormatter?: (value: number) => string;
		color?: ChartColor;
		ariaLabel?: string;
		class?: string;
	} = $props();

	const viewWidth = 600;
	const viewHeight = 200;
	const plotHeight = $derived(Math.max(100, height - 38));
	const hasData = $derived(categories.length > 0 && series.length > 0);

	const knownSeries = $derived(
		series.map((item, index) => ({
			...item,
			color: item.color ?? (series.length === 1 ? (color ?? seriesColor(item, index)) : seriesColor(item, index))
		}))
	);

	const categoryTotals = $derived(
		categories.map((_, categoryIndex) =>
			knownSeries.reduce((total, item) => total + (item.data[categoryIndex] ?? 0), 0)
		)
	);

	const scale = $derived.by(() => {
		const values = stacked
			? categoryTotals
			: knownSeries.flatMap((item) => item.data);
		return niceTicks(0, Math.max(1, ...values), 4);
	});

	const legendItems = $derived(knownSeries.map((item) => ({ label: item.name, color: item.color })));

	let hoverIndex = $state<number | null>(null);

	function handlePointerMove(event: PointerEvent) {
		if (!showTooltip || !hasData || orientation !== 'vertical') return;
		const target = event.currentTarget as HTMLElement;
		const rect = target.getBoundingClientRect();
		const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1);
		hoverIndex = Math.min(categories.length - 1, Math.floor(ratio * categories.length));
	}

	function handlePointerLeave() {
		hoverIndex = null;
	}

	const hoveredItems = $derived(
		knownSeries.map((item) => ({
			label: item.name,
			value: valueFormatter(item.data[hoverIndex ?? 0] ?? 0),
			color: item.color
		}))
	);
	const hoveredLeft = $derived(
		hoverIndex === null
			? '50%'
			: `${clamp(((hoverIndex + 0.5) / Math.max(1, categories.length)) * 100, 7, 93)}%`
	);

	let horizontalRoot: HTMLDivElement | undefined = $state();
	let hoveredBar = $state<null | {
		category: string;
		series: string;
		value: number;
		color: ChartColor;
	}>(null);
	let barPopup = $state<PopupPosition>({ left: '50%', top: '50%' });

	function handleBarHover(
		event: PointerEvent,
		category: string,
		seriesName: string,
		value: number,
		barColor: ChartColor
	) {
		if (!showTooltip) return;
		hoveredBar = { category, series: seriesName, value, color: barColor };
		barPopup = popupPosition(event, horizontalRoot);
	}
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
	{:else if orientation === 'horizontal'}
		<div
			bind:this={horizontalRoot}
			class="relative space-y-3"
			role="img"
			aria-label={ariaLabel}
			onpointerleave={() => (hoveredBar = null)}
		>
			{#each categories as category, categoryIndex}
				<div>
					<div class="mb-1 flex items-center justify-between gap-3 text-tiny">
						<span class="truncate font-medium text-default-600">{category}</span>
						<span class="shrink-0 tabular-nums text-default-400">
							{valueFormatter(categoryTotals[categoryIndex] ?? 0)}
						</span>
					</div>
					{#if stacked}
						<div class="flex h-3 w-full overflow-hidden rounded-full bg-default-100">
							{#each knownSeries as item}
								{@const value = item.data[categoryIndex] ?? 0}
								<div
									role="presentation"
									class="h-full cursor-pointer transition-opacity duration-150"
									style:width={`${clamp((value / Math.max(1, scale.max)) * 100, 0, 100)}%`}
									style:background={chartColor(item.color)}
									style:opacity={hoveredBar && (hoveredBar.category !== category || hoveredBar.series !== item.name) ? 0.45 : 1}
									onpointerenter={(event) =>
										handleBarHover(event, category, item.name, value, item.color)}
									onpointermove={(event) =>
										handleBarHover(event, category, item.name, value, item.color)}
								></div>
							{/each}
						</div>
					{:else}
						<div class="space-y-1">
							{#each knownSeries as item}
								{@const value = item.data[categoryIndex] ?? 0}
								<div class="flex items-center gap-2">
									<span
										class="size-1.5 shrink-0 rounded-full"
										style:background={chartColor(item.color)}
										aria-hidden="true"
									></span>
									<div class="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-default-100">
										<div
											role="presentation"
											class="h-full cursor-pointer rounded-full transition-opacity duration-150"
											style:width={`${clamp((value / Math.max(1, scale.max)) * 100, 0, 100)}%`}
											style:background={chartColor(item.color)}
											style:opacity={hoveredBar && (hoveredBar.category !== category || hoveredBar.series !== item.name) ? 0.45 : 1}
											onpointerenter={(event) =>
												handleBarHover(event, category, item.name, value, item.color)}
											onpointermove={(event) =>
												handleBarHover(event, category, item.name, value, item.color)}
										></div>
									</div>
									<span class="w-12 shrink-0 text-end text-[10px] tabular-nums text-default-400">
										{valueFormatter(value)}
									</span>
								</div>
							{/each}
						</div>
					{/if}
				</div>
			{/each}
			<ChartTooltip
				open={Boolean(hoveredBar)}
				left={barPopup.left}
				top={barPopup.top}
				title={hoveredBar ? `${hoveredBar.category} · ${hoveredBar.series}` : undefined}
				items={hoveredBar
					? [
							{
								label: hoveredBar.series,
								value: valueFormatter(hoveredBar.value),
								color: hoveredBar.color
							}
						]
					: []}
			/>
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
					{#if showGrid}
						{#each scale.ticks as tick}
							{@const y = 6 + (1 - tick / Math.max(1, scale.max)) * (viewHeight - 12)}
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

					{#each categories as category, categoryIndex}
						{@const groupWidth = viewWidth / categories.length}
						{@const innerWidth = groupWidth * 0.64}
						{@const barWidth = stacked ? innerWidth : innerWidth / knownSeries.length}
						{@const isDimmed = hoverIndex !== null && hoverIndex !== categoryIndex}
						{#if hoverIndex === categoryIndex}
							<rect
								x={categoryIndex * groupWidth}
								y="0"
								width={groupWidth}
								height={viewHeight}
								rx="4"
								fill={chartColor('default')}
								fill-opacity="0.08"
							/>
						{/if}
						{#if stacked}
							{#each knownSeries as item, seriesIndex}
								{@const value = item.data[categoryIndex] ?? 0}
								{@const barHeight = (value / Math.max(1, scale.max)) * (viewHeight - 12)}
								{@const previous = knownSeries
									.slice(0, seriesIndex)
									.reduce((totalValue, candidate) => totalValue + (candidate.data[categoryIndex] ?? 0), 0)}
								<rect
									x={categoryIndex * groupWidth + (groupWidth - innerWidth) / 2}
									y={6 + (1 - (previous + value) / Math.max(1, scale.max)) * (viewHeight - 12)}
									width={innerWidth}
									height={Math.max(1, barHeight)}
									rx="2"
									fill={chartColor(item.color)}
									opacity={isDimmed ? 0.42 : 1}
									class="transition-opacity duration-150"
								/>
							{/each}
						{:else}
							{#each knownSeries as item, seriesIndex}
								{@const value = item.data[categoryIndex] ?? 0}
								{@const barHeight = (value / Math.max(1, scale.max)) * (viewHeight - 12)}
								<rect
									x={
										categoryIndex * groupWidth +
										(groupWidth - innerWidth) / 2 +
										seriesIndex * barWidth
									}
									y={6 + (1 - value / Math.max(1, scale.max)) * (viewHeight - 12)}
									width={Math.max(2, barWidth - 2)}
									height={Math.max(1, barHeight)}
									rx="2"
									fill={chartColor(item.color)}
									opacity={isDimmed ? 0.42 : 1}
									class="transition-opacity duration-150"
								/>
							{/each}
						{/if}
					{/each}
				</svg>

				<div
					class="absolute inset-0 cursor-crosshair"
					role="presentation"
					onpointermove={handlePointerMove}
					onpointerleave={handlePointerLeave}
				></div>

				{#if hoverIndex !== null}
					<ChartTooltip
						open
						left={hoveredLeft}
						top={`${Math.min(plotHeight - 8, plotHeight * 0.55)}px`}
						title={categories[hoverIndex]}
						items={hoveredItems}
					/>
				{/if}
			</div>

			<div class="col-start-2 row-start-2 mt-2 flex justify-between gap-1 overflow-hidden">
				{#each categories as category, index}
					<span
						class={cn(
							chartAxisClass,
							'min-w-0 truncate text-center',
							hoverIndex === index && 'font-medium text-foreground'
						)}>{category}</span
					>
				{/each}
			</div>
		</div>
	{/if}
</div>
