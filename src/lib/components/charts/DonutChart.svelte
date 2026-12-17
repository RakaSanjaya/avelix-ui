<script lang="ts">
	import { cn } from '../../utils/cn.js';
	import type { ChartColor, ChartDatum } from './chart.types.js';
	import { chartColor, formatCompact, popupPosition, type PopupPosition } from './chart.utils.js';
	import ChartTooltip from './ChartTooltip.svelte';

	let {
		data = [],
		size = 220,
		thickness = 28,
		centerLabel,
		centerValue,
		showLegend = true,
		showTotal = true,
		valueFormatter = formatCompact,
		ariaLabel = 'Donut chart',
		class: className = ''
	}: {
		data?: ChartDatum[];
		size?: number;
		thickness?: number;
		centerLabel?: string;
		centerValue?: string;
		showLegend?: boolean;
		showTotal?: boolean;
		valueFormatter?: (value: number) => string;
		ariaLabel?: string;
		class?: string;
	} = $props();

	const total = $derived(data.reduce((sum, item) => sum + Math.max(0, item.value), 0));
	const radius = 70;
	const circumference = 2 * Math.PI * radius;

	const segments = $derived.by(() => {
		let offset = 0;
		return data.map((item, index) => {
			const fraction = total > 0 ? Math.max(0, item.value) / total : 0;
			const segment = {
				...item,
				color: item.color ?? (['primary', 'secondary', 'success', 'warning', 'danger'] as const)[index % 5],
				dash: fraction * circumference,
				offset
			};
			offset += fraction * circumference;
			return segment;
		});
	});

	const resolvedCenterValue = $derived(centerValue ?? valueFormatter(total));

	let rootEl: HTMLDivElement | undefined = $state();
	let hovered = $state<null | {
		label: string;
		value: number;
		color: ChartColor;
	}>(null);
	let popup = $state<PopupPosition>({ left: '50%', top: '50%' });

	let legendHovered = $state<string | null>(null);
	const activeLabel = $derived(hovered?.label ?? legendHovered);

	function handleHover(event: PointerEvent, segment: (typeof segments)[number]) {
		hovered = { label: segment.label, value: segment.value, color: segment.color };
		popup = popupPosition(event, rootEl);
	}

	const hoveredItems = $derived(
		hovered
			? [
					{ label: 'Value', value: valueFormatter(hovered.value), color: hovered.color },
					{
						label: 'Share',
						value: `${total > 0 ? ((hovered.value / total) * 100).toFixed(1) : '0.0'}%`,
						color: hovered.color
					}
				]
			: []
	);
</script>

<div class={cn('w-full', className)}>
	<div class="flex flex-col items-center gap-4">
		<div
			bind:this={rootEl}
			class="relative shrink-0"
			style:width={`${size}px`}
			style:height={`${size}px`}
			role="img"
			aria-label={ariaLabel}
			onpointerleave={() => (hovered = null)}
		>
			<svg viewBox="0 0 200 200" class="h-full w-full -rotate-90">
				<circle
					cx="100"
					cy="100"
					r={radius}
					fill="none"
					stroke="var(--avelix-default-100)"
					stroke-width={thickness}
				/>
				{#each segments as segment}
					<circle
						cx="100"
						cy="100"
						r={radius}
						fill="none"
						role="presentation"
						stroke={chartColor(segment.color)}
						stroke-width={activeLabel === segment.label ? thickness + 5 : thickness}
						stroke-dasharray={`${Math.max(0, segment.dash - 2)} ${circumference}`}
						stroke-dashoffset={-segment.offset}
						stroke-linecap="butt"
						opacity={activeLabel && activeLabel !== segment.label ? 0.42 : 1}
						class="cursor-pointer transition-all duration-200"
						onpointerenter={(event) => handleHover(event, segment)}
						onpointermove={(event) => handleHover(event, segment)}
					/>
				{/each}
			</svg>
			<div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
				<span class="text-2xl font-bold tabular-nums text-foreground">{resolvedCenterValue}</span>
				<span class="max-w-[120px] truncate text-tiny text-default-400">
					{centerLabel ?? (showTotal ? 'Total' : '')}
				</span>
			</div>
			<ChartTooltip
				open={Boolean(hovered)}
				left={popup.left}
				top={popup.top}
				title={hovered?.label}
				items={hoveredItems}
			/>
		</div>

		{#if showLegend}
			<div class="w-full min-w-0 space-y-1">
				{#each segments as segment}
					<div
						role="presentation"
						class={cn(
							'flex cursor-default items-center justify-between gap-4 rounded-small px-1.5 py-1 text-tiny transition-colors',
							activeLabel === segment.label && 'bg-default-100/80'
						)}
						onpointerenter={() => (legendHovered = segment.label)}
						onpointerleave={() => (legendHovered = null)}
					>
						<span class="inline-flex min-w-0 items-center gap-2 text-default-600">
							<span
								aria-hidden="true"
								class="size-2 shrink-0 rounded-full"
								style:background={chartColor(segment.color)}
							></span>
							<span class={cn('truncate', activeLabel === segment.label && 'font-medium text-foreground')}>
								{segment.label}
							</span>
						</span>
						<span class="shrink-0 tabular-nums text-default-400">
							{valueFormatter(segment.value)}
						</span>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</div>
