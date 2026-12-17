import { tv, type VariantProps } from '../../utils/tv.js';

export const commandPaletteVariants = tv({
	slots: {
		searchRow: 'flex items-center gap-2.5 px-4 py-3 border-b border-divider/60',
		searchInput:
			'flex-1 bg-transparent outline-none text-small text-foreground placeholder:text-default-400',
		list: 'max-h-[340px] overflow-y-auto p-2 space-y-3',
		groupHeading: 'px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-default-400',
		item: [
			'w-full flex items-center justify-between gap-3 px-3 py-2 rounded-medium text-left',
			'transition-colors duration-100 cursor-pointer outline-none',
			'disabled:opacity-disabled disabled:pointer-events-none'
		],
		footer: 'flex items-center justify-between gap-2 px-4 py-2 border-t border-divider/60 bg-content2/50 text-[11px] text-default-400'
	},
	variants: {
		isActive: {
			true: { item: 'bg-primary/12 text-foreground' },
			false: { item: 'text-default-600 hover:bg-default-100/70' }
		},
		radius: {
			none: { item: 'rounded-none' },
			sm: { item: 'rounded-small' },
			md: { item: 'rounded-small' },
			lg: { item: 'rounded-medium' },
			full: { item: 'rounded-full' }
		}
	},
	defaultVariants: {
		isActive: false,
		radius: 'lg'
	}
});

export type CommandPaletteVariantProps = VariantProps<typeof commandPaletteVariants>;
export type CommandPaletteSlots = keyof ReturnType<typeof commandPaletteVariants>;
