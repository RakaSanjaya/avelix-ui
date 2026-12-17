<script lang="ts">
	import { cn } from '../../utils/cn.js';
	import type { FunnelStage } from './chart.types.js';
	import { chartColor, clamp, formatCompact, popupPosition, type PopupPosition } from './chart.utils.js';
	import ChartTooltip from './ChartTooltip.svelte';

	let {
		stages = [],
		color = 'primary',
		showConversion = true,
		valueFormatter = formatCompact,
		ariaLabel = 'Funnel chart',
		class: className = ''
	}: {
		stages?: FunnelStage[];
		color?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'default';
		showConversion?: boolean;
		valueFormatter?: (value: number) => string;
		ariaLabel?: string;
		class?: string;
	} = $props();

	const maxValue = $derived(Math.max(1, ...stages.map((stage) => stage.value)));
	const stageColors = ['primary', 'secondary', 'success', 'warning', 'danger'] as const;
	const stageForeground = {
		default: 'text-default-foreground',
		primary: 'text-primary-foreground',
		secondary: 'text-secondary-foreground',
		success: 'text-success-foreground',
		warning: 'text-warning-foreground',
		danger: 'text-danger-foreground'
	} as const;

	function widthFor(value: number): number {
		return clamp((value / maxValue) * 100, 8, 100);
	}

	function conversionFor(index: number): number | null {
		if (index === 0) return null;
		const previous = stages[index - 1]?.value ?? 0;
		const current = stages[index]?.value ?? 0;
		return previous > 0 ? (current / previous) * 100 : 0;
	}

	let rootEl: HTMLDivElement | undefined = $state();
	let hovered = $state<null | { stage: FunnelStage; index: number }>(null);
	let popup = $state<PopupPosition>({ left: '50%', top: '50%' });

	function handleHover(event: PointerEvent, stage: FunnelStage, index: number) {
		hovered = { stage, index };
		popup = popupPosition(event, rootEl);
	}

	const hoveredItems = $derived.by(() => {
		if (!hovered) return [];
		const conversion = conversionFor(hovered.index);
		const color = hovered.stage.color ?? stageColors[hovered.index % stageColors.length] ?? 'primary';
		const items = [
			{ label: 'Value', value: valueFormatter(hovered.stage.value), color }
		];
		if (showConversion && conversion !== null) {
			items.push({ label: 'Conversion', value: `${conversion.toFixed(1)}%`, color });
			items.push({ label: 'Drop-off', value: `${(100 - conversion).toFixed(1)}%`, color });
		}
		return items;
	});
</script>

<div
	bind:this={rootEl}
	class={cn('relative w-full space-y-3', className)}
	role="img"
	aria-label={ariaLabel}
	onpointerleave={() => (hovered = null)}
>
	{#if stages.length === 0}
		<div class="rounded-medium border border-dashed border-divider/70 bg-content2/40 p-6 text-center text-tiny text-default-400">
			No funnel data
		</div>
	{:else}
		{#each stages as stage, index}
			{@const stageColor = stage.color ?? stageColors[index % stageColors.length] ?? color}
			{@const conversion = conversionFor(index)}
			<div
				role="presentation"
				class={cn(
					'space-y-1.5 rounded-medium transition-colors',
					hovered?.index === index && 'bg-content2/60'
				)}
				onpointerenter={(event) => handleHover(event, stage, index)}
				onpointermove={(event) => handleHover(event, stage, index)}
			>
				<div class="flex items-center justify-between gap-3 text-tiny">
					<span class="inline-flex min-w-0 items-center gap-2">
						<span
							aria-hidden="true"
							class={cn(
								'flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold',
								stageForeground[stageColor]
							)}
							style:background={chartColor(stageColor)}
						>
							{index + 1}
						</span>
						<span class="truncate font-medium text-default-600">{stage.label}</span>
					</span>
					<span class="shrink-0 tabular-nums text-default-400">
						{valueFormatter(stage.value)}
						{#if showConversion && conversion !== null}
							<span class="ms-1.5 text-[10px]">{conversion.toFixed(1)}%</span>
						{/if}
					</span>
				</div>
				<div class="flex h-8 w-full justify-center">
					<div
						class={cn(
							'flex h-full items-center justify-end rounded-medium px-2 text-[10px] font-medium transition-all duration-300',
							stageForeground[stageColor]
						)}
						style:width={`${widthFor(stage.value)}%`}
						style:background={chartColor(stageColor)}
					>
						{widthFor(stage.value) > 18 ? valueFormatter(stage.value) : ''}
					</div>
				</div>
			</div>
		{/each}
	{/if}

	<ChartTooltip
		open={Boolean(hovered)}
		left={popup.left}
		top={popup.top}
		title={hovered?.stage.label}
		items={hoveredItems}
	/>
</div>
