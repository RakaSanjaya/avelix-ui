<script lang="ts">
	import CartesianChart from './CartesianChart.svelte';
	import type { ChartColor, ChartSeries } from './chart.types.js';
	import { formatCompact } from './chart.utils.js';

	let {
		series = [],
		categories = [],
		height = 240,
		smooth = true,
		showGrid = true,
		showLegend = true,
		showTooltip = true,
		valueFormatter = formatCompact,
		color,
		ariaLabel = 'Area chart',
		class: className = ''
	}: {
		series?: ChartSeries[];
		categories?: string[];
		height?: number;
		smooth?: boolean;
		showGrid?: boolean;
		showLegend?: boolean;
		showTooltip?: boolean;
		valueFormatter?: (value: number) => string;
		color?: ChartColor;
		ariaLabel?: string;
		class?: string;
	} = $props();
</script>

<CartesianChart
	{series}
	{categories}
	{height}
	{smooth}
	{showGrid}
	{showLegend}
	{showTooltip}
	{valueFormatter}
	{color}
	{ariaLabel}
	area
	class={className}
/>
