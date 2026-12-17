import { tv, type VariantProps } from '../../utils/tv.js';

export const popoverVariants = tv({
	slots: {
		base: 'z-0 relative bg-transparent outline-none',
		content: [
			'z-50 inline-flex flex-col items-center justify-center box-border subpixel-antialiased outline-none',
			'px-2.5 py-1.5 text-small'
		],
		backdrop: 'fixed inset-0 z-40',
		arrow: 'z-10'
	},
	variants: {
		color: {
			default: { content: 'bg-content1 text-foreground', arrow: 'text-content1' },
			foreground: { content: 'bg-foreground text-background', arrow: 'text-foreground' },
			primary: { content: 'bg-primary text-primary-foreground', arrow: 'text-primary' },
			secondary: { content: 'bg-secondary text-secondary-foreground', arrow: 'text-secondary' },
			success: { content: 'bg-success text-success-foreground', arrow: 'text-success' },
			warning: { content: 'bg-warning text-warning-foreground', arrow: 'text-warning' },
			danger: { content: 'bg-danger text-danger-foreground', arrow: 'text-danger' }
		},
		size: {
			sm: { content: 'text-tiny' },
			md: { content: 'text-small' },
			lg: { content: 'text-medium' }
		},
		radius: {
			none: { content: 'rounded-none' },
			sm: { content: 'rounded-small' },
			md: { content: 'rounded-medium' },
			lg: { content: 'rounded-large' },
			full: { content: 'rounded-full' }
		},
		shadow: {
			none: { content: 'shadow-none' },
			sm: { content: 'shadow-small' },
			md: { content: 'shadow-medium' },
			lg: { content: 'shadow-large' }
		},
		backdrop: {
			transparent: { backdrop: 'bg-transparent pointer-events-none' },
			opaque: { backdrop: 'bg-overlay/50' },
			blur: { backdrop: 'backdrop-blur-md backdrop-saturate-150 bg-overlay/30' }
		}
	},
	defaultVariants: {
		color: 'default',
		size: 'md',
		radius: 'lg',
		shadow: 'md',
		backdrop: 'transparent'
	}
});

export type PopoverVariantProps = VariantProps<typeof popoverVariants>;
export type PopoverSlots = keyof ReturnType<typeof popoverVariants>;
