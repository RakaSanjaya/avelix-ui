<script lang="ts">
	import { cn } from '../../utils/cn.js';
	import type { ChartColor } from './chart.types.js';
	import { areaPath, chartColor, linePath, type ChartPoint } from './chart.utils.js';

	let {
		data = [],
		color = 'primary',
		height = 40,
		showArea = true,
		strokeWidth = 2,
		ariaLabel,
		class: className = ''
	}: {
		data?: number[];
		color?: ChartColor;
		height?: number;
		showArea?: boolean;
		strokeWidth?: number;
		ariaLabel?: string;
		class?: string;
	} = $props();

	const points = $derived.by<ChartPoint[]>(() => {
		if (data.length < 2) return [];
		const min = Math.min(...data);
		const max = Math.max(...data);
		const range = max - min || 1;
		const padding = 2;
		return data.map((value, index) => ({
			x: (index / (data.length - 1)) * 100,
			y: padding + (1 - (value - min) / range) * (100 - padding * 2)
		}));
	});

	const line = $derived(points.length ? linePath(points, true) : '');
	const area = $derived(points.length ? areaPath(points, 100, true) : '');
</script>

<svg
	viewBox="0 0 100 100"
	preserveAspectRatio="none"
	class={cn('block w-full overflow-visible', className)}
	style:height={`${height}px`}
	role={ariaLabel ? 'img' : undefined}
	aria-label={ariaLabel}
	aria-hidden={ariaLabel ? undefined : 'true'}
>
	{#if points.length}
		{#if showArea}
			<path d={area} fill={chartColor(color)} fill-opacity="0.12" />
		{/if}
		<path
			d={line}
			fill="none"
			stroke={chartColor(color)}
			stroke-width={strokeWidth}
			stroke-linecap="round"
			stroke-linejoin="round"
			vector-effect="non-scaling-stroke"
		/>
	{/if}
</svg>
