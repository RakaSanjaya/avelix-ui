<script module lang="ts">
	import { tv, type VariantProps } from '../../utils/tv.js';

	export const surfaceVariants = tv({
		base: 'rounded-large text-foreground transition-colors',
		variants: {
			variant: {
				default: 'bg-content1 border border-divider/60',
				secondary: 'bg-content2',
				tertiary: 'bg-content3',
				transparent: 'bg-transparent'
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
			variant: 'default',
			radius: 'lg'
		}
	});

	export type SurfaceVariantProps = VariantProps<typeof surfaceVariants>;
	export type SurfaceVariant = VariantProps<typeof surfaceVariants>['variant'];
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';

	let {
		variant = 'default',
		radius = 'lg',
		class: className = '',
		children,
		...restProps
	}: HTMLAttributes<HTMLDivElement> &
		SurfaceVariantProps & {
			children?: Snippet;
		} = $props();
</script>

<div class={cn(surfaceVariants({ variant, radius }), className)} {...restProps}>
	{@render children?.()}
</div>
