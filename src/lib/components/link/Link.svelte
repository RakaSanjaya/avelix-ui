<script module lang="ts">
	import { tv, type VariantProps } from '../../utils/tv.js';

	export const linkVariants = tv({
		base: [
			'relative inline-flex items-center outline-none tap-highlight-transparent',
			'focus-visible:avelix-focus-ring rounded-sm',
			'transition-opacity'
		],
		variants: {
			size: {
				sm: 'text-small',
				md: 'text-medium',
				lg: 'text-large'
			},
			color: {
				foreground: 'text-foreground',
				primary: 'text-primary',
				secondary: 'text-secondary',
				success: 'text-success',
				warning: 'text-warning',
				danger: 'text-danger'
			},
			underline: {
				none: 'no-underline',
				hover: 'hover:underline',
				always: 'underline',
				active: 'active:underline',
				focus: 'focus:underline'
			},
			isBlock: {
				true: [
					'px-2 py-1 hover:after:opacity-100',
					"after:content-[''] after:inset-0 after:opacity-0 after:w-full after:h-full after:rounded-xl after:transition-opacity after:absolute after:-z-10"
				],
				false: 'hover:opacity-80 active:opacity-disabled'
			},
			isDisabled: {
				true: 'opacity-disabled cursor-default pointer-events-none',
				false: ''
			}
		},
		compoundVariants: [
			{ isBlock: true, color: 'foreground', class: 'after:bg-foreground/10' },
			{ isBlock: true, color: 'primary', class: 'after:bg-primary/20' },
			{ isBlock: true, color: 'secondary', class: 'after:bg-secondary/20' },
			{ isBlock: true, color: 'success', class: 'after:bg-success/20' },
			{ isBlock: true, color: 'warning', class: 'after:bg-warning/20' },
			{ isBlock: true, color: 'danger', class: 'after:bg-danger/20' },
			{ underline: ['hover', 'always', 'active', 'focus'], class: 'underline-offset-4' }
		],
		defaultVariants: {
			color: 'primary',
			size: 'md',
			underline: 'none',
			isBlock: false,
			isDisabled: false
		}
	});

	export type LinkVariantProps = VariantProps<typeof linkVariants>;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		href = '#',
		color = 'primary',
		size = 'md',
		underline = 'none',
		isExternal = false,
		showAnchorIcon = false,
		isBlock = false,
		isDisabled = false,
		anchorIcon,
		class: className = '',
		children,
		...restProps
	}: HTMLAnchorAttributes &
		LinkVariantProps & {
			isExternal?: boolean;
			showAnchorIcon?: boolean;
			anchorIcon?: Snippet;
			children?: Snippet;
		} = $props();
</script>

<a
	href={isDisabled ? undefined : href}
	target={isExternal ? '_blank' : restProps.target}
	rel={isExternal ? 'noopener noreferrer' : restProps.rel}
	aria-disabled={isDisabled ? 'true' : undefined}
	tabindex={isDisabled ? -1 : restProps.tabindex}
	class={cn(linkVariants({ color, size, underline, isBlock, isDisabled }), className)}
	{...restProps}
>
	{@render children?.()}
	{#if showAnchorIcon}
		{#if anchorIcon}
			{@render anchorIcon()}
		{:else}
			<Icon name="external" class="ms-1 inline-block size-3.5 shrink-0" />
		{/if}
	{/if}
</a>
