import { tv, type VariantProps } from '../../utils/tv.js';

export const progressVariants = tv({
	slots: {
		base: 'flex flex-col gap-2 w-full',
		labelWrapper: 'flex justify-between',
		label: 'text-foreground',
		value: 'text-foreground',
		track: 'z-0 relative bg-default-300/50 overflow-hidden',
		indicator: 'h-full transition-transform duration-500 ease-avelix'
	},
	variants: {
		color: {
			default: { indicator: 'bg-default-400' },
			primary: { indicator: 'bg-primary' },
			secondary: { indicator: 'bg-secondary' },
			success: { indicator: 'bg-success' },
			warning: { indicator: 'bg-warning' },
			danger: { indicator: 'bg-danger' }
		},
		size: {
			sm: { label: 'text-small', value: 'text-small', track: 'h-1' },
			md: { label: 'text-medium', value: 'text-medium', track: 'h-3' },
			lg: { label: 'text-large', value: 'text-large', track: 'h-5' }
		},
		radius: {
			none: { track: 'rounded-none', indicator: 'rounded-none' },
			sm: { track: 'rounded-small', indicator: 'rounded-small' },
			md: { track: 'rounded-medium', indicator: 'rounded-medium' },
			lg: { track: 'rounded-large', indicator: 'rounded-large' },
			full: { track: 'rounded-full', indicator: 'rounded-full' }
		},
		isIndeterminate: {
			true: {
				indicator: 'absolute w-full origin-left animate-[avelix-indeterminate-bar_1.5s_infinite_linear]'
			},
			false: {}
		},
		isStriped: {
			true: {
				indicator: 'bg-stripe-gradient bg-[length:1rem_1rem]'
			},
			false: {}
		},
		isDisabled: {
			true: { base: 'opacity-disabled cursor-not-allowed' },
			false: {}
		},
		disableAnimation: {
			true: { indicator: 'transition-none animate-none' },
			false: {}
		}
	},
	defaultVariants: {
		color: 'primary',
		size: 'md',
		radius: 'full',
		isIndeterminate: false,
		isStriped: false,
		isDisabled: false,
		disableAnimation: false
	}
});

export type ProgressVariantProps = VariantProps<typeof progressVariants>;
export type ProgressSlots = keyof ReturnType<typeof progressVariants>;
