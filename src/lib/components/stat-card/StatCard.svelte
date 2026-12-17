<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '../../utils/cn.js';
	import { Chip } from '../chip/index.js';
	import { CircularProgress } from '../circular-progress/index.js';
	import { Progress } from '../progress/index.js';
	import { Tooltip } from '../tooltip/index.js';
	import { Sparkline } from '../charts/index.js';
	import Icon from '../../icons/Icon.svelte';
	import {
		statCardVariants,
		type StatCardVariant,
		type StatCardVariantProps
	} from './stat-card.variants.js';
	import type { AvelixUIColor, AvelixUIPlacement, AvelixUIRadius } from '../../types/shared.js';

	let {
		label,
		value,
		changeLabel,
		trend = 'neutral',
		subtitle,
		sparkline,
		icon: customIcon,
		tooltip,
		tooltipPlacement = 'top',
		tooltipClass = '',
		variant = 'default',
		progress,
		progressLabel,
		progressColor = 'primary',
		previousValue,
		footer,
		radius = 'lg',
		class: className = ''
	}: StatCardVariantProps & {
		label: string;
		value: string | number;
		changeLabel?: string;
		trend?: 'up' | 'down' | 'neutral';
		subtitle?: string;
		sparkline?: number[];
		icon?: Snippet;
		tooltip?: string | Snippet;
		tooltipPlacement?: AvelixUIPlacement;
		tooltipClass?: string;
		variant?: StatCardVariant;
		progress?: number;
		progressLabel?: string;
		progressColor?: AvelixUIColor;
		previousValue?: string | number;
		footer?: Snippet;
		radius?: AvelixUIRadius;
		class?: string;
	} = $props();

	const radiusClass: Record<AvelixUIRadius, string> = {
		none: 'rounded-none',
		sm: 'rounded-small',
		md: 'rounded-medium',
		lg: 'rounded-large',
		full: 'rounded-full'
	};

	const slots = $derived(statCardVariants({ variant }));
	const trendColor = $derived(
		trend === 'up' ? 'success' : trend === 'down' ? 'danger' : 'default'
	);
	const showSparkline = $derived(
		Boolean(sparkline && sparkline.length > 1) &&
			variant !== 'mini' &&
			variant !== 'ring' &&
			variant !== 'progress' &&
			variant !== 'compact'
	);

	let tooltipOpen = $state(false);
</script>

{#snippet tooltipButton()}
	{#if tooltip}
		<Tooltip
			bind:isOpen={tooltipOpen}
			content={tooltip}
			placement={tooltipPlacement}
			showArrow
			class={cn(
				'max-w-[260px] items-start border border-divider/60 text-left leading-relaxed',
				tooltipClass
			)}
		>
			<button type="button" aria-label={`About ${label}`} class={slots.tooltipButton()}>
				<Icon name="info" class="size-2.5" />
			</button>
		</Tooltip>
	{/if}
{/snippet}

{#snippet trendChip()}
	{#if changeLabel}
		<Chip
			size="sm"
			variant={variant === 'gradient' ? 'solid' : 'flat'}
			color={trendColor}
			class={variant === 'gradient' ? 'bg-white/15 text-primary-foreground' : ''}
		>
			{trend === 'up' ? '↑ ' : trend === 'down' ? '↓ ' : ''}{changeLabel}
		</Chip>
	{/if}
{/snippet}

{#snippet iconTile()}
	{#if customIcon}
		<span class={slots.icon()}>
			{@render customIcon()}
		</span>
	{/if}
{/snippet}

{#snippet sparklineBlock()}
	{#if showSparkline}
		<div class="w-24 shrink-0">
			<Sparkline data={sparkline ?? []} color={trendColor} height={32} showArea />
		</div>
	{/if}
{/snippet}

{#snippet progressBlock()}
	{#if variant === 'progress'}
		<div class={slots.progress()}>
			<Progress
				value={progress ?? 0}
				label={progressLabel}
				showValueLabel={Boolean(progressLabel)}
				size="sm"
				radius="full"
				color={progressColor}
				aria-label={progressLabel ?? `${label} progress`}
			/>
		</div>
	{/if}
{/snippet}

<div
	class={cn(slots.base(), radiusClass[radius], className)}
	role="group"
	aria-label={label}
	onpointerenter={() => {
		if (tooltip) tooltipOpen = true;
	}}
	onpointerleave={() => {
		tooltipOpen = false;
	}}
>
	{#if variant === 'mini'}
		<div class={slots.mini()}>
			{#if customIcon}
				<span class={slots.icon()}>
					{@render customIcon()}
				</span>
			{/if}
			<div class="min-w-0 flex-1">
				<p class={slots.value()}>{value}</p>
				<div class="flex min-w-0 items-center gap-1.5">
					<span class={slots.label()}>{label}</span>
					{@render tooltipButton()}
				</div>
			</div>
		</div>
		{#if changeLabel}
			<div class={slots.trend()}>{@render trendChip()}</div>
		{/if}
	{:else if variant === 'ring'}
		<div class={slots.header()}>
			<span class={slots.labelWrap()}>
				<span class={slots.label()}>{label}</span>
				{@render tooltipButton()}
			</span>
			{@render iconTile()}
		</div>
		<div class={slots.ring()}>
			<div class={slots.valueWrap()}>
				<p class={slots.value()}>{value}</p>
				{#if changeLabel || subtitle}
					<div class={slots.trend()}>
						{@render trendChip()}
						{#if subtitle}<span class={slots.subtitle()}>{subtitle}</span>{/if}
					</div>
				{/if}
			</div>
			<CircularProgress
				value={progress ?? 0}
				size="lg"
				color={progressColor}
				showValueLabel
				label={progressLabel}
			/>
		</div>
	{:else}
		<div class={slots.header()}>
			<span class={slots.labelWrap()}>
				<span class={slots.label()}>{label}</span>
				{@render tooltipButton()}
			</span>
			{@render iconTile()}
		</div>

		<div class="flex items-end justify-between gap-3">
			<div class={slots.valueWrap()}>
				<p class={slots.value()}>{value}</p>
				{#if changeLabel || subtitle || previousValue}
					<div class={slots.trend()}>
						{@render trendChip()}
						{#if previousValue !== undefined}
							<span class={slots.previous()}>vs {previousValue}</span>
						{/if}
						{#if subtitle}<span class={slots.subtitle()}>{subtitle}</span>{/if}
					</div>
				{/if}
			</div>
			{@render sparklineBlock()}
		</div>

		{@render progressBlock()}
	{/if}

	{#if footer}
		<div class={slots.footer()}>
			{@render footer()}
		</div>
	{/if}
</div>
