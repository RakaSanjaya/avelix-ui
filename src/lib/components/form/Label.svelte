<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLLabelAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';

	let {
		isRequired = false,
		class: className = '',
		children,
		...restProps
	}: HTMLLabelAttributes & { isRequired?: boolean; children?: Snippet } = $props();
</script>

<label
	class={cn(
		'block text-small font-medium text-foreground',
		isRequired && "after:content-['*'] after:text-danger after:ms-0.5",
		className
	)}
	{...restProps}
>
	{@render children?.()}
</label>
