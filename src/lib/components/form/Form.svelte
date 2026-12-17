<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLFormAttributes } from 'svelte/elements';
	import { setFormContext } from './form-context.svelte.js';
	import { cn } from '../../utils/cn.js';

	let {
		validationErrors,
		validationBehavior = 'native',
		class: className = '',
		children,
		...restProps
	}: HTMLFormAttributes & {
		validationErrors?: Record<string, string | string[]>;
		validationBehavior?: 'native' | 'aria';
		children?: Snippet;
	} = $props();

	setFormContext({
		get validationErrors() {
			return validationErrors;
		}
	});
</script>

<form
	novalidate={validationBehavior === 'aria'}
	class={cn('flex flex-col gap-4 w-full', className)}
	{...restProps}
>
	{@render children?.()}
</form>
