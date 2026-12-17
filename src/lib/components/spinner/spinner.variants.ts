import { tv, type VariantProps } from '../../utils/tv.js';

export const spinnerVariants = tv({
	slots: {
		base: 'relative inline-flex flex-col gap-2 items-center justify-center',
		wrapper: 'relative flex',
		circle1:
			'absolute w-full h-full rounded-full animate-spin border-solid border-t-transparent border-l-transparent border-r-transparent',
		circle2:
			'absolute w-full h-full rounded-full opacity-75 animate-spin border-dotted border-t-transparent border-l-transparent border-r-transparent',
		dots: 'relative rounded-full mx-auto',
		label: 'text-foreground font-normal'
	},
	variants: {
		size: {
			sm: {
				wrapper: 'w-5 h-5',
				circle1: 'border-2',
				circle2: 'border-2',
				dots: 'size-1',
				label: 'text-tiny'
			},
			md: {
				wrapper: 'w-8 h-8',
				circle1: 'border-3',
				circle2: 'border-3',
				dots: 'size-1.5',
				label: 'text-small'
			},
			lg: {
				wrapper: 'w-10 h-10',
				circle1: 'border-3',
				circle2: 'border-3',
				dots: 'size-2',
				label: 'text-medium'
			}
		},
		color: {
			current: {
				circle1: 'border-b-current',
				circle2: 'border-b-current',
				dots: 'bg-current',
				wrapper: 'text-current'
			},
			white: {
				circle1: 'border-b-white',
				circle2: 'border-b-white',
				dots: 'bg-white',
				wrapper: 'text-white'
			},
			default: {
				circle1: 'border-b-default-400',
				circle2: 'border-b-default-400',
				dots: 'bg-default-400',
				wrapper: 'text-default-400'
			},
			primary: {
				circle1: 'border-b-primary',
				circle2: 'border-b-primary',
				dots: 'bg-primary',
				wrapper: 'text-primary'
			},
			secondary: {
				circle1: 'border-b-secondary',
				circle2: 'border-b-secondary',
				dots: 'bg-secondary',
				wrapper: 'text-secondary'
			},
			success: {
				circle1: 'border-b-success',
				circle2: 'border-b-success',
				dots: 'bg-success',
				wrapper: 'text-success'
			},
			warning: {
				circle1: 'border-b-warning',
				circle2: 'border-b-warning',
				dots: 'bg-warning',
				wrapper: 'text-warning'
			},
			danger: {
				circle1: 'border-b-danger',
				circle2: 'border-b-danger',
				dots: 'bg-danger',
				wrapper: 'text-danger'
			}
		},
		labelColor: {
			foreground: { label: 'text-foreground' },
			primary: { label: 'text-primary' },
			secondary: { label: 'text-secondary' },
			success: { label: 'text-success' },
			warning: { label: 'text-warning' },
			danger: { label: 'text-danger' }
		},
		variant: {
			default: {},
			simple: {},
			gradient: {},
			wave: {
				wrapper: 'items-center justify-center gap-1'
			},
			dots: {
				wrapper: 'items-center justify-center gap-1'
			},
			spinner: {}
		}
	},
	defaultVariants: {
		size: 'md',
		color: 'primary',
		labelColor: 'foreground',
		variant: 'default'
	}
});

export type SpinnerVariantProps = VariantProps<typeof spinnerVariants>;
export type SpinnerSlots = keyof ReturnType<typeof spinnerVariants>;
