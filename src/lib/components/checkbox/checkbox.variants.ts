import { tv, type VariantProps } from '../../utils/tv.js';

export const checkboxVariants = tv({
	slots: {
		base: [
			'group relative max-w-fit inline-flex items-center justify-start cursor-pointer tap-highlight-transparent p-2 -m-2 select-none',
			'data-[disabled=true]:opacity-disabled data-[disabled=true]:pointer-events-none'
		],
		wrapper: [
			'relative inline-flex items-center justify-center flex-shrink-0 overflow-hidden',
			"before:content-[''] before:absolute before:inset-0 before:border-solid before:border-2 before:box-border before:border-default",
			"after:content-[''] after:absolute after:inset-0 after:scale-50 after:opacity-0 after:origin-center",
			'group-data-[selected=true]:after:scale-100 group-data-[selected=true]:after:opacity-100',
			'group-data-[indeterminate=true]:after:scale-100 group-data-[indeterminate=true]:after:opacity-100',
			'group-hover:before:bg-default-100',
			'group-active:scale-95',
			'group-focus-visible:avelix-focus-ring',
			'before:transition-colors after:transition-transform-opacity after:duration-200 transition-transform'
		],
		icon: 'z-10 w-4 h-3 opacity-0 group-data-[selected=true]:opacity-100 group-data-[indeterminate=true]:opacity-100 pointer-events-none transition-opacity',
		label: 'relative text-foreground select-none transition-colors-opacity'
	},
	variants: {
		color: {
			default: { wrapper: 'after:bg-default after:text-default-foreground text-default-foreground' },
			primary: { wrapper: 'after:bg-primary after:text-primary-foreground text-primary-foreground' },
			secondary: { wrapper: 'after:bg-secondary after:text-secondary-foreground text-secondary-foreground' },
			success: { wrapper: 'after:bg-success after:text-success-foreground text-success-foreground' },
			warning: { wrapper: 'after:bg-warning after:text-warning-foreground text-warning-foreground' },
			danger: { wrapper: 'after:bg-danger after:text-danger-foreground text-danger-foreground' }
		},
		size: {
			sm: { wrapper: 'w-4 h-4 me-2 rounded-[calc(var(--avelix-radius-small)*0.5)] before:rounded-[calc(var(--avelix-radius-small)*0.5)] after:rounded-[calc(var(--avelix-radius-small)*0.5)]', label: 'text-small', icon: 'w-3 h-2' },
			md: { wrapper: 'w-5 h-5 me-2 rounded-[calc(var(--avelix-radius-medium)*0.5)] before:rounded-[calc(var(--avelix-radius-medium)*0.5)] after:rounded-[calc(var(--avelix-radius-medium)*0.5)]', label: 'text-medium', icon: 'w-4 h-3' },
			lg: { wrapper: 'w-6 h-6 me-2.5 rounded-[calc(var(--avelix-radius-large)*0.5)] before:rounded-[calc(var(--avelix-radius-large)*0.5)] after:rounded-[calc(var(--avelix-radius-large)*0.5)]', label: 'text-large', icon: 'w-4 h-3.5' }
		},
		radius: {
			none: { wrapper: 'rounded-none before:rounded-none after:rounded-none' },
			sm: { wrapper: 'rounded-small before:rounded-small after:rounded-small' },
			md: { wrapper: 'rounded-medium before:rounded-medium after:rounded-medium' },
			lg: { wrapper: 'rounded-large before:rounded-large after:rounded-large' },
			full: { wrapper: 'rounded-full before:rounded-full after:rounded-full' }
		},
		lineThrough: {
			true: {
				label:
					"inline-flex items-center justify-center before:content-[''] before:absolute before:bg-foreground before:w-0 before:h-0.5 group-data-[selected=true]:opacity-60 group-data-[selected=true]:before:w-full before:transition-all"
			},
			false: {}
		},
		isInvalid: {
			true: {
				wrapper: 'before:border-danger',
				label: 'text-danger'
			},
			false: {}
		}
	},
	defaultVariants: {
		color: 'primary',
		size: 'md',
		lineThrough: false,
		isInvalid: false
	}
});

export type CheckboxVariantProps = VariantProps<typeof checkboxVariants>;
export type CheckboxSlots = keyof ReturnType<typeof checkboxVariants>;
