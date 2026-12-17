<script lang="ts">
	import { cn } from '../../utils/cn.js';
	import type { ChartColor } from './chart.types.js';
	import { chartColor, clamp, formatCompact, popupPosition, type PopupPosition } from './chart.utils.js';
	import ChartTooltip from './ChartTooltip.svelte';

	let {
		rows = [],
		columns = [],
		values = [],
		color = 'primary',
		showLegend = true,
		cellSize = 18,
		valueFormatter = formatCompact,
		ariaLabel = 'Heatmap',
		class: className = ''
	}: {
		rows?: string[];
		columns?: string[];
		values?: number[][];
		color?: ChartColor;
		showLegend?: boolean;
		cellSize?: number;
		valueFormatter?: (value: number) => string;
		ariaLabel?: string;
		class?: string;
	} = $props();

	const maxValue = $derived(Math.max(1, ...values.flat()));
	const minValue = $derived(Math.min(0, ...values.flat()));

	function intensity(value: number): number {
		if (maxValue <= minValue) return 0.1;
		return clamp(0.08 + ((value - minValue) / (maxValue - minValue)) * 0.82, 0.08, 0.9);
	}

	function cellColor(value: number): string {
		return `color-mix(in srgb, ${chartColor(color)} ${Math.round(intensity(value) * 100)}%, transparent)`;
	}

	let rootEl: HTMLDivElement | undefined = $state();
	let hovered = $state<null | { row: string; column: string; value: number }>(null);
	let popup = $state<PopupPosition>({ left: '50%', top: '50%' });

	function handleHover(event: PointerEvent, row: string, column: string, value: number) {
		hovered = { row, column, value };
		popup = popupPosition(event, rootEl);
	}

	const hoveredItems = $derived(
		hovered ? [{ label: 'Value', value: valueFormatter(hovered.value), color }] : []
	);
</script>

<div bind:this={rootEl} role="presentation" class={cn('relative w-full', className)} onpointerleave={() => (hovered = null)}>
	<div class="overflow-x-auto pb-1">
		<div
			class="inline-grid min-w-full gap-1"
			style:grid-template-columns={`minmax(3.5rem, auto) repeat(${columns.length}, minmax(${cellSize}px, 1fr))`}
			role="img"
			aria-label={ariaLabel}
		>
			<span></span>
			{#each columns as column}
				<span class="truncate text-center text-[10px] text-default-400">{column}</span>
			{/each}

			{#each rows as row, rowIndex}
				<span class="truncate pe-2 text-end text-[10px] text-default-400">{row}</span>
				{#each columns as column, columnIndex}
					{@const value = values[rowIndex]?.[columnIndex] ?? 0}
					<span
						role="presentation"
						class={cn(
							'block rounded-[3px] border border-divider/20 transition-shadow',
							hovered?.row === row &&
								hovered?.column === column &&
								'ring-2 ring-primary/50 ring-offset-1 ring-offset-content1'
						)}
						style:height={`${cellSize}px`}
						style:background={value === 0 ? 'var(--avelix-default-100)' : cellColor(value)}
						onpointerenter={(event) => handleHover(event, row, column, value)}
						onpointermove={(event) => handleHover(event, row, column, value)}
					></span>
				{/each}
			{/each}
		</div>
	</div>

	{#if showLegend}
		<div class="mt-3 flex items-center justify-end gap-2 text-[10px] text-default-400">
			<span>Less</span>
			<div class="flex items-center gap-1">
				{#each [0.1, 0.3, 0.5, 0.7, 0.9] as level}
					<span
						class="size-2.5 rounded-[2px]"
						style:background={`color-mix(in srgb, ${chartColor(color)} ${Math.round(level * 100)}%, transparent)`}
					></span>
				{/each}
			</div>
			<span>More</span>
		</div>
	{/if}

	<ChartTooltip
		open={Boolean(hovered)}
		left={popup.left}
		top={popup.top}
		title={hovered ? `${hovered.row} · ${hovered.column}` : undefined}
		items={hoveredItems}
	/>
</div>
