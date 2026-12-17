import { tv, type VariantProps } from '../../utils/tv.js';

export const tableVariants = tv({
	slots: {
		base: 'flex flex-col relative gap-3 w-full',
		wrapper: [
			'relative z-0 flex flex-col justify-between w-full overflow-hidden bg-content1 border border-divider/60'
		],
		table: 'min-w-full w-full border-collapse text-start',
		thead: 'bg-content2/70 border-b border-divider/60',
		tbody: 'divide-y divide-divider/50',
		tr: 'group/tr outline-none focus-visible:avelix-focus-ring transition-colors',
		th: [
			'group/th px-4 h-10 text-start align-middle whitespace-nowrap text-[11px] font-semibold uppercase tracking-wider text-default-500',
			'outline-none focus-visible:avelix-focus-ring',
			'data-[sortable=true]:cursor-pointer data-[sortable=true]:hover:text-foreground transition-colors select-none'
		],
		td: [
			'py-3 px-4 relative align-middle whitespace-normal text-small font-normal text-foreground outline-none',
			'group-data-[selected=true]/tr:font-medium'
		],
		tfoot: 'border-t border-divider/60 bg-content2/35',
		sortIcon:
			'ms-1.5 inline-block opacity-35 text-inherit transition-all duration-150 group-hover/th:opacity-80 group-data-[sorted=true]/th:opacity-100 group-data-[sorted=true]/th:text-primary',
		emptyWrapper: 'text-default-400 text-small align-middle text-center h-40',
		loadingWrapper: 'flex items-center justify-center h-40'
	},
	variants: {
		color: {
			default: { tr: 'data-[selected=true]:bg-default-100/90' },
			primary: { tr: 'data-[selected=true]:bg-primary/10 dark:data-[selected=true]:bg-primary/15' },
			secondary: { tr: 'data-[selected=true]:bg-secondary/10 dark:data-[selected=true]:bg-secondary/15' },
			success: { tr: 'data-[selected=true]:bg-success/10 dark:data-[selected=true]:bg-success/15' },
			warning: { tr: 'data-[selected=true]:bg-warning/10 dark:data-[selected=true]:bg-warning/15' },
			danger: { tr: 'data-[selected=true]:bg-danger/10 dark:data-[selected=true]:bg-danger/15' }
		},
		layout: {
			auto: { table: 'table-auto' },
			fixed: { table: 'table-fixed' }
		},
		radius: {
			none: { wrapper: 'rounded-none' },
			sm: { wrapper: 'rounded-small' },
			md: { wrapper: 'rounded-medium' },
			lg: { wrapper: 'rounded-large' },
			full: { wrapper: 'rounded-full' }
		},
		shadow: {
			none: { wrapper: 'shadow-none' },
			sm: { wrapper: 'shadow-small' },
			md: { wrapper: 'shadow-medium' },
			lg: { wrapper: 'shadow-large' }
		},
		hideHeader: {
			true: { thead: 'hidden' },
			false: {}
		},
		isStriped: {
			true: { tr: 'even:bg-default-50/70 dark:even:bg-content2/35' },
			false: {}
		},
		isCompact: {
			true: { td: 'py-2 px-3 text-tiny', th: 'h-8 px-3' },
			false: {}
		},
		isHeaderSticky: {
			true: { thead: 'sticky top-0 z-20 backdrop-blur-md bg-content2/85' },
			false: {}
		},
		isSelectable: {
			true: { tr: 'cursor-pointer hover:bg-default-100/60' },
			false: { tr: 'hover:bg-default-50/80 dark:hover:bg-content2/40' }
		},
		removeWrapper: {
			true: { wrapper: 'border-none shadow-none bg-transparent rounded-none' },
			false: {}
		}
	},
	defaultVariants: {
		color: 'primary',
		layout: 'auto',
		radius: 'lg',
		shadow: 'none',
		hideHeader: false,
		isStriped: false,
		isCompact: false,
		isHeaderSticky: false,
		isSelectable: false,
		removeWrapper: false
	}
});

export type TableVariantProps = VariantProps<typeof tableVariants>;
export type TableSlots = keyof ReturnType<typeof tableVariants>;
