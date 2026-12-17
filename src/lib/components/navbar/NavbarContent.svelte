<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';

	let {
		justify = 'start',
		class: className = '',
		children,
		...restProps
	}: HTMLAttributes<HTMLUListElement> & {
		justify?: 'start' | 'center' | 'end';
		children?: Snippet;
	} = $props();

	const justifyClass = $derived(
		justify === 'center'
			? 'justify-center'
			: justify === 'end'
				? 'justify-end'
				: 'justify-start'
	);
</script>

<ul
	class={cn('flex gap-4 h-full flex-row flex-nowrap items-center basis-0 flex-grow', justifyClass, className)}
	{...restProps}
>
	{@render children?.()}
</ul>
