<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Popover as PopoverPrimitive } from 'bits-ui';

	let {
		class: className = '',
		children
	}: {
		class?: string;
		children?: Snippet;
	} = $props();
</script>

<PopoverPrimitive.Trigger>
	{#snippet child({ props })}
		<span {...props} class={className || 'inline-flex'}>
			{@render children?.()}
		</span>
	{/snippet}
</PopoverPrimitive.Trigger>
