<script module lang="ts">
	import { tv, type VariantProps } from '../../utils/tv.js';

	export const codeVariants = tv({
		base: 'px-1.5 py-0.5 h-fit font-mono font-medium inline-block whitespace-nowrap border',
		variants: {
			color: {
				default: 'bg-default-100 border-divider text-default-700',
				primary: 'bg-primary/12 border-primary/25 text-primary',
				secondary: 'bg-secondary/12 border-secondary/25 text-secondary',
				success: 'bg-success/12 border-success/25 text-success-700 dark:text-success',
				warning: 'bg-warning/15 border-warning/30 text-warning-700 dark:text-warning',
				danger: 'bg-danger/12 border-danger/25 text-danger'
			},
			size: {
				sm: 'text-tiny',
				md: 'text-small',
				lg: 'text-medium'
			},
			radius: {
				none: 'rounded-none',
				sm: 'rounded-small',
				md: 'rounded-medium',
				lg: 'rounded-large',
				full: 'rounded-full'
			}
		},
		defaultVariants: {
			color: 'default',
			size: 'sm',
			radius: 'sm'
		}
	});

	export type CodeVariantProps = VariantProps<typeof codeVariants>;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';

	let {
		color = 'default',
		size = 'sm',
		radius = 'sm',
		class: className = '',
		children,
		...restProps
	}: HTMLAttributes<HTMLElement> &
		CodeVariantProps & {
			children?: Snippet;
		} = $props();
</script>

<code class={cn(codeVariants({ color, size, radius }), className)} {...restProps}>
	{@render children?.()}
</code>
