import { tv, type VariantProps } from '../../utils/tv.js';

const colors = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as const;

const solidSelectedBg: Record<(typeof colors)[number], string> = {
	default:
		'hover:bg-foreground hover:text-background data-[highlighted]:bg-foreground data-[highlighted]:text-background data-[selected=true]:bg-foreground data-[selected=true]:text-background',
	primary:
		'hover:bg-primary hover:text-primary-foreground data-[highlighted]:bg-primary data-[highlighted]:text-primary-foreground data-[selected=true]:bg-primary data-[selected=true]:text-primary-foreground',
	secondary:
		'hover:bg-secondary hover:text-secondary-foreground data-[highlighted]:bg-secondary data-[highlighted]:text-secondary-foreground data-[selected=true]:bg-secondary data-[selected=true]:text-secondary-foreground',
	success:
		'hover:bg-success hover:text-success-foreground data-[highlighted]:bg-success data-[highlighted]:text-success-foreground data-[selected=true]:bg-success data-[selected=true]:text-success-foreground',
	warning:
		'hover:bg-warning hover:text-warning-foreground data-[highlighted]:bg-warning data-[highlighted]:text-warning-foreground data-[selected=true]:bg-warning data-[selected=true]:text-warning-foreground',
	danger:
		'hover:bg-danger hover:text-danger-foreground data-[highlighted]:bg-danger data-[highlighted]:text-danger-foreground data-[selected=true]:bg-danger data-[selected=true]:text-danger-foreground'
};

const flatHighlightBg: Record<(typeof colors)[number], string> = {
	default:
		'hover:bg-default-100 hover:text-foreground data-[highlighted]:bg-default-100 data-[highlighted]:text-foreground data-[selected=true]:bg-default-100 data-[selected=true]:text-foreground',
	primary:
		'hover:bg-primary/14 hover:text-primary data-[highlighted]:bg-primary/14 data-[highlighted]:text-primary data-[selected=true]:bg-primary/14 data-[selected=true]:text-primary',
	secondary:
		'hover:bg-secondary/14 hover:text-secondary data-[highlighted]:bg-secondary/14 data-[highlighted]:text-secondary data-[selected=true]:bg-secondary/14 data-[selected=true]:text-secondary',
	success:
		'hover:bg-success/14 hover:text-success-700 dark:hover:text-success data-[highlighted]:bg-success/14 data-[highlighted]:text-success-700 dark:data-[highlighted]:text-success data-[selected=true]:bg-success/14 data-[selected=true]:text-success-700 dark:data-[selected=true]:text-success',
	warning:
		'hover:bg-warning/16 hover:text-warning-700 dark:hover:text-warning data-[highlighted]:bg-warning/16 data-[highlighted]:text-warning-700 dark:data-[highlighted]:text-warning data-[selected=true]:bg-warning/16 data-[selected=true]:text-warning-700 dark:data-[selected=true]:text-warning',
	danger:
		'hover:bg-danger/14 hover:text-danger data-[highlighted]:bg-danger/14 data-[highlighted]:text-danger data-[selected=true]:bg-danger/14 data-[selected=true]:text-danger'
};

const borderedHighlight: Record<(typeof colors)[number], string> = {
	default:
		'hover:border-default-400 hover:bg-default-100/40 data-[highlighted]:border-default-400 data-[selected=true]:border-foreground data-[selected=true]:bg-default-100/50',
	primary:
		'hover:border-primary hover:text-primary data-[highlighted]:border-primary data-[highlighted]:text-primary data-[selected=true]:border-primary data-[selected=true]:text-primary data-[selected=true]:bg-primary/5',
	secondary:
		'hover:border-secondary hover:text-secondary data-[highlighted]:border-secondary data-[highlighted]:text-secondary data-[selected=true]:border-secondary data-[selected=true]:text-secondary data-[selected=true]:bg-secondary/5',
	success:
		'hover:border-success hover:text-success-700 dark:hover:text-success data-[highlighted]:border-success data-[selected=true]:border-success data-[selected=true]:text-success-700 dark:data-[selected=true]:text-success data-[selected=true]:bg-success/5',
	warning:
		'hover:border-warning hover:text-warning-700 dark:hover:text-warning data-[highlighted]:border-warning data-[selected=true]:border-warning data-[selected=true]:text-warning-700 dark:data-[selected=true]:text-warning data-[selected=true]:bg-warning/5',
	danger:
		'hover:border-danger hover:text-danger data-[highlighted]:border-danger data-[highlighted]:text-danger data-[selected=true]:border-danger data-[selected=true]:text-danger data-[selected=true]:bg-danger/5'
};

