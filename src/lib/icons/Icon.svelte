<script module lang="ts">
	// Internal lightweight SVG icons matching AvelixUI's crisp 1.5/2px stroke iconography
</script>

<script lang="ts">
	let {
		name,
		class: className = 'size-4'
	}: {
		name:
			| 'close'
			| 'check'
			| 'chevron-down'
			| 'chevron-left'
			| 'chevron-right'
			| 'chevrons-left'
			| 'chevrons-right'
			| 'chevron-up'
			| 'selector'
			| 'search'
			| 'copy'
			| 'calendar'
			| 'external'
			| 'info'
			| 'success'
			| 'warning'
			| 'danger'
			| 'sun'
			| 'moon'
			| 'ellipsis'
			| 'minus'
			| 'plus';
		class?: string;
	} = $props();
</script>

{#if name === 'close'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M18 6 6 18" /><path d="m6 6 12 12" />
	</svg>
{:else if name === 'check'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M20 6 9 17l-5-5" />
	</svg>
{:else if name === 'chevron-down'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="m6 9 6 6 6-6" />
	</svg>
{:else if name === 'chevron-up'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="m18 15-6-6-6 6" />
	</svg>
{:else if name === 'chevron-left'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="m15 18-6-6 6-6" />
	</svg>
{:else if name === 'chevron-right'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="m9 18 6-6-6-6" />
	</svg>
{:else if name === 'chevrons-left'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="m11 17-5-5 5-5" /><path d="m18 17-5-5 5-5" />
	</svg>
{:else if name === 'chevrons-right'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="m6 17 5-5-5-5" /><path d="m13 17 5-5-5-5" />
	</svg>
{:else if name === 'selector'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="m7 15 5 5 5-5" /><path d="m7 9 5-5 5 5" />
	</svg>
{:else if name === 'search'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
	</svg>
{:else if name === 'copy'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
		<path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
	</svg>
{:else if name === 'calendar'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" />
	</svg>
{:else if name === 'external'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" x2="21" y1="14" y2="3" />
	</svg>
{:else if name === 'info'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" class={className}>
		<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
	</svg>
{:else if name === 'success'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" class={className}>
		<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
	</svg>
{:else if name === 'warning'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" class={className}>
		<path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
	</svg>
{:else if name === 'danger'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" class={className}>
		<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
	</svg>
{:else if name === 'sun'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
	</svg>
{:else if name === 'moon'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class={className}>
		<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
	</svg>
{:else if name === 'ellipsis'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" class={className}>
		<circle cx="5" cy="12" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="19" cy="12" r="1.8" />
	</svg>
{:else if name === 'minus'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" class={className}>
		<path d="M5 12h14" />
	</svg>
{:else if name === 'plus'}
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" class={className}>
		<path d="M12 5v14" /><path d="M5 12h14" />
	</svg>
{/if}
