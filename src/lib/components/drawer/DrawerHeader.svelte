<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Dialog } from 'bits-ui';
	import { getDrawerContext } from './drawer-context.svelte.js';
	import { cn } from '../../utils/cn.js';

	let { class: className = '', children }: { class?: string; children?: Snippet } = $props();
	const ctx = getDrawerContext();
</script>

<Dialog.Title class={cn(ctx?.slots.header(), ctx?.classNames?.header, className)}>
	{@render children?.()}
</Dialog.Title>