const fadedHighlight: Record<(typeof colors)[number], string> = {
	default:
		'hover:bg-default-100 hover:border-divider/80 data-[highlighted]:bg-default-100 data-[highlighted]:border-divider/80 data-[selected=true]:bg-default-100 data-[selected=true]:border-divider',
	primary:
		'hover:bg-default-100 hover:border-divider/80 hover:text-primary data-[highlighted]:bg-default-100 data-[highlighted]:text-primary data-[selected=true]:bg-default-100 data-[selected=true]:border-primary/40 data-[selected=true]:text-primary',
	secondary:
		'hover:bg-default-100 hover:border-divider/80 hover:text-secondary data-[highlighted]:bg-default-100 data-[highlighted]:text-secondary data-[selected=true]:bg-default-100 data-[selected=true]:border-secondary/40 data-[selected=true]:text-secondary',
	success:
		'hover:bg-default-100 hover:border-divider/80 hover:text-success-700 dark:hover:text-success data-[selected=true]:bg-default-100 data-[selected=true]:border-success/40 data-[selected=true]:text-success-700 dark:data-[selected=true]:text-success',
	warning:
		'hover:bg-default-100 hover:border-divider/80 hover:text-warning-700 dark:hover:text-warning data-[selected=true]:bg-default-100 data-[selected=true]:border-warning/40 data-[selected=true]:text-warning-700 dark:data-[selected=true]:text-warning',
	danger:
		'hover:bg-default-100 hover:border-divider/80 hover:text-danger data-[highlighted]:bg-default-100 data-[highlighted]:text-danger data-[selected=true]:bg-default-100 data-[selected=true]:border-danger/40 data-[selected=true]:text-danger'
};

const lightHighlight: Record<(typeof colors)[number], string> = {
	default: 'hover:text-foreground data-[highlighted]:text-foreground data-[selected=true]:text-foreground data-[selected=true]:font-semibold',
	primary: 'hover:text-primary data-[highlighted]:text-primary data-[selected=true]:text-primary data-[selected=true]:font-semibold',
	secondary: 'hover:text-secondary data-[highlighted]:text-secondary data-[selected=true]:text-secondary data-[selected=true]:font-semibold',
	success: 'hover:text-success data-[highlighted]:text-success data-[selected=true]:text-success data-[selected=true]:font-semibold',
	warning: 'hover:text-warning-700 dark:hover:text-warning data-[highlighted]:text-warning-700 dark:data-[highlighted]:text-warning data-[selected=true]:text-warning-700 dark:data-[selected=true]:text-warning data-[selected=true]:font-semibold',
	danger: 'hover:text-danger data-[highlighted]:text-danger data-[selected=true]:text-danger data-[selected=true]:font-semibold'
};

const shadowHighlight: Record<(typeof colors)[number], string> = {
	default:
		'hover:bg-foreground hover:text-background hover:shadow-md hover:shadow-default/30 data-[selected=true]:bg-foreground data-[selected=true]:text-background data-[selected=true]:shadow-md data-[selected=true]:shadow-default/30',
	primary:
		'hover:bg-primary hover:text-primary-foreground hover:shadow-md hover:shadow-primary/35 data-[selected=true]:bg-primary data-[selected=true]:text-primary-foreground data-[selected=true]:shadow-md data-[selected=true]:shadow-primary/35',
	secondary:
		'hover:bg-secondary hover:text-secondary-foreground hover:shadow-md hover:shadow-secondary/35 data-[selected=true]:bg-secondary data-[selected=true]:text-secondary-foreground data-[selected=true]:shadow-md data-[selected=true]:shadow-secondary/35',
	success:
		'hover:bg-success hover:text-success-foreground hover:shadow-md hover:shadow-success/35 data-[selected=true]:bg-success data-[selected=true]:text-success-foreground data-[selected=true]:shadow-md data-[selected=true]:shadow-success/35',
	warning:
		'hover:bg-warning hover:text-warning-foreground hover:shadow-md hover:shadow-warning/35 data-[selected=true]:bg-warning data-[selected=true]:text-warning-foreground data-[selected=true]:shadow-md data-[selected=true]:shadow-warning/35',
	danger:
		'hover:bg-danger hover:text-danger-foreground hover:shadow-md hover:shadow-danger/35 data-[selected=true]:bg-danger data-[selected=true]:text-danger-foreground data-[selected=true]:shadow-md data-[selected=true]:shadow-danger/35'
};

