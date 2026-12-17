<script lang="ts">
	import { getNavbarContext } from './navbar-context.svelte.js';
	import { cn } from '../../utils/cn.js';

	let {
		srOnlyText = 'Toggle navigation menu',
		class: className = ''
	}: {
		srOnlyText?: string;
		class?: string;
	} = $props();

	const ctx = getNavbarContext();
	const isOpen = $derived(ctx?.isMenuOpen ?? false);
</script>

<button
	type="button"
	aria-label={srOnlyText}
	aria-expanded={isOpen}
	data-open={isOpen ? 'true' : undefined}
	onclick={() => ctx?.toggleMenu()}
	class={cn(
		'group flex items-center justify-center w-6 h-full rounded-small tap-highlight-transparent outline-none cursor-pointer focus-visible:avelix-focus-ring',
		className
	)}
>
	<span class="sr-only">{srOnlyText}</span>
	<span
		aria-hidden="true"
		class={cn(
			'w-full h-full pointer-events-none flex flex-col items-center justify-center text-inherit',
			"before:content-[''] before:block before:h-px before:w-6 before:bg-current before:transition-transform before:duration-150 before:-translate-y-1 before:rotate-0",
			"after:content-[''] after:block after:h-px after:w-6 after:bg-current after:transition-transform after:duration-150 after:translate-y-1 after:rotate-0",
			'group-data-[open=true]:before:translate-y-px group-data-[open=true]:before:rotate-45',
			'group-data-[open=true]:after:translate-y-0 group-data-[open=true]:after:-rotate-45'
		)}
	></span>
</button>
