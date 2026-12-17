import { tv, type VariantProps } from '../../utils/tv.js';

export const alertVariants = tv({
	slots: {
		base: 'flex flex-grow flex-row w-full py-3 px-4 gap-x-3 items-center rounded-medium',
		mainWrapper: 'h-full flex-grow min-h-9 ms-2 flex flex-col box-border items-start justify-center',
		title: 'text-small w-full font-medium block text-inherit leading-5',
		description: 'text-small font-normal text-inherit opacity-90',
		iconWrapper: 'flex-none relative w-9 h-9 rounded-full grid place-items-center',
		alertIcon: 'size-5',
		closeButton: [
			'relative select-none text-inherit p-1.5 rounded-full cursor-pointer hover:bg-default/20 transition-colors',
			'focus-visible:avelix-focus-ring'
		]
	},
	variants: {
		variant: {
			solid: {},
			flat: {},
			faded: { base: 'border-small' },
			bordered: { base: 'border-small bg-transparent' }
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
			none: { base: 'rounded-none' },
			sm: { base: 'rounded-small' },
			md: { base: 'rounded-medium' },
			lg: { base: 'rounded-large' },
			full: { base: 'rounded-full' }
		},
		hideIconWrapper: {
			true: { iconWrapper: '!bg-transparent !shadow-none !border-none w-auto h-auto' },
			false: {}
		}
	},
	compoundVariants: [
		{ variant: 'solid', color: 'default', class: { base: 'bg-default text-default-foreground', iconWrapper: 'bg-default-100/40' } },
		{ variant: 'solid', color: 'primary', class: { base: 'bg-primary text-primary-foreground', iconWrapper: 'bg-primary-400/50' } },
		{ variant: 'solid', color: 'secondary', class: { base: 'bg-secondary text-secondary-foreground', iconWrapper: 'bg-secondary-400/50' } },
		{ variant: 'solid', color: 'success', class: { base: 'bg-success text-success-foreground', iconWrapper: 'bg-success-400/50' } },
		{ variant: 'solid', color: 'warning', class: { base: 'bg-warning text-warning-foreground', iconWrapper: 'bg-warning-400/50' } },
		{ variant: 'solid', color: 'danger', class: { base: 'bg-danger text-danger-foreground', iconWrapper: 'bg-danger-400/50' } },

		{ variant: 'flat', color: 'default', class: { base: 'bg-default-100 text-default-800', iconWrapper: 'bg-default-200/70' } },
		{ variant: 'flat', color: 'primary', class: { base: 'bg-primary-50 dark:bg-primary-50/50 text-primary-600', iconWrapper: 'bg-primary-100' } },
		{ variant: 'flat', color: 'secondary', class: { base: 'bg-secondary-50 dark:bg-secondary-50/50 text-secondary-600', iconWrapper: 'bg-secondary-100' } },
		{ variant: 'flat', color: 'success', class: { base: 'bg-success-50 dark:bg-success-50/50 text-success-700 dark:text-success-500', iconWrapper: 'bg-success-100' } },
		{ variant: 'flat', color: 'warning', class: { base: 'bg-warning-50 dark:bg-warning-50/50 text-warning-700 dark:text-warning-500', iconWrapper: 'bg-warning-100' } },
		{ variant: 'flat', color: 'danger', class: { base: 'bg-danger-50 dark:bg-danger-50/50 text-danger-600 dark:text-danger-500', iconWrapper: 'bg-danger-100' } },

		{ variant: 'faded', color: 'default', class: { base: 'bg-default-100 border-default-300 text-default-800', iconWrapper: 'bg-default-200' } },
		{ variant: 'faded', color: 'primary', class: { base: 'bg-primary-50 border-primary-200 text-primary-600', iconWrapper: 'bg-primary-100' } },
		{ variant: 'faded', color: 'secondary', class: { base: 'bg-secondary-50 border-secondary-200 text-secondary-600', iconWrapper: 'bg-secondary-100' } },
		{ variant: 'faded', color: 'success', class: { base: 'bg-success-50 border-success-200 text-success-700 dark:text-success-500', iconWrapper: 'bg-success-100' } },
		{ variant: 'faded', color: 'warning', class: { base: 'bg-warning-50 border-warning-200 text-warning-700 dark:text-warning-500', iconWrapper: 'bg-warning-100' } },
		{ variant: 'faded', color: 'danger', class: { base: 'bg-danger-50 border-danger-200 text-danger-600 dark:text-danger-500', iconWrapper: 'bg-danger-100' } },

		{ variant: 'bordered', color: 'default', class: { base: 'border-default text-foreground', iconWrapper: 'bg-default-100' } },
		{ variant: 'bordered', color: 'primary', class: { base: 'border-primary text-primary', iconWrapper: 'bg-primary-50' } },
		{ variant: 'bordered', color: 'secondary', class: { base: 'border-secondary text-secondary', iconWrapper: 'bg-secondary-50' } },
		{ variant: 'bordered', color: 'success', class: { base: 'border-success text-success', iconWrapper: 'bg-success-50' } },
		{ variant: 'bordered', color: 'warning', class: { base: 'border-warning text-warning', iconWrapper: 'bg-warning-50' } },
		{ variant: 'bordered', color: 'danger', class: { base: 'border-danger text-danger', iconWrapper: 'bg-danger-50' } }
	],
	defaultVariants: {
		variant: 'flat',
		color: 'default',
		radius: 'md',
		hideIconWrapper: false
	}
});

export type AlertVariantProps = VariantProps<typeof alertVariants>;
export type AlertSlots = keyof ReturnType<typeof alertVariants>;
