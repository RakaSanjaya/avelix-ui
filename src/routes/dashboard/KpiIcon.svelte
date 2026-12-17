<script lang="ts">
	import type { MetricIconName } from './dashboard-data.js';

	let {
		name,
		class: className = 'size-5'
	}: {
		name: MetricIconName;
		class?: string;
	} = $props();
</script>

{#if name === 'revenue'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
	</svg>
{:else if name === 'users'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
		<circle cx="9" cy="7" r="4" />
		<path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
	</svg>
{:else if name === 'conversion'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M3 17l6-6 4 4 8-8" />
		<path d="M15 7h6v6" />
	</svg>
{:else if name === 'churn'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M3 7l6 6 4-4 8 8" />
		<path d="M21 17h-6v-6" />
	</svg>
{:else if name === 'uptime'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<circle cx="12" cy="12" r="9" />
		<path d="M12 7v5l3 2" />
	</svg>
{:else if name === 'latency'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M13 2 3 14h8l-1 8 10-12h-8l1-8z" />
	</svg>
{:else if name === 'nps'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<circle cx="12" cy="12" r="9" />
		<path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
	</svg>
{:else if name === 'tickets'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M4 5h16v5a2 2 0 0 0 0 4v5H4v-5a2 2 0 0 0 0-4V5z" />
		<path d="M12 5v14" />
	</svg>
{/if}
