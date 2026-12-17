<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLFieldsetAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';

	let {
		class: className = '',
		children,
		...restProps
	}: HTMLFieldsetAttributes & { children?: Snippet } = $props();
</script>

<fieldset class={cn('flex flex-col gap-3 border-none p-0 m-0', className)} {...restProps}>
	{@render children?.()}
</fieldset>
