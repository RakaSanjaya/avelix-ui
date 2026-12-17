<script lang="ts">
	import { Separator } from 'bits-ui';
	import { tv } from '../../utils/tv.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIOrientation } from '../../types/shared.js';

	const dividerVariants = tv({
		base: 'shrink-0 bg-divider border-none',
		variants: {
			orientation: {
				horizontal: 'w-full h-[var(--avelix-divider-weight,1px)]',
				vertical: 'h-full w-[var(--avelix-divider-weight,1px)]'
			}
		},
		defaultVariants: {
			orientation: 'horizontal'
		}
	});

	let {
		orientation = 'horizontal',
		class: className = '',
		...restProps
	}: {
		orientation?: AvelixUIOrientation;
		class?: string;
		[key: string]: unknown;
	} = $props();
</script>

<Separator.Root
	{orientation}
	class={cn(dividerVariants({ orientation }), className)}
	{...restProps}
/>
