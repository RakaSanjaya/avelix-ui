import { tv, type VariantProps } from '../../utils/tv.js';

export const paginationVariants = tv({
	slots: {
		base: 'p-2.5 -m-2.5 overflow-x-scroll scrollbar-hide',
		wrapper: 'flex flex-nowrap h-fit max-w-fit relative gap-1 items-center overflow-visible rounded-medium',
		item: [
			'tap-highlight-transparent select-none touch-none cursor-pointer tabular-nums font-medium',
			'box-border flex flex-wrap truncate items-center justify-center',
			'outline-none focus-visible:avelix-focus-ring',
			'transition-transform-colors-opacity',
			'disabled:text-default-300 disabled:opacity-50 disabled:pointer-events-none',
			'data-[disabled=true]:text-default-300 data-[disabled=true]:opacity-50 data-[disabled=true]:pointer-events-none',
			'active:scale-[0.96]'
		],
		prev: 'cursor-pointer',
		next: 'cursor-pointer',
		ellipsis: 'cursor-pointer'
	},
	variants: {
		variant: {
			bordered: {
				wrapper: 'border border-divider/70 bg-content1/70 p-0.5',
				item: 'bg-transparent hover:bg-default-100/80 text-default-600'
			},
			light: {
				item: 'bg-transparent hover:bg-default-100/80 text-default-600'
			},
			flat: {
				item: 'bg-default-100/80 border border-divider/50 hover:bg-default-200/70 text-default-700'
			},
			faded: {
				wrapper: 'border border-divider/70 bg-default-100/60 p-0.5',
				item: 'bg-transparent hover:bg-content1 text-default-600'
			}
		},
		color: {
			default: {},
			primary: {},
			secondary: {},
			success: {},
			warning: {},
			danger: {}
		},
		size: {
			sm: { item: 'min-w-7 w-7 h-7 text-tiny' },
			md: { item: 'min-w-8 w-8 h-8 text-small' },
			lg: { item: 'min-w-9 w-9 h-9 text-medium' }
		},
		radius: {
			none: { wrapper: 'rounded-none', item: 'rounded-none' },
			sm: { wrapper: 'rounded-small', item: 'rounded-small' },
			md: { wrapper: 'rounded-medium', item: 'rounded-medium' },
			lg: { wrapper: 'rounded-large', item: 'rounded-large' },
			full: { wrapper: 'rounded-full', item: 'rounded-full' }
		},
		isCompact: {
			true: {
				wrapper: 'gap-0 border border-divider/70 bg-content1 overflow-hidden',
				item: 'shadow-none border-0 first:rounded-e-none last:rounded-s-none [&:not(:first-child):not(:last-child)]:rounded-none border-r border-divider/60 last:border-r-0'
			},
			false: {}
		}
	},
	compoundVariants: [
		{ color: 'default', class: { item: 'data-[selected]:bg-default data-[selected]:text-default-foreground data-[selected]:border-transparent' } },
		{ color: 'primary', class: { item: 'data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[selected]:border-transparent' } },
		{ color: 'secondary', class: { item: 'data-[selected]:bg-secondary data-[selected]:text-secondary-foreground data-[selected]:border-transparent' } },
		{ color: 'success', class: { item: 'data-[selected]:bg-success data-[selected]:text-success-foreground data-[selected]:border-transparent' } },
		{ color: 'warning', class: { item: 'data-[selected]:bg-warning data-[selected]:text-warning-foreground data-[selected]:border-transparent' } },
		{ color: 'danger', class: { item: 'data-[selected]:bg-danger data-[selected]:text-danger-foreground data-[selected]:border-transparent' } }
	],
	defaultVariants: {
		variant: 'flat',
		color: 'primary',
		size: 'md',
		radius: 'md',
		isCompact: false
	}
});

export type PaginationVariantProps = VariantProps<typeof paginationVariants>;
export type PaginationSlots = keyof ReturnType<typeof paginationVariants>;
