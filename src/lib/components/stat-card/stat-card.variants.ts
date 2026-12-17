import { tv, type VariantProps } from '../../utils/tv.js';

export const statCardVariants = tv({
	slots: {
		base: 'group relative flex flex-col gap-3 rounded-large border border-divider/60 bg-content1 p-4',
		header: 'flex items-start justify-between gap-3',
		labelWrap: 'flex min-w-0 items-center gap-1.5',
		label: 'truncate text-tiny font-medium text-default-500',
		icon: 'inline-flex size-8 shrink-0 items-center justify-center rounded-medium border border-divider/50 bg-default-100/80 text-default-600',
		valueWrap: 'min-w-0 space-y-1',
		value: 'truncate text-2xl font-bold tracking-tight text-foreground tabular-nums',
		trend: 'flex flex-wrap items-center gap-1.5',
		subtitle: 'text-tiny text-default-400',
		previous: 'text-tiny text-default-400',
		tooltipButton:
			'inline-flex size-4 shrink-0 cursor-help items-center justify-center rounded-full bg-default-100 text-default-400 opacity-70 transition-all hover:bg-primary/15 hover:text-primary focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 group-hover:opacity-100',
		progress: 'pt-0.5',
		footer: 'border-t border-divider/50 pt-3',
		mini: 'flex min-w-0 flex-1 items-center gap-2.5',
		ring: 'flex items-center justify-between gap-3'
	},
	variants: {
		variant: {
			default: {},
			compact: {
				base: 'gap-2 p-3',
				value: 'text-xl'
			},
			icon: {
				icon: 'size-10 rounded-large border-0 bg-primary/12 text-primary'
			},
			progress: {},
			comparison: {},
			gradient: {
				base: 'border-transparent bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground',
				label: 'text-primary-foreground/75',
				value: 'text-primary-foreground',
				subtitle: 'text-primary-foreground/70',
				previous: 'text-primary-foreground/70',
				icon: 'border-0 bg-white/15 text-primary-foreground',
				tooltipButton:
					'inline-flex size-4 shrink-0 cursor-help items-center justify-center rounded-full bg-white/15 text-primary-foreground opacity-80 transition-all hover:bg-white/25 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 group-hover:opacity-100'
			},
			mini: {
				base: 'gap-1 p-3',
				label: 'text-[11px] text-default-400',
				value: 'text-lg'
			},
			ring: {}
		}
	},
	defaultVariants: {
		variant: 'default'
	}
});

export type StatCardVariantProps = VariantProps<typeof statCardVariants>;
export type StatCardVariant = NonNullable<StatCardVariantProps['variant']>;
export type StatCardSlots = keyof ReturnType<typeof statCardVariants>;
