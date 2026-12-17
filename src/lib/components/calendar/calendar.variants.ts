import { tv, type VariantProps } from '../../utils/tv.js';

export const calendarVariants = tv({
	slots: {
		base: 'relative w-fit max-w-full bg-content1 border border-divider/70 rounded-large select-none p-3.5 text-foreground',
		headerWrapper: 'flex items-center justify-between gap-2 pb-2.5 mb-1.5 border-b border-divider/40',
		header: 'flex w-full items-center justify-between gap-2',
		title: 'text-small font-semibold tracking-tight text-foreground capitalize',
		prevButton: 'size-7 inline-flex items-center justify-center rounded-full border border-divider/50 bg-content2/60 text-default-500 hover:bg-default-100 hover:text-foreground cursor-pointer transition-colors outline-none focus-visible:avelix-focus-ring',
		nextButton: 'size-7 inline-flex items-center justify-center rounded-full border border-divider/50 bg-content2/60 text-default-500 hover:bg-default-100 hover:text-foreground cursor-pointer transition-colors outline-none focus-visible:avelix-focus-ring',
		gridWrapper: 'flex flex-col sm:flex-row gap-4',
		grid: 'w-full border-collapse',
		gridHeader: '',
		gridHeaderRow: 'flex justify-center pb-1',
		gridHeaderCell: 'w-9 h-7 flex items-center justify-center text-[11px] font-medium uppercase tracking-wider text-default-400',
		gridBody: '',
		gridBodyRow: 'flex justify-center mt-0.5',
		cell: 'p-0.5 text-center',
		cellButton: [
			'w-9 h-9 flex items-center justify-center rounded-full text-small font-normal tabular-nums cursor-pointer outline-none',
			'transition-all duration-150 tap-highlight-transparent text-foreground',
			'hover:bg-default-100 focus-visible:avelix-focus-ring',
			'[&[data-today]:not([data-selected])]:font-semibold [&[data-today]:not([data-selected])]:ring-1 [&[data-today]:not([data-selected])]:ring-primary/50 [&[data-today]:not([data-selected])]:bg-primary/10 [&[data-today]:not([data-selected])]:text-primary',
			'data-[outside-month]:text-default-300 data-[outside-month]:pointer-events-none',
			'data-[disabled]:text-default-300 data-[disabled]:line-through data-[disabled]:pointer-events-none',
			'data-[unavailable]:text-danger/60 data-[unavailable]:line-through data-[unavailable]:pointer-events-none'
		]
	},
	variants: {
		color: {
			default: {
				cellButton:
					'data-[selected]:!bg-foreground data-[selected]:!text-background data-[selected]:hover:!bg-foreground data-[selected]:font-semibold data-[selected]:ring-0'
			},
			primary: {
				cellButton:
					'data-[selected]:!bg-primary data-[selected]:!text-primary-foreground data-[selected]:hover:!bg-primary data-[selected]:font-semibold data-[selected]:ring-0 data-[selected]:shadow-xs'
			},
			secondary: {
				cellButton:
					'data-[selected]:!bg-secondary data-[selected]:!text-secondary-foreground data-[selected]:hover:!bg-secondary data-[selected]:font-semibold data-[selected]:ring-0'
			},
			success: {
				cellButton:
					'data-[selected]:!bg-success data-[selected]:!text-success-foreground data-[selected]:hover:!bg-success data-[selected]:font-semibold data-[selected]:ring-0'
			},
			warning: {
				cellButton:
					'data-[selected]:!bg-warning data-[selected]:!text-warning-foreground data-[selected]:hover:!bg-warning data-[selected]:font-semibold data-[selected]:ring-0'
			},
			danger: {
				cellButton:
					'data-[selected]:!bg-danger data-[selected]:!text-danger-foreground data-[selected]:hover:!bg-danger data-[selected]:font-semibold data-[selected]:ring-0'
			}
		},
		radius: {
			none: { base: 'rounded-none' },
			sm: { base: 'rounded-small' },
			md: { base: 'rounded-medium' },
			lg: { base: 'rounded-large' },
			full: { base: 'rounded-full' }
		}
	},
	defaultVariants: {
		color: 'primary',
		radius: 'lg'
	}
});

export type CalendarVariantProps = VariantProps<typeof calendarVariants>;
export type CalendarSlots = keyof ReturnType<typeof calendarVariants>;
