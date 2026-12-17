<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getDrawerContext } from './drawer-context.svelte.js';
	import { cn } from '../../utils/cn.js';

	let { class: className = '', children }: { class?: string; children?: Snippet } = $props();
	const ctx = getDrawerContext();
</script>

<div class={cn(ctx?.slots.body(), ctx?.classNames?.body, className)}>
	{@render children?.()}
</div>