export const listboxVariants = tv({
	slots: {
		base: [
			'w-full relative flex flex-col gap-1 p-1.5',
			'bg-content1 border border-divider/70 rounded-large shadow-small text-foreground'
		],
		list: 'w-full flex flex-col gap-1 outline-none',
		emptyContent: 'h-12 flex items-center justify-center text-small text-default-400',
		section: 'relative mb-1.5 last:mb-0',
		heading:
			'block px-2.5 pt-1.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-default-400 select-none',
		divider: 'my-1.5 bg-divider/60 h-px w-full',
		item: [
			'flex group gap-2.5 items-center justify-between relative px-2.5 py-2 w-full box-border rounded-medium text-left',
			'subpixel-antialiased outline-none cursor-pointer tap-highlight-transparent select-none text-foreground',
			'transition-all duration-150 ease-avelix',
			'data-[disabled=true]:opacity-disabled data-[disabled=true]:pointer-events-none',
			'focus-visible:avelix-focus-ring'
		],
		itemWrapper: 'w-full flex flex-col items-start justify-center min-w-0',
		itemTitle: 'w-full text-small font-medium leading-snug truncate',
		itemDescription: 'w-full text-tiny text-default-400 group-hover:text-current/75 group-data-[selected=true]:text-current/75 leading-snug truncate transition-colors',
		selectedIcon: 'text-current size-4 shrink-0',
		shortcut:
			'ms-auto text-[11px] font-mono bg-content2/80 border border-divider/70 px-1.5 py-0.5 rounded-small text-default-500 shrink-0 group-hover:border-current/25 group-hover:text-current/80 group-data-[selected=true]:border-current/25 group-data-[selected=true]:text-current/80'
	},
	variants: {
		variant: {
			solid: {},
			bordered: { item: 'border border-transparent' },
			light: { item: 'bg-transparent' },
			flat: {},
			faded: { item: 'border border-transparent' },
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
		radius: {
			none: { base: 'rounded-none', item: 'rounded-none' },
			sm: { base: 'rounded-small', item: 'rounded-small' },
			md: { base: 'rounded-medium', item: 'rounded-small' },
			lg: { base: 'rounded-large', item: 'rounded-medium' },
			full: { base: 'rounded-full', item: 'rounded-full' }
		}
	},
	compoundVariants: [
		...colors.map((color) => ({ variant: 'solid' as const, color, class: { item: solidSelectedBg[color] } })),
		...colors.map((color) => ({ variant: 'flat' as const, color, class: { item: flatHighlightBg[color] } })),
		...colors.map((color) => ({ variant: 'bordered' as const, color, class: { item: borderedHighlight[color] } })),
		...colors.map((color) => ({ variant: 'faded' as const, color, class: { item: fadedHighlight[color] } })),
		...colors.map((color) => ({ variant: 'light' as const, color, class: { item: lightHighlight[color] } })),
		...colors.map((color) => ({ variant: 'shadow' as const, color, class: { item: shadowHighlight[color] } }))
	],
	defaultVariants: {
		variant: 'flat',
		color: 'default',
		radius: 'lg'
	}
});

export type ListboxVariantProps = VariantProps<typeof listboxVariants>;
export type ListboxSlots = keyof ReturnType<typeof listboxVariants>;
