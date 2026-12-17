<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getNavbarContext } from './navbar-context.svelte.js';
	import { cn } from '../../utils/cn.js';

	let {
		class: className = '',
		children
	}: {
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getNavbarContext();
</script>

{#if ctx?.isMenuOpen}
	<ul
		class={cn(
			'z-30 px-6 pt-4 pb-6 fixed inset-x-0 bottom-0 flex flex-col gap-2 overflow-y-auto backdrop-blur-xl backdrop-saturate-150 bg-background/80',
			className
		)}
		style={`top: ${ctx.height};`}
	>
		{@render children?.()}
	</ul>
{/if}
