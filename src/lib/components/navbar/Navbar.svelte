<script module lang="ts">
	import { tv, type VariantProps } from '../../utils/tv.js';

	export const navbarVariants = tv({
		slots: {
			base: [
				'flex z-40 w-full h-auto items-center justify-center',
				'data-[menu-open=true]:border-none transition-transform duration-300 ease-avelix'
			],
			wrapper: 'z-40 flex px-4 sm:px-6 gap-4 w-full flex-row relative flex-nowrap items-center justify-between'
		},
		variants: {
			position: {
				static: { base: 'static' },
				sticky: { base: 'sticky top-0 inset-x-0' }
			},
			maxWidth: {
				sm: { wrapper: 'max-w-[640px]' },
				md: { wrapper: 'max-w-[768px]' },
				lg: { wrapper: 'max-w-[1024px]' },
				xl: { wrapper: 'max-w-[1280px]' },
				'2xl': { wrapper: 'max-w-[1536px]' },
				full: { wrapper: 'max-w-full' }
			},
			isBordered: {
				true: { base: 'border-b border-divider/60' },
				false: {}
			},
			isBlurred: {
				true: {
					base: 'backdrop-blur-xl backdrop-saturate-150 bg-background/75'
				},
				false: {
					base: 'bg-background'
				}
			}
		},
		defaultVariants: {
			position: 'sticky',
			maxWidth: 'lg',
			isBordered: false,
			isBlurred: true
		}
	});

	export type NavbarVariantProps = VariantProps<typeof navbarVariants>;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { setNavbarContext } from './navbar-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	let {
		isMenuOpen = $bindable(false),
		position = 'sticky',
		maxWidth = 'lg',
		height = '4rem',
		isBordered = false,
		isBlurred = true,
		shouldHideOnScroll = false,
		onMenuOpenChange,
		class: className = '',
		classNames,
		children,
		...restProps
	}: HTMLAttributes<HTMLElement> &
		NavbarVariantProps & {
			isMenuOpen?: boolean;
			height?: string;
			shouldHideOnScroll?: boolean;
			onMenuOpenChange?: (open: boolean) => void;
			classNames?: SlotsToClasses<'base' | 'wrapper'>;
			children?: Snippet;
		} = $props();

	let isHidden = $state(false);
	let lastScrollY = 0;

	$effect(() => {
		if (!shouldHideOnScroll || typeof window === 'undefined') return;
		function onScroll() {
			const currentY = window.scrollY;
			if (currentY > lastScrollY && currentY > 64 && !isMenuOpen) {
				isHidden = true;
			} else {
				isHidden = false;
			}
			lastScrollY = currentY;
		}
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	setNavbarContext({
		get isMenuOpen() {
			return isMenuOpen;
		},
		toggleMenu() {
			isMenuOpen = !isMenuOpen;
			onMenuOpenChange?.(isMenuOpen);
		},
		setMenuOpen(open: boolean) {
			isMenuOpen = open;
			onMenuOpenChange?.(open);
		},
		get height() {
			return height;
		}
	});

	const slots = $derived(navbarVariants({ position, maxWidth, isBordered, isBlurred }));
</script>

<nav
	data-menu-open={isMenuOpen ? 'true' : undefined}
	style={`--navbar-height: ${height}; transform: translateY(${isHidden ? '-100%' : '0'});`}
	class={cn(slots.base(), classNames?.base, className)}
	{...restProps}
>
	<header
		class={cn(slots.wrapper(), classNames?.wrapper)}
		style={`height: ${height};`}
	>
		{@render children?.()}
	</header>
</nav>
