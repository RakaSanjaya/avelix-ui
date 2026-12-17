<script lang="ts">
	import { cn } from '../../utils/cn.js';
	import { chartTooltipClass } from './chart.variants.js';
	import type { ChartColor } from './chart.types.js';
	import { chartColor } from './chart.utils.js';

	let {
		open = false,
		left = '50%',
		top = '0px',
		title,
		items = [],
		class: className = ''
	}: {
		open?: boolean;
		left?: string;
		top?: string;
		title?: string;
		items?: Array<{ label: string; value: string; color?: ChartColor }>;
		class?: string;
	} = $props();
</script>

{#if open}
	<div
		class={cn(chartTooltipClass, className)}
		style:left
		style:top
		style:transform="translate(-50%, calc(-100% - 8px))"
	>
		{#if title}
			<div class="mb-1.5 border-b border-divider/50 pb-1 font-semibold text-foreground">{title}</div>
		{/if}
		<div class="space-y-1">
			{#each items as item}
				<div class="flex items-center justify-between gap-4">
					<span class="inline-flex min-w-0 items-center gap-1.5 text-default-500">
						<span
							aria-hidden="true"
							class="size-2 shrink-0 rounded-full ring-1 ring-black/5 dark:ring-white/10"
							style:background={chartColor(item.color)}
						></span>
						<span class="truncate">{item.label}</span>
					</span>
					<span class="shrink-0 font-medium tabular-nums text-foreground">{item.value}</span>
				</div>
			{/each}
		</div>
	</div>
{/if}
