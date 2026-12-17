<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getDrawerContext } from './drawer-context.svelte.js';
	import { cn } from '../../utils/cn.js';

	let { class: className = '', children }: { class?: string; children?: Snippet } = $props();
	const ctx = getDrawerContext();
</script>

<div class={cn(ctx?.slots.footer(), ctx?.classNames?.footer, className)}>
	{@render children?.()}
</div>
