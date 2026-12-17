<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor } from '../../types/shared.js';

	let {
		title,
		timestamp,
		description,
		color = 'primary',
		dot: customDot,
		class: className = '',
		children
	}: {
		title: string;
		timestamp?: string;
		description?: string;
		color?: AvelixUIColor;
		dot?: Snippet;
		class?: string;
		children?: Snippet;
	} = $props();

	const dotColorMap: Record<AvelixUIColor, string> = {
		default: 'bg-default-400',
		primary: 'bg-primary',
		secondary: 'bg-secondary',
		success: 'bg-success',
		warning: 'bg-warning',
		danger: 'bg-danger'
	};
</script>

<li class={cn('relative flex flex-col gap-1', className)}>
	<span
		class="absolute -left-6 top-1 size-[19px] rounded-full bg-background border border-divider/80 inline-flex items-center justify-center"
	>
		{#if customDot}
			{@render customDot()}
		{:else}
			<span class={cn('size-2 rounded-full', dotColorMap[color])}></span>
		{/if}
	</span>

	<div class="flex flex-wrap items-baseline justify-between gap-2">
		<span class="text-small font-semibold text-foreground">{title}</span>
		{#if timestamp}
			<time class="text-tiny font-mono text-default-400">{timestamp}</time>
		{/if}
	</div>

	{#if description}
		<p class="text-small text-default-500 leading-relaxed">{description}</p>
	{/if}

	{#if children}
		<div class="pt-1">{@render children()}</div>
	{/if}
</li>
