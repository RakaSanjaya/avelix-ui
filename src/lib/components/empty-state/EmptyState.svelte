<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIRadius } from '../../types/shared.js';

	let {
		title,
		description,
		variant = 'bordered',
		radius = 'lg',
		icon: customIcon,
		actions,
		class: className = '',
		children
	}: {
		title: string;
		description?: string;
		variant?: 'bordered' | 'flat';
		radius?: AvelixUIRadius;
		icon?: Snippet;
		actions?: Snippet;
		class?: string;
		children?: Snippet;
	} = $props();

	const radiusClass: Record<AvelixUIRadius, string> = {
		none: 'rounded-none',
		sm: 'rounded-small',
		md: 'rounded-medium',
		lg: 'rounded-large',
		full: 'rounded-full'
	};
</script>

<div
	class={cn(
		'flex flex-1 w-full h-full flex-col items-center justify-center text-center p-8 gap-3',
		radiusClass[radius],
		variant === 'bordered'
			? 'bg-content1 border border-divider/60'
			: 'bg-content2/35 border border-transparent',
		className
	)}
>
	{#if customIcon}
		<div class="size-12 rounded-full bg-default-100 border border-divider/60 inline-flex items-center justify-center text-default-500">
			{@render customIcon()}
		</div>
	{:else}
		<div class="size-12 rounded-full bg-default-100 border border-divider/60 inline-flex items-center justify-center text-default-500">
			<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="size-5">
				<path d="M22 12h-6l-2 3h-4l-2-3H2" />
				<path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
			</svg>
		</div>
	{/if}

	<div class="max-w-sm space-y-1">
		<h3 class="text-medium font-semibold text-foreground">{title}</h3>
		{#if description}
			<p class="text-small text-default-500">{description}</p>
		{/if}
	</div>

	{#if children}
		{@render children()}
	{/if}

	{#if actions}
		<div class="flex flex-wrap items-center justify-center gap-2 pt-1">
			{@render actions()}
		</div>
	{/if}
</div>
