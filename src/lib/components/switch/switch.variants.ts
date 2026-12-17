import { tv, type VariantProps } from '../../utils/tv.js';

export const switchVariants = tv({
	slots: {
		base: [
			'group relative max-w-fit inline-flex items-center justify-start cursor-pointer touch-none tap-highlight-transparent select-none',
			'data-[disabled]:opacity-disabled data-[disabled]:pointer-events-none'
		],
		wrapper: [
			'px-1 relative inline-flex items-center justify-start flex-shrink-0 overflow-hidden bg-default-200 rounded-full',
			'group-focus-visible:avelix-focus-ring transition-colors duration-200'
		],
		thumb: [
			'z-10 flex items-center justify-center bg-white shadow-small rounded-full origin-right pointer-events-none',
			'transition-all duration-200 ease-avelix'
		],
		startContent: 'z-0 absolute left-1.5 text-current opacity-0 scale-50 group-data-[state=checked]:opacity-100 group-data-[state=checked]:scale-100 transition-transform-opacity',
		endContent: 'z-0 absolute right-1.5 text-default-600 opacity-100 scale-100 group-data-[state=checked]:opacity-0 group-data-[state=checked]:scale-50 transition-transform-opacity',
		thumbIcon: 'text-black flex items-center justify-center',
		label: 'relative text-foreground select-none ms-2'
	},
	variants: {
		color: {
			default: { wrapper: 'group-data-[state=checked]:bg-default-400 group-data-[state=checked]:text-default-foreground' },
			primary: { wrapper: 'group-data-[state=checked]:bg-primary group-data-[state=checked]:text-primary-foreground' },
			secondary: { wrapper: 'group-data-[state=checked]:bg-secondary group-data-[state=checked]:text-secondary-foreground' },
			success: { wrapper: 'group-data-[state=checked]:bg-success group-data-[state=checked]:text-success-foreground' },
			warning: { wrapper: 'group-data-[state=checked]:bg-warning group-data-[state=checked]:text-warning-foreground' },
			danger: { wrapper: 'group-data-[state=checked]:bg-danger group-data-[state=checked]:text-danger-foreground' }
		},
		size: {
			sm: {
				wrapper: 'w-10 h-6 me-1',
				thumb: 'w-4 h-4 text-tiny group-active:w-5 group-data-[state=checked]:ms-4 group-active:group-data-[state=checked]:ms-3',
				endContent: 'text-tiny',
				startContent: 'text-tiny',
				label: 'text-small'
			},
			md: {
				wrapper: 'w-12 h-7 me-1',
				thumb: 'w-5 h-5 text-small group-active:w-6 group-data-[state=checked]:ms-5 group-active:group-data-[state=checked]:ms-4',
				endContent: 'text-small',
				startContent: 'text-small',
				label: 'text-medium'
			},
			lg: {
				wrapper: 'w-14 h-8 me-1',
				thumb: 'w-6 h-6 text-medium group-active:w-7 group-data-[state=checked]:ms-6 group-active:group-data-[state=checked]:ms-5',
				endContent: 'text-medium',
				startContent: 'text-medium',
				label: 'text-large'
			}
		}
	},
	defaultVariants: {
		color: 'primary',
		size: 'md'
	}
});

export type SwitchVariantProps = VariantProps<typeof switchVariants>;
export type SwitchSlots = keyof ReturnType<typeof switchVariants>;
