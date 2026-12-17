<script lang="ts">
	export type MenuIconName =
		| 'overview'
		| 'analytics'
		| 'customers'
		| 'projects'
		| 'team'
		| 'reports'
		| 'settings';

	let {
		name,
		class: className = 'size-4'
	}: {
		name: MenuIconName;
		class?: string;
	} = $props();
</script>

{#if name === 'overview'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<rect x="3" y="3" width="7" height="7" rx="1.5" />
		<rect x="14" y="3" width="7" height="7" rx="1.5" />
		<rect x="3" y="14" width="7" height="7" rx="1.5" />
		<rect x="14" y="14" width="7" height="7" rx="1.5" />
	</svg>
{:else if name === 'analytics'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
	</svg>
{:else if name === 'customers'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
		<circle cx="9" cy="7" r="4" />
		<path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
	</svg>
{:else if name === 'projects'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
	</svg>
{:else if name === 'team'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<circle cx="12" cy="8" r="4" />
		<path d="M5 21a7 7 0 0 1 14 0" />
	</svg>
{:else if name === 'reports'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
		<path d="M14 2v6h6M8 13h8M8 17h5" />
	</svg>
{:else if name === 'settings'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<circle cx="12" cy="12" r="3" />
		<path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1.7 1.7V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7.6 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 3.2 15a1.7 1.7 0 0 0-1.7-1.7H1.4a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 3.2 7.6a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 7.6 3.2a1.7 1.7 0 0 0 1.7-1.7V1.4a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1.7 1.7 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 7.6a1.7 1.7 0 0 0 1.7 1.7h.1a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.7 1.7z" />
	</svg>
{/if}
