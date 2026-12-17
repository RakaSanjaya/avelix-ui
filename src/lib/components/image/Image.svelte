<script module lang="ts">
	import { tv, type VariantProps } from '../../utils/tv.js';

	export const imageVariants = tv({
		slots: {
			wrapper: 'relative shadow-black/5',
			zoomedWrapper: 'relative overflow-hidden rounded-inherit',
			img: 'relative z-10 opacity-0 shadow-black/5 data-[loaded=true]:opacity-100 shadow-none transition-transform-opacity duration-500 object-cover',
			blurredImg: [
				'absolute z-0 inset-0 w-full h-full object-cover filter blur-lg scale-105 saturate-150 opacity-30 translate-y-1',
				'pointer-events-none select-none'
			]
		},
		variants: {
			radius: {
				none: { wrapper: 'rounded-none', zoomedWrapper: 'rounded-none', img: 'rounded-none', blurredImg: 'rounded-none' },
				sm: { wrapper: 'rounded-small', zoomedWrapper: 'rounded-small', img: 'rounded-small', blurredImg: 'rounded-small' },
				md: { wrapper: 'rounded-medium', zoomedWrapper: 'rounded-medium', img: 'rounded-medium', blurredImg: 'rounded-medium' },
				lg: { wrapper: 'rounded-large', zoomedWrapper: 'rounded-large', img: 'rounded-large', blurredImg: 'rounded-large' },
				full: { wrapper: 'rounded-full', zoomedWrapper: 'rounded-full', img: 'rounded-full', blurredImg: 'rounded-full' }
			},
			shadow: {
				none: { wrapper: 'shadow-none', img: 'shadow-none' },
				sm: { wrapper: 'shadow-small', img: 'shadow-small' },
				md: { wrapper: 'shadow-medium', img: 'shadow-medium' },
				lg: { wrapper: 'shadow-large', img: 'shadow-large' }
			},
			isZoomed: {
				true: { img: 'hover:scale-125' },
				false: {}
			},
			showSkeleton: {
				true: {
					wrapper:
						"bg-content3 before:content-[''] before:absolute before:inset-0 before:-translate-x-full before:animate-[avelix-skeleton-shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-content4/70 before:to-transparent overflow-hidden"
				},
				false: {}
			}
		},
		defaultVariants: {
			radius: 'lg',
			shadow: 'none',
			isZoomed: false,
			showSkeleton: true
		}
	});

	export type ImageVariantProps = VariantProps<typeof imageVariants>;
	export type ImageSlots = keyof ReturnType<typeof imageVariants>;
</script>

<script lang="ts">
	import type { HTMLImgAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	let {
		src,
		alt = '',
		fallbackSrc,
		width,
		height,
		radius = 'lg',
		shadow = 'none',
		isBlurred = false,
		isZoomed = false,
		disableSkeleton = false,
		class: className = '',
		classNames,
		...restProps
	}: HTMLImgAttributes &
		ImageVariantProps & {
			fallbackSrc?: string;
			isBlurred?: boolean;
			disableSkeleton?: boolean;
			classNames?: SlotsToClasses<ImageSlots>;
		} = $props();

	let loaded = $state(false);
	let currentSrc = $state<string | null | undefined>(undefined);

	$effect(() => {
		currentSrc = src;
		loaded = false;
	});

	const slots = $derived(
		imageVariants({
			radius,
			shadow,
			isZoomed,
			showSkeleton: !disableSkeleton && !loaded
		})
	);
</script>

<div
	class={cn(slots.wrapper(), classNames?.wrapper)}
	style={width ? `max-width: ${typeof width === 'number' ? `${width}px` : width}` : undefined}
>
	<div class={cn(slots.zoomedWrapper(), classNames?.zoomedWrapper)}>
		<img
			src={currentSrc ?? src}
			{alt}
			{width}
			{height}
			data-loaded={loaded ? 'true' : undefined}
			onload={() => (loaded = true)}
			onerror={() => {
				if (fallbackSrc && currentSrc !== fallbackSrc) {
					currentSrc = fallbackSrc;
				}
				loaded = true;
			}}
			class={cn(slots.img(), classNames?.img, className)}
			{...restProps}
		/>
	</div>
	{#if isBlurred && (currentSrc ?? src)}
		<img
			aria-hidden="true"
			src={currentSrc ?? src}
			alt=""
			class={cn(slots.blurredImg(), classNames?.blurredImg)}
		/>
	{/if}
</div>
