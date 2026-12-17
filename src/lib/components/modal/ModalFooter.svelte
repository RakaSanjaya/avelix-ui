<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getModalContext } from './modal-context.svelte.js';
	import { cn } from '../../utils/cn.js';

	let {
		class: className = '',
		children
	}: {
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getModalContext();
</script>

<div class={cn(ctx?.slots.footer(), ctx?.classNames?.footer, className)}>
	{@render children?.()}
</div>
