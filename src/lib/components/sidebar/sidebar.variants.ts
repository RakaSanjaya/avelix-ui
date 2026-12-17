import { tv, type VariantProps } from '../../utils/tv.js';

export const sidebarVariants = tv({
	slots: {
		base: [
			'flex flex-col h-full bg-content1 border-e border-divider/60 text-foreground',
			'transition-[width] duration-200 ease-avelix shrink-0 overflow-hidden'
		],
		header: 'flex items-center justify-between gap-2 px-3 py-3 border-b border-divider/60 shrink-0',
		body: 'flex-1 overflow-y-auto px-2.5 py-3 space-y-4',
		footer: 'p-2.5 border-t border-divider/60 shrink-0',
		group: 'space-y-1',
		groupTitle: 'px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-default-400 truncate',
		item: [
			'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-medium text-small font-medium',
			'transition-colors duration-150 cursor-pointer outline-none focus-visible:avelix-focus-ring no-underline',
			'disabled:opacity-disabled disabled:pointer-events-none'
		]
	},
	variants: {
		isCollapsed: {
			true: { base: 'w-16', item: 'justify-center px-2' },
			false: { base: 'w-64' }
		},
		variant: {
			bordered: { base: 'bg-content1 border-e border-divider/60' },
			flat: { base: 'bg-content2/60 border-e-0' }
		},
		radius: {
			none: { item: 'rounded-none' },
			sm: { item: 'rounded-small' },
			md: { item: 'rounded-medium' },
			lg: { item: 'rounded-large' },
			full: { item: 'rounded-full' }
		}
	},
	defaultVariants: {
		isCollapsed: false,
		variant: 'bordered',
		radius: 'md'
	}
});

export type SidebarVariantProps = VariantProps<typeof sidebarVariants>;
export type SidebarSlots = keyof ReturnType<typeof sidebarVariants>;
