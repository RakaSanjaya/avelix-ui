import { tv, type VariantProps } from '../../utils/tv.js';

export const buttonVariants = tv({
	base: [
		'z-0 group relative inline-flex items-center justify-center box-border appearance-none select-none whitespace-nowrap font-normal subpixel-antialiased overflow-hidden tap-highlight-transparent',
		'cursor-pointer outline-none',
		'focus-visible:avelix-focus-ring',
		'data-[pressed=true]:scale-[0.97]',
		'data-[disabled=true]:opacity-disabled data-[disabled=true]:pointer-events-none',
		'transition-transform-colors-opacity',
		'[&>svg]:max-w-8'
	],
	variants: {
		variant: {
			solid: '',
			bordered: 'border-medium bg-transparent',
			light: 'bg-transparent',
			flat: '',
			faded: 'border-medium',
			shadow: '',
			ghost: 'border-medium bg-transparent'
		},
		size: {
			sm: 'px-3 min-w-16 h-8 text-tiny gap-2 rounded-small',
			md: 'px-4 min-w-20 h-10 text-small gap-2 rounded-medium',
			lg: 'px-6 min-w-24 h-12 text-medium gap-3 rounded-large'
		},
		color: {
			default: '',
			primary: '',
			secondary: '',
			success: '',
			warning: '',
			danger: ''
		},
		radius: {
			none: 'rounded-none',
			sm: 'rounded-small',
			md: 'rounded-medium',
			lg: 'rounded-large',
			full: 'rounded-full'
		},
		fullWidth: {
			true: 'w-full',
			false: ''
		},
		isIconOnly: {
			true: 'px-0 gap-0',
			false: '[&>svg]:max-w-[theme(spacing.8)]'
		},
		isInGroup: {
			true: 'rounded-none first:rounded-s-medium last:rounded-e-medium not-first:-ms-[2px]',
			false: ''
		},
		disableAnimation: {
			true: 'transition-none data-[pressed=true]:scale-100',
			false: ''
		}
	},
	compoundVariants: [
		// Solid
		{ variant: 'solid', color: 'default', class: 'bg-default text-default-foreground hover:opacity-hover' },
		{ variant: 'solid', color: 'primary', class: 'bg-primary text-primary-foreground hover:opacity-hover' },
		{ variant: 'solid', color: 'secondary', class: 'bg-secondary text-secondary-foreground hover:opacity-hover' },
		{ variant: 'solid', color: 'success', class: 'bg-success text-success-foreground hover:opacity-hover' },
		{ variant: 'solid', color: 'warning', class: 'bg-warning text-warning-foreground hover:opacity-hover' },
		{ variant: 'solid', color: 'danger', class: 'bg-danger text-danger-foreground hover:opacity-hover' },

		// Shadow (AvelixUI Signature Colored Glow!)
		{ variant: 'shadow', color: 'default', class: 'bg-default text-default-foreground shadow-lg shadow-default/50 hover:opacity-hover' },
		{ variant: 'shadow', color: 'primary', class: 'bg-primary text-primary-foreground shadow-lg shadow-primary/40 hover:opacity-hover' },
		{ variant: 'shadow', color: 'secondary', class: 'bg-secondary text-secondary-foreground shadow-lg shadow-secondary/40 hover:opacity-hover' },
		{ variant: 'shadow', color: 'success', class: 'bg-success text-success-foreground shadow-lg shadow-success/40 hover:opacity-hover' },
		{ variant: 'shadow', color: 'warning', class: 'bg-warning text-warning-foreground shadow-lg shadow-warning/40 hover:opacity-hover' },
		{ variant: 'shadow', color: 'danger', class: 'bg-danger text-danger-foreground shadow-lg shadow-danger/40 hover:opacity-hover' },

		// Bordered
		{ variant: 'bordered', color: 'default', class: 'border-default text-foreground hover:opacity-hover' },
		{ variant: 'bordered', color: 'primary', class: 'border-primary text-primary hover:opacity-hover' },
		{ variant: 'bordered', color: 'secondary', class: 'border-secondary text-secondary hover:opacity-hover' },
		{ variant: 'bordered', color: 'success', class: 'border-success text-success hover:opacity-hover' },
		{ variant: 'bordered', color: 'warning', class: 'border-warning text-warning hover:opacity-hover' },
		{ variant: 'bordered', color: 'danger', class: 'border-danger text-danger hover:opacity-hover' },

		// Flat
		{ variant: 'flat', color: 'default', class: 'bg-default/40 text-default-700 hover:bg-default/50' },
		{ variant: 'flat', color: 'primary', class: 'bg-primary/20 text-primary hover:bg-primary/30' },
		{ variant: 'flat', color: 'secondary', class: 'bg-secondary/20 text-secondary hover:bg-secondary/30' },
		{ variant: 'flat', color: 'success', class: 'bg-success/20 text-success-700 dark:text-success hover:bg-success/30' },
		{ variant: 'flat', color: 'warning', class: 'bg-warning/20 text-warning-700 dark:text-warning hover:bg-warning/30' },
		{ variant: 'flat', color: 'danger', class: 'bg-danger/20 text-danger dark:text-danger-500 hover:bg-danger/30' },

		// Faded
		{ variant: 'faded', color: 'default', class: 'border-default bg-default-100 text-default-foreground hover:opacity-hover' },
		{ variant: 'faded', color: 'primary', class: 'border-default bg-default-100 text-primary hover:opacity-hover' },
		{ variant: 'faded', color: 'secondary', class: 'border-default bg-default-100 text-secondary hover:opacity-hover' },
		{ variant: 'faded', color: 'success', class: 'border-default bg-default-100 text-success hover:opacity-hover' },
		{ variant: 'faded', color: 'warning', class: 'border-default bg-default-100 text-warning hover:opacity-hover' },
		{ variant: 'faded', color: 'danger', class: 'border-default bg-default-100 text-danger hover:opacity-hover' },

		// Light
		{ variant: 'light', color: 'default', class: 'text-default-foreground hover:bg-default/40' },
		{ variant: 'light', color: 'primary', class: 'text-primary hover:bg-primary/20' },
		{ variant: 'light', color: 'secondary', class: 'text-secondary hover:bg-secondary/20' },
		{ variant: 'light', color: 'success', class: 'text-success hover:bg-success/20' },
		{ variant: 'light', color: 'warning', class: 'text-warning hover:bg-warning/20' },
		{ variant: 'light', color: 'danger', class: 'text-danger hover:bg-danger/20' },

		// Ghost (Bordered + Solid Hover Fill)
		{ variant: 'ghost', color: 'default', class: 'border-default text-default-foreground hover:bg-default hover:text-default-foreground' },
		{ variant: 'ghost', color: 'primary', class: 'border-primary text-primary hover:bg-primary hover:text-primary-foreground' },
		{ variant: 'ghost', color: 'secondary', class: 'border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground' },
		{ variant: 'ghost', color: 'success', class: 'border-success text-success hover:bg-success hover:text-success-foreground' },
		{ variant: 'ghost', color: 'warning', class: 'border-warning text-warning hover:bg-warning hover:text-warning-foreground' },
		{ variant: 'ghost', color: 'danger', class: 'border-danger text-danger hover:bg-danger hover:text-danger-foreground' },

		// Icon Only Sizes
		{ isIconOnly: true, size: 'sm', class: 'min-w-8 w-8 h-8' },
		{ isIconOnly: true, size: 'md', class: 'min-w-10 w-10 h-10' },
		{ isIconOnly: true, size: 'lg', class: 'min-w-12 w-12 h-12' },

		// Group Bordered Radius Overrides
		{ isInGroup: true, variant: 'solid', class: 'not-first:ms-0' },
		{ isInGroup: true, variant: 'flat', class: 'not-first:ms-0' },
		{ isInGroup: true, variant: 'light', class: 'not-first:ms-0' },
		{ isInGroup: true, radius: 'sm', class: 'first:rounded-s-small last:rounded-e-small' },
		{ isInGroup: true, radius: 'md', class: 'first:rounded-s-medium last:rounded-e-medium' },
		{ isInGroup: true, radius: 'lg', class: 'first:rounded-s-large last:rounded-e-large' },
		{ isInGroup: true, radius: 'full', class: 'first:rounded-s-full last:rounded-e-full' },
		{ isInGroup: true, radius: 'none', class: 'rounded-none first:rounded-none last:rounded-none' }
	],
	defaultVariants: {
		variant: 'solid',
		size: 'md',
		color: 'default',
		fullWidth: false,
		isIconOnly: false,
		isInGroup: false,
		disableAnimation: false
	}
});

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
