<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLLiAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';

	let {
		isActive = false,
		class: className = '',
		children,
		...restProps
	}: HTMLLiAttributes & {
		isActive?: boolean;
		children?: Snippet;
	} = $props();
</script>

<li
	data-active={isActive ? 'true' : undefined}
	class={cn(
		'text-medium whitespace-nowrap box-border list-none data-[active=true]:font-semibold',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</li>
