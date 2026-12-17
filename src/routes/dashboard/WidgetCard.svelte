<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '#lib';

	let {
		id,
		title,
		description,
		actions,
		footer,
		class: className = '',
		bodyClass = '',
		children
	}: {
		id?: string;
		title: string;
		description?: string;
		actions?: Snippet;
		footer?: Snippet;
		class?: string;
		bodyClass?: string;
		children: Snippet;
	} = $props();
</script>

<section {id} class={cn('overflow-hidden rounded-large border border-divider/60 bg-content1', className)}>
	<header class="flex flex-wrap items-start justify-between gap-3 px-4 pb-3 pt-4 sm:px-5 sm:pt-5">
		<div class="min-w-0">
			<h2 class="truncate text-small font-semibold text-foreground">{title}</h2>
			{#if description}
				<p class="mt-0.5 text-tiny text-default-400">{description}</p>
			{/if}
		</div>
		{#if actions}
			<div class="flex shrink-0 items-center gap-2">
				{@render actions()}
			</div>
		{/if}
	</header>
	<div class={cn('px-4 pb-4 sm:px-5 sm:pb-5', bodyClass)}>
		{@render children()}
	</div>
	{#if footer}
		<div class="border-t border-divider/50 px-4 py-2.5 text-tiny text-default-500 sm:px-5">
			{@render footer()}
		</div>
	{/if}
</section>
