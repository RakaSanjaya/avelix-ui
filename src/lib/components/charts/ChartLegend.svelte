<script lang="ts">
	import { cn } from '../../utils/cn.js';
	import type { ChartColor } from './chart.types.js';
	import { chartColor } from './chart.utils.js';

	let {
		items = [],
		class: className = ''
	}: {
		items?: Array<{ label: string; color?: ChartColor }>;
		class?: string;
	} = $props();
</script>

{#if items.length > 0}
	<div class={cn('flex flex-wrap items-center gap-x-3 gap-y-1.5', className)}>
		{#each items as item, index (item.label)}
			<span class="inline-flex items-center gap-1.5 text-tiny text-default-500">
				<span
					aria-hidden="true"
					class="size-2 shrink-0 rounded-full"
					style:background={chartColor(item.color ?? (index === 0 ? 'primary' : 'secondary'))}
				></span>
				<span class="truncate">{item.label}</span>
			</span>
		{/each}
	</div>
{/if}
