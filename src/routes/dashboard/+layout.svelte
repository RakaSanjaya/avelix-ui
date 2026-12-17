<script lang="ts">
	import type { Snippet } from 'svelte';
	import DashboardShell from './DashboardShell.svelte';

	let { children }: { children: Snippet } = $props();
</script>

<DashboardShell>
	{@render children()}
</DashboardShell>
