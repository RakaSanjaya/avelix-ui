<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { tv } from '../../utils/tv.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIOrientation } from '../../types/shared.js';

	const scrollShadowVariants = tv({
		base: '',
		variants: {
			orientation: {
				vertical: [
					'overflow-y-auto',
					'data-[top-scroll=true]:[mask-image:linear-gradient(0deg,#000_calc(100%_-_var(--scroll-shadow-size)),transparent)]',
					'data-[bottom-scroll=true]:[mask-image:linear-gradient(180deg,#000_calc(100%_-_var(--scroll-shadow-size)),transparent)]',
					'data-[top-bottom-scroll=true]:[mask-image:linear-gradient(#000,#000,transparent_0,#000_var(--scroll-shadow-size),#000_calc(100%_-_var(--scroll-shadow-size)),transparent)]'
				],
				horizontal: [
					'overflow-x-auto',
					'data-[left-scroll=true]:[mask-image:linear-gradient(270deg,#000_calc(100%_-_var(--scroll-shadow-size)),transparent)]',
					'data-[right-scroll=true]:[mask-image:linear-gradient(90deg,#000_calc(100%_-_var(--scroll-shadow-size)),transparent)]',
					'data-[left-right-scroll=true]:[mask-image:linear-gradient(to_right,#000,#000,transparent_0,#000_var(--scroll-shadow-size),#000_calc(100%_-_var(--scroll-shadow-size)),transparent)]'
				]
			},
			hideScrollBar: {
				true: 'scrollbar-hide',
				false: ''
			}
		},
		defaultVariants: {
			orientation: 'vertical',
			hideScrollBar: false
		}
	});

	let {
		orientation = 'vertical',
		size = 40,
		offset = 0,
		visibility = 'auto',
		hideScrollBar = false,
		isEnabled = true,
		class: className = '',
		style = '',
		children,
		...restProps
	}: HTMLAttributes<HTMLDivElement> & {
		orientation?: AvelixUIOrientation;
		size?: number;
		offset?: number;
		visibility?: 'auto' | 'top' | 'bottom' | 'left' | 'right' | 'both' | 'none';
		hideScrollBar?: boolean;
		isEnabled?: boolean;
		children?: Snippet;
	} = $props();

	let el: HTMLDivElement | undefined = $state();
	let topScroll = $state(false);
	let bottomScroll = $state(false);
	let leftScroll = $state(false);
	let rightScroll = $state(false);

	function updateScrollState() {
		if (!el || !isEnabled || visibility === 'none') {
			topScroll = bottomScroll = leftScroll = rightScroll = false;
			return;
		}
		if (visibility !== 'auto') {
			topScroll = visibility === 'top' || visibility === 'both';
			bottomScroll = visibility === 'bottom' || visibility === 'both';
			leftScroll = visibility === 'left' || visibility === 'both';
			rightScroll = visibility === 'right' || visibility === 'both';
			return;
		}

		if (orientation === 'vertical') {
			const hasScroll = el.scrollHeight > el.clientHeight + offset;
			topScroll = hasScroll && el.scrollTop > offset;
			bottomScroll = hasScroll && el.scrollTop + el.clientHeight < el.scrollHeight - offset;
		} else {
			const hasScroll = el.scrollWidth > el.clientWidth + offset;
			leftScroll = hasScroll && el.scrollLeft > offset;
			rightScroll = hasScroll && el.scrollLeft + el.clientWidth < el.scrollWidth - offset;
		}
	}

	$effect(() => {
		if (!el) return;
		untrack(updateScrollState);
		const ro = new ResizeObserver(updateScrollState);
		ro.observe(el);
		return () => ro.disconnect();
	});

	const topBottom = $derived(topScroll && bottomScroll);
	const leftRight = $derived(leftScroll && rightScroll);
</script>

<div
	bind:this={el}
	onscroll={updateScrollState}
	data-orientation={orientation}
	data-top-scroll={topScroll && !topBottom ? 'true' : undefined}
	data-bottom-scroll={bottomScroll && !topBottom ? 'true' : undefined}
	data-top-bottom-scroll={topBottom ? 'true' : undefined}
	data-left-scroll={leftScroll && !leftRight ? 'true' : undefined}
	data-right-scroll={rightScroll && !leftRight ? 'true' : undefined}
	data-left-right-scroll={leftRight ? 'true' : undefined}
	class={cn(scrollShadowVariants({ orientation, hideScrollBar }), className)}
	style={`--scroll-shadow-size: ${size}px; ${style ?? ''}`}
	{...restProps}
>
	{@render children?.()}
</div>
