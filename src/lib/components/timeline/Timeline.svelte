<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '../../utils/cn.js';

	let {
		class: className = '',
		children
	}: {
		class?: string;
		children?: Snippet;
	} = $props();
</script>

<ol class={cn('relative flex flex-col gap-5 ps-6 before:content-[""] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-px before:bg-divider/70', className)}>
	{@render children?.()}
</ol>
