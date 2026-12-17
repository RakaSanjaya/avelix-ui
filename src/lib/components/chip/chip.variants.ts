import { tv, type VariantProps } from '../../utils/tv.js';

export const chipVariants = tv({
	slots: {
		base: [
			'relative max-w-fit min-w-min inline-flex items-center justify-between box-border whitespace-nowrap select-none',
			'transition-colors font-medium'
		],
		content: 'flex-1 text-inherit font-medium leading-none',
		dot: 'w-1.5 h-1.5 ms-1 rounded-full shrink-0',
		avatar: 'shrink-0',
		closeButton: [
			'z-10 appearance-none outline-none select-none transition-opacity opacity-70 hover:opacity-100 ms-0.5',
			'cursor-pointer active:opacity-disabled tap-highlight-transparent',
			'focus-visible:avelix-focus-ring rounded-full'
		]
	},
	variants: {
		variant: {
			solid: {},
			bordered: { base: 'border bg-transparent' },
			light: { base: 'bg-transparent' },
			flat: { base: 'border' },
			faded: { base: 'border border-divider bg-default-100/90' },
			shadow: {},
			dot: { base: 'border border-divider bg-content1' }
		},
		color: {
			default: { dot: 'bg-default-500' },
			primary: { dot: 'bg-primary' },
			secondary: { dot: 'bg-secondary' },
			success: { dot: 'bg-success' },
			warning: { dot: 'bg-warning' },
			danger: { dot: 'bg-danger' }
		},
		size: {
			sm: { base: 'px-1.5 h-5 text-[11px] gap-1', content: 'px-1', closeButton: 'text-tiny' },
			md: { base: 'px-2 h-6 text-tiny gap-1', content: 'px-1', closeButton: 'text-small' },
			lg: { base: 'px-2.5 h-7 text-small gap-1.5', content: 'px-1.5', closeButton: 'text-medium' }
		},
		radius: {
			none: { base: 'rounded-none' },
			sm: { base: 'rounded-small' },
			md: { base: 'rounded-medium' },
			lg: { base: 'rounded-large' },
			full: { base: 'rounded-full' }
		},
		isDisabled: {
			true: { base: 'opacity-disabled pointer-events-none' },
			false: {}
		}
	},
	compoundVariants: [
		{ variant: 'solid', color: 'default', class: { base: 'bg-default text-default-foreground' } },
		{ variant: 'solid', color: 'primary', class: { base: 'bg-primary text-primary-foreground' } },
		{ variant: 'solid', color: 'secondary', class: { base: 'bg-secondary text-secondary-foreground' } },
		{ variant: 'solid', color: 'success', class: { base: 'bg-success text-success-foreground' } },
		{ variant: 'solid', color: 'warning', class: { base: 'bg-warning text-warning-foreground' } },
		{ variant: 'solid', color: 'danger', class: { base: 'bg-danger text-danger-foreground' } },

		{ variant: 'shadow', color: 'default', class: { base: 'bg-default text-default-foreground shadow-md shadow-default/40' } },
		{ variant: 'shadow', color: 'primary', class: { base: 'bg-primary text-primary-foreground shadow-md shadow-primary/40' } },
		{ variant: 'shadow', color: 'secondary', class: { base: 'bg-secondary text-secondary-foreground shadow-md shadow-secondary/40' } },
		{ variant: 'shadow', color: 'success', class: { base: 'bg-success text-success-foreground shadow-md shadow-success/40' } },
		{ variant: 'shadow', color: 'warning', class: { base: 'bg-warning text-warning-foreground shadow-md shadow-warning/40' } },
		{ variant: 'shadow', color: 'danger', class: { base: 'bg-danger text-danger-foreground shadow-md shadow-danger/40' } },

		{ variant: 'bordered', color: 'default', class: { base: 'border-default text-foreground' } },
		{ variant: 'bordered', color: 'primary', class: { base: 'border-primary/60 text-primary' } },
		{ variant: 'bordered', color: 'secondary', class: { base: 'border-secondary/60 text-secondary' } },
		{ variant: 'bordered', color: 'success', class: { base: 'border-success/60 text-success-700 dark:text-success' } },
		{ variant: 'bordered', color: 'warning', class: { base: 'border-warning/60 text-warning-700 dark:text-warning' } },
		{ variant: 'bordered', color: 'danger', class: { base: 'border-danger/60 text-danger' } },

		{ variant: 'flat', color: 'default', class: { base: 'bg-default-100 border-divider text-default-700' } },
		{ variant: 'flat', color: 'primary', class: { base: 'bg-primary/12 border-primary/25 text-primary' } },
		{ variant: 'flat', color: 'secondary', class: { base: 'bg-secondary/12 border-secondary/25 text-secondary' } },
		{ variant: 'flat', color: 'success', class: { base: 'bg-success/12 border-success/25 text-success-700 dark:text-success' } },
		{ variant: 'flat', color: 'warning', class: { base: 'bg-warning/15 border-warning/30 text-warning-700 dark:text-warning' } },
		{ variant: 'flat', color: 'danger', class: { base: 'bg-danger/12 border-danger/25 text-danger' } },

		{ variant: 'faded', color: 'default', class: { base: 'text-default-700' } },
		{ variant: 'faded', color: 'primary', class: { base: 'text-primary' } },
		{ variant: 'faded', color: 'secondary', class: { base: 'text-secondary' } },
		{ variant: 'faded', color: 'success', class: { base: 'text-success-700 dark:text-success' } },
		{ variant: 'faded', color: 'warning', class: { base: 'text-warning-700 dark:text-warning' } },
		{ variant: 'faded', color: 'danger', class: { base: 'text-danger' } },

		{ variant: 'light', color: 'default', class: { base: 'text-default-700' } },
		{ variant: 'light', color: 'primary', class: { base: 'text-primary' } },
		{ variant: 'light', color: 'secondary', class: { base: 'text-secondary' } },
		{ variant: 'light', color: 'success', class: { base: 'text-success-700 dark:text-success' } },
		{ variant: 'light', color: 'warning', class: { base: 'text-warning-700 dark:text-warning' } },
		{ variant: 'light', color: 'danger', class: { base: 'text-danger' } },

		{ variant: 'dot', color: 'default', class: { base: 'text-default-700' } },
		{ variant: 'dot', color: 'primary', class: { base: 'text-foreground' } },
		{ variant: 'dot', color: 'secondary', class: { base: 'text-foreground' } },
		{ variant: 'dot', color: 'success', class: { base: 'text-foreground' } },
		{ variant: 'dot', color: 'warning', class: { base: 'text-foreground' } },
		{ variant: 'dot', color: 'danger', class: { base: 'text-foreground' } }
	],
	defaultVariants: {
		variant: 'flat',
		color: 'default',
		size: 'md',
		radius: 'full',
		isDisabled: false
	}
});

export type ChipVariantProps = VariantProps<typeof chipVariants>;
export type ChipSlots = keyof ReturnType<typeof chipVariants>;
