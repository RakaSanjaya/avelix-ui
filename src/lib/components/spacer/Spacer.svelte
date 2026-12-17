<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';

	let {
		x = 1,
		y = 1,
		isInline = false,
		class: className = '',
		style = '',
		...restProps
	}: HTMLAttributes<HTMLSpanElement> & {
		x?: number;
		y?: number;
		isInline?: boolean;
	} = $props();

	const computedStyle = $derived(
		`width: calc(${x} * var(--avelix-spacing-unit, 4px)); height: calc(${y} * var(--avelix-spacing-unit, 4px)); ${style ?? ''}`
	);
</script>

<span
	aria-hidden="true"
	class={cn('shrink-0', isInline ? 'inline-block' : 'block', className)}
	style={computedStyle}
	{...restProps}
></span>
