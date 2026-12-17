<script module lang="ts">
	import { tv, type VariantProps } from '../../utils/tv.js';

	export const breadcrumbsVariants = tv({
		slots: {
			base: '',
			list: 'flex flex-wrap list-none rounded-small items-center',
			ellipsis: 'inline-flex items-center text-medium text-default-500 cursor-pointer px-1',
			separator: 'px-1 text-default-400'
		},
		variants: {
			variant: {
				solid: { list: 'bg-default-100 px-2.5 py-1.5' },
				bordered: { list: 'border-medium border-default-200 px-2.5 py-1' },
				light: {}
			},
			radius: {
				none: { list: 'rounded-none' },
				sm: { list: 'rounded-small' },
				md: { list: 'rounded-medium' },
				lg: { list: 'rounded-large' },
				full: { list: 'rounded-full' }
			},
			size: {
				sm: { list: 'text-tiny' },
				md: { list: 'text-small' },
				lg: { list: 'text-medium' }
			}
		},
		defaultVariants: {
			variant: 'light',
			radius: 'sm',
			size: 'md'
		}
	});

	export type BreadcrumbsVariantProps = VariantProps<typeof breadcrumbsVariants>;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { setBreadcrumbsContext } from './breadcrumbs-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor, SlotsToClasses } from '../../types/shared.js';

	let {
		variant = 'light',
		color = 'foreground',
		size = 'md',
		radius = 'sm',
		underline = 'none',
		separator = '/',
		isDisabled = false,
		class: className = '',
		classNames,
		children,
		...restProps
	}: HTMLAttributes<HTMLElement> &
		BreadcrumbsVariantProps & {
			color?: AvelixUIColor | 'foreground';
			underline?: 'none' | 'active' | 'hover' | 'always' | 'focus';
			separator?: string;
			isDisabled?: boolean;
			classNames?: SlotsToClasses<'base' | 'list' | 'ellipsis' | 'separator'>;
			children?: Snippet;
		} = $props();

	setBreadcrumbsContext({
		get size() {
			return size ?? 'md';
		},
		get color() {
			return color;
		},
		get underline() {
			return underline;
		},
		get isDisabled() {
			return isDisabled;
		},
		get separator() {
			return separator;
		}
	});

	const slots = $derived(breadcrumbsVariants({ variant, radius, size }));
</script>

<nav aria-label="Breadcrumbs" class={cn(slots.base(), classNames?.base, className)} {...restProps}>
	<ol class={cn(slots.list(), classNames?.list)}>
		{@render children?.()}
	</ol>
</nav>
