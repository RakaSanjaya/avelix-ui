<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { getCardContext } from './card-context.svelte.js';
	import { cn } from '../../utils/cn.js';

	let {
		class: className = '',
		children,
		...restProps
	}: HTMLAttributes<HTMLDivElement> & { children?: Snippet } = $props();

	const ctx = getCardContext();
</script>

<div class={cn(ctx?.slots.header(), ctx?.classNames?.header, className)} {...restProps}>
	{@render children?.()}
</div>
