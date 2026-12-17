<script module lang="ts">
	import { tv, type VariantProps } from '../../utils/tv.js';

	export const badgeVariants = tv({
		slots: {
			base: 'relative inline-flex shrink-0',
			badge: [
				'z-10 inline-flex items-center justify-center box-border rounded-full whitespace-nowrap select-none font-medium tabular-nums subpixel-antialiased leading-none',
				'data-[invisible=true]:scale-0 data-[invisible=true]:opacity-0',
				'transition-transform-colors-opacity'
			]
		},
		variants: {
			variant: {
				solid: {},
				flat: { badge: 'border' },
				faded: { badge: 'border border-divider/80 bg-default-100/95 backdrop-blur-sm' },
				bordered: { badge: 'border bg-content1/90 backdrop-blur-sm' },
				shadow: {}
			},
			color: {
				default: {},
				primary: {},
				secondary: {},
				success: {},
				warning: {},
				danger: {}
			},
			size: {
				sm: { badge: 'px-1.5 h-4 min-w-4 text-[10px] font-semibold' },
				md: { badge: 'px-1.5 h-5 min-w-5 text-[11px] font-semibold' },
				lg: { badge: 'px-2 h-6 min-w-6 text-tiny font-semibold' }
			},
			radius: {
				none: { badge: 'rounded-none' },
				sm: { badge: 'rounded-small' },
				md: { badge: 'rounded-medium' },
				lg: { badge: 'rounded-large' },
				full: { badge: 'rounded-full' }
			},
			placement: {
				'top-right': { badge: 'absolute top-0 right-0 translate-x-1/2 -translate-y-1/2' },
				'top-left': { badge: 'absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2' },
				'bottom-right': { badge: 'absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2' },
				'bottom-left': { badge: 'absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2' }
			},
			shape: {
				circle: {},
				rectangle: {}
			},
			isStandalone: {
				true: {
					badge: 'static translate-x-0 translate-y-0 px-2.5 h-6 text-tiny font-medium tracking-tight gap-1.5'
				},
				false: {
					badge: 'shadow-xs'
				}
			},
			isOneChar: {
				true: { badge: 'px-0' },
				false: {}
			},
			isDot: {
				true: { badge: 'p-0' },
				false: {}
			},
			showOutline: {
				true: { badge: 'ring-2 ring-background' },
				false: {}
			},
			disableAnimation: {
				true: { badge: 'transition-none' },
				false: {}
			}
		},
		compoundVariants: [
			// Solid
			{ variant: 'solid', color: 'default', class: { badge: 'bg-default text-default-foreground' } },
			{ variant: 'solid', color: 'primary', class: { badge: 'bg-primary text-primary-foreground' } },
			{ variant: 'solid', color: 'secondary', class: { badge: 'bg-secondary text-secondary-foreground' } },
			{ variant: 'solid', color: 'success', class: { badge: 'bg-success text-success-foreground' } },
			{ variant: 'solid', color: 'warning', class: { badge: 'bg-warning text-warning-foreground' } },
			{ variant: 'solid', color: 'danger', class: { badge: 'bg-danger text-danger-foreground' } },

			// Flat (Standalone: translucent tint; Overlay: opaque color-mix so underlying content never bleeds through)
			{ variant: 'flat', isStandalone: true, color: 'default', class: { badge: 'bg-default-100 border-divider/80 text-default-700' } },
			{ variant: 'flat', isStandalone: true, color: 'primary', class: { badge: 'bg-primary/12 border-primary/25 text-primary' } },
			{ variant: 'flat', isStandalone: true, color: 'secondary', class: { badge: 'bg-secondary/12 border-secondary/25 text-secondary' } },
			{ variant: 'flat', isStandalone: true, color: 'success', class: { badge: 'bg-success/12 border-success/25 text-success-700 dark:text-success' } },
			{ variant: 'flat', isStandalone: true, color: 'warning', class: { badge: 'bg-warning/15 border-warning/30 text-warning-700 dark:text-warning' } },
			{ variant: 'flat', isStandalone: true, color: 'danger', class: { badge: 'bg-danger/12 border-danger/25 text-danger' } },

			{ variant: 'flat', isStandalone: false, color: 'default', class: { badge: 'bg-default-100 border-divider text-default-700' } },
			{ variant: 'flat', isStandalone: false, color: 'primary', class: { badge: 'bg-[color-mix(in_srgb,var(--avelix-primary)_16%,var(--avelix-background))] border-primary/35 text-primary' } },
			{ variant: 'flat', isStandalone: false, color: 'secondary', class: { badge: 'bg-[color-mix(in_srgb,var(--avelix-secondary)_16%,var(--avelix-background))] border-secondary/35 text-secondary' } },
			{ variant: 'flat', isStandalone: false, color: 'success', class: { badge: 'bg-[color-mix(in_srgb,var(--avelix-success)_16%,var(--avelix-background))] border-success/35 text-success-700 dark:text-success' } },
			{ variant: 'flat', isStandalone: false, color: 'warning', class: { badge: 'bg-[color-mix(in_srgb,var(--avelix-warning)_18%,var(--avelix-background))] border-warning/40 text-warning-700 dark:text-warning' } },
			{ variant: 'flat', isStandalone: false, color: 'danger', class: { badge: 'bg-[color-mix(in_srgb,var(--avelix-danger)_16%,var(--avelix-background))] border-danger/35 text-danger' } },

			// Faded
			{ variant: 'faded', color: 'default', class: { badge: 'text-default-700' } },
			{ variant: 'faded', color: 'primary', class: { badge: 'text-primary' } },
			{ variant: 'faded', color: 'secondary', class: { badge: 'text-secondary' } },
			{ variant: 'faded', color: 'success', class: { badge: 'text-success-700 dark:text-success' } },
			{ variant: 'faded', color: 'warning', class: { badge: 'text-warning-700 dark:text-warning' } },
			{ variant: 'faded', color: 'danger', class: { badge: 'text-danger' } },

			// Bordered
			{ variant: 'bordered', color: 'default', class: { badge: 'border-default text-foreground' } },
			{ variant: 'bordered', color: 'primary', class: { badge: 'border-primary/60 text-primary' } },
			{ variant: 'bordered', color: 'secondary', class: { badge: 'border-secondary/60 text-secondary' } },
			{ variant: 'bordered', color: 'success', class: { badge: 'border-success/60 text-success-700 dark:text-success' } },
			{ variant: 'bordered', color: 'warning', class: { badge: 'border-warning/60 text-warning-700 dark:text-warning' } },
			{ variant: 'bordered', color: 'danger', class: { badge: 'border-danger/60 text-danger' } },

			// Shadow
			{ variant: 'shadow', color: 'default', class: { badge: 'bg-default text-default-foreground shadow-sm shadow-default/35' } },
			{ variant: 'shadow', color: 'primary', class: { badge: 'bg-primary text-primary-foreground shadow-sm shadow-primary/35' } },
			{ variant: 'shadow', color: 'secondary', class: { badge: 'bg-secondary text-secondary-foreground shadow-sm shadow-secondary/35' } },
			{ variant: 'shadow', color: 'success', class: { badge: 'bg-success text-success-foreground shadow-sm shadow-success/35' } },
			{ variant: 'shadow', color: 'warning', class: { badge: 'bg-warning text-warning-foreground shadow-sm shadow-warning/35' } },
			{ variant: 'shadow', color: 'danger', class: { badge: 'bg-danger text-danger-foreground shadow-sm shadow-danger/35' } },

			// Circle placement inset
			{ isStandalone: false, shape: 'circle', placement: 'top-right', class: { badge: 'top-[12%] right-[12%]' } },
			{ isStandalone: false, shape: 'circle', placement: 'top-left', class: { badge: 'top-[12%] left-[12%]' } },
			{ isStandalone: false, shape: 'circle', placement: 'bottom-right', class: { badge: 'bottom-[12%] right-[12%]' } },
			{ isStandalone: false, shape: 'circle', placement: 'bottom-left', class: { badge: 'bottom-[12%] left-[12%]' } },

			// One-char circles
			{ isStandalone: false, isOneChar: true, size: 'sm', class: { badge: 'w-4 h-4 min-w-4 min-h-4' } },
			{ isStandalone: false, isOneChar: true, size: 'md', class: { badge: 'w-5 h-5 min-w-5 min-h-5' } },
			{ isStandalone: false, isOneChar: true, size: 'lg', class: { badge: 'w-6 h-6 min-w-6 min-h-6' } },

			// Dot sizes
			{ isDot: true, size: 'sm', class: { badge: 'w-2 h-2 min-w-2 min-h-2' } },
			{ isDot: true, size: 'md', class: { badge: 'w-2.5 h-2.5 min-w-2.5 min-h-2.5' } },
			{ isDot: true, size: 'lg', class: { badge: 'w-3 h-3 min-w-3 min-h-3' } },

			// Standalone size overrides
			{ isStandalone: true, size: 'sm', class: { badge: 'h-5 px-2 text-[11px] font-medium' } },
			{ isStandalone: true, size: 'md', class: { badge: 'h-6 px-2.5 text-tiny font-medium' } },
			{ isStandalone: true, size: 'lg', class: { badge: 'h-7 px-3 text-small font-medium' } }
		],
		defaultVariants: {
			variant: 'solid',
			color: 'default',
			size: 'md',
			radius: 'full',
			placement: 'top-right',
			shape: 'rectangle',
			isStandalone: false,
			isOneChar: false,
			isDot: false,
			showOutline: true,
			disableAnimation: false
		}
	});

	export type BadgeVariantProps = VariantProps<typeof badgeVariants>;
	export type BadgeSlots = keyof ReturnType<typeof badgeVariants>;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	let {
		content,
		variant = 'solid',
		color = 'default',
		size = 'md',
		radius = 'full',
		placement = 'top-right',
		shape = 'rectangle',
		isOneChar,
		isDot = false,
		isInvisible = false,
		showOutline = true,
		disableAnimation = false,
		class: className = '',
		classNames,
		children,
		...restProps
	}: HTMLAttributes<HTMLElement> &
		BadgeVariantProps & {
			content?: string | number | Snippet;
			isInvisible?: boolean;
			classNames?: SlotsToClasses<BadgeSlots>;
			children?: Snippet;
		} = $props();

	const standalone = $derived(content === undefined && !isDot);
	const autoOneChar = $derived(
		isOneChar ??
			(typeof content === 'string' || typeof content === 'number'
				? String(content).length === 1
				: false)
	);

	const slots = $derived(
		badgeVariants({
			variant,
			color,
			size,
			radius,
			placement,
			shape,
			isStandalone: standalone,
			isOneChar: autoOneChar,
			isDot,
			showOutline: standalone ? false : showOutline,
			disableAnimation
		})
	);
</script>

{#if standalone}
	<span
		data-invisible={isInvisible ? 'true' : undefined}
		class={cn(slots.badge(), classNames?.badge, className)}
		{...restProps}
	>
		{@render children?.()}
	</span>
{:else}
	<div class={cn(slots.base(), classNames?.base, className)} {...restProps}>
		{@render children?.()}
		<span
			data-invisible={isInvisible ? 'true' : undefined}
			class={cn(slots.badge(), classNames?.badge)}
		>
			{#if !isDot && content !== undefined}
				{#if typeof content === 'function'}
					{@render content()}
				{:else}
					{content}
				{/if}
			{/if}
		</span>
	</div>
{/if}
