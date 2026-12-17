import { tv, type VariantProps } from '../../utils/tv.js';

export const cardVariants = tv({
	slots: {
		base: [
			'flex flex-col relative overflow-hidden h-auto text-foreground box-border bg-content1 border border-divider/60 outline-none',
			'focus-visible:avelix-focus-ring',
			'transition-transform-colors-opacity'
		],
		header: 'flex p-3 z-10 w-full justify-start items-center shrink-0 overflow-inherit color-inherit subpixel-antialiased',
		body: 'relative flex flex-1 w-full p-3 flex-auto flex-col place-content-inherit align-items-inherit h-auto break-words text-left overflow-y-auto subpixel-antialiased',
		footer: 'p-3 h-auto flex w-full items-center overflow-hidden color-inherit subpixel-antialiased'
	},
	variants: {
		shadow: {
			none: { base: 'shadow-none' },
			sm: { base: 'shadow-small' },
			md: { base: 'shadow-medium' },
			lg: { base: 'shadow-large' }
		},
		radius: {
			none: { base: 'rounded-none', header: 'rounded-none', footer: 'rounded-none' },
			sm: { base: 'rounded-small', header: 'rounded-t-small', footer: 'rounded-b-small' },
			md: { base: 'rounded-medium', header: 'rounded-t-medium', footer: 'rounded-b-medium' },
			lg: { base: 'rounded-large', header: 'rounded-t-large', footer: 'rounded-b-large' },
			full: { base: 'rounded-full', header: 'rounded-t-full', footer: 'rounded-b-full' }
		},
		fullWidth: {
			true: { base: 'w-full' },
			false: {}
		},
		isHoverable: {
			true: { base: 'hover:bg-content2 dark:hover:bg-content2' },
			false: {}
		},
		isPressable: {
			true: { base: 'cursor-pointer select-none tap-highlight-transparent data-[pressed=true]:scale-[0.97]' },
			false: {}
		},
		isBlurred: {
			true: {
				base: 'bg-background/80 dark:bg-default-100/50 backdrop-blur-md backdrop-saturate-150'
			},
			false: {}
		},
		isFooterBlurred: {
			true: {
				footer: 'bg-background/10 backdrop-blur-md backdrop-saturate-150'
			},
			false: {}
		},
		isDisabled: {
			true: { base: 'opacity-disabled pointer-events-none cursor-not-allowed' },
			false: {}
		}
	},
	defaultVariants: {
		radius: 'lg',
		shadow: 'none',
		fullWidth: false,
		isHoverable: false,
		isPressable: false,
		isBlurred: false,
		isFooterBlurred: false,
		isDisabled: false
	}
});

export type CardVariantProps = VariantProps<typeof cardVariants>;
export type CardSlots = keyof ReturnType<typeof cardVariants>;
