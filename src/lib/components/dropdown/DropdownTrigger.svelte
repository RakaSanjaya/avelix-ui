<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DropdownMenu as DropdownPrimitive } from 'bits-ui';
	import { cn } from '../../utils/cn.js';

	let {
		class: className = '',
		ariaLabel,
		interactive = false,
		onclick,
		children
	}: {
		class?: string;
		ariaLabel?: string;
		interactive?: boolean;
		onclick?: (event: MouseEvent) => void;
		children?: Snippet;
	} = $props();

	function handleClick(event: MouseEvent, originalOnClick?: (event: MouseEvent) => void) {
		event.stopPropagation();
		originalOnClick?.(event);
		onclick?.(event);
	}
</script>

{#snippet triggerContent()}
	{@render children?.()}
{/snippet}

<DropdownPrimitive.Trigger>
	{#snippet child({ props })}
		{#if interactive}
			<span
				{...props}
				role="button"
				tabindex="0"
				aria-label={ariaLabel}
				class={cn('inline-flex', className)}
				onclick={(event) =>
					handleClick(event, (props as { onclick?: (event: MouseEvent) => void }).onclick)}
			>
				{@render triggerContent()}
			</span>
		{:else}
			<span
				{...props}
				aria-label={ariaLabel}
				class={cn('inline-flex', className)}
				onclick={(event) =>
					handleClick(event, (props as { onclick?: (event: MouseEvent) => void }).onclick)}
			>
				{@render triggerContent()}
			</span>
		{/if}
	{/snippet}
</DropdownPrimitive.Trigger>
