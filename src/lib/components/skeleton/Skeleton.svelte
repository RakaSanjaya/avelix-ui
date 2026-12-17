<script module lang="ts">
	import { tv } from '../../utils/tv.js';

	export const skeletonVariants = tv({
		slots: {
			base: [
				'group relative overflow-hidden bg-content3 dark:bg-content2',
				'pointer-events-none',
				"before:opacity-100 before:absolute before:inset-0 before:-translate-x-full before:animate-[avelix-skeleton-shimmer_2s_infinite] before:border-t before:border-content4/30 before:bg-gradient-to-r before:from-transparent before:via-content4/70 dark:before:via-default-700/20 before:to-transparent",
				'after:opacity-100 after:absolute after:inset-0 after:-z-10 after:bg-content3 dark:after:bg-content2',
				'data-[loaded=true]:pointer-events-auto data-[loaded=true]:overflow-visible data-[loaded=true]:bg-transparent data-[loaded=true]:before:opacity-0 data-[loaded=true]:before:animate-none data-[loaded=true]:after:opacity-0',
				'transition-[background-color] duration-300'
			],
			content: 'opacity-0 group-data-[loaded=true]:opacity-100 transition-opacity duration-300'
		},
		variants: {
			radius: {
				none: { base: 'rounded-none' },
				sm: { base: 'rounded-small' },
				md: { base: 'rounded-medium' },
				lg: { base: 'rounded-large' },
				full: { base: 'rounded-full' }
			},
			disableAnimation: {
				true: {
					base: 'before:animate-none transition-none',
					content: 'transition-none'
				},
				false: {}
			}
		},
		defaultVariants: {
			radius: 'none',
			disableAnimation: false
		}
	});

	export type SkeletonSlots = keyof ReturnType<typeof skeletonVariants>;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIRadius, SlotsToClasses } from '../../types/shared.js';

	let {
		isLoaded = false,
		radius = 'none',
		disableAnimation = false,
		class: className = '',
		classNames,
		children,
		...restProps
	}: HTMLAttributes<HTMLDivElement> & {
		isLoaded?: boolean;
		radius?: AvelixUIRadius;
		disableAnimation?: boolean;
		classNames?: SlotsToClasses<SkeletonSlots>;
		children?: Snippet;
	} = $props();

	const slots = $derived(skeletonVariants({ radius, disableAnimation }));
</script>

<div
	data-loaded={isLoaded ? 'true' : undefined}
	class={cn(slots.base(), classNames?.base, className)}
	{...restProps}
>
	<div class={cn(slots.content(), classNames?.content)}>
		{@render children?.()}
	</div>
</div>
