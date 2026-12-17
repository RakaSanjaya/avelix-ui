<script lang="ts">
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIRadius } from '../../types/shared.js';

	let {
		label,
		radius = 'lg',
		class: className = ''
	}: {
		label?: string;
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
</script>

<div class={cn('inline-flex items-center gap-2 px-3 py-2 rounded-large bg-content2 border border-divider/50', radiusClass[radius], className)}>
	<span class="inline-flex items-center gap-1">
		{#each [0, 1, 2] as idx}
			<span
				class="size-1.5 rounded-full bg-default-500"
				style="animation: avelix-dots-blink 1.2s ease-in-out {idx * 0.16}s infinite;"
			></span>
		{/each}
	</span>
	{#if label}
		<span class="text-tiny text-default-500 font-medium">{label}</span>
	{/if}
</div>
