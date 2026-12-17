import { tv, type VariantProps } from '../../utils/tv.js';

export const chatToolCallVariants = tv({
	slots: {
		base: [
			'w-full rounded-large border border-divider/60 bg-content1/80 overflow-hidden',
			'transition-colors duration-150 ease-avelix'
		],
		trigger: [
			'w-full flex items-center justify-between gap-2.5 px-3 py-2 text-left cursor-pointer',
			'hover:bg-default-100/70 transition-colors outline-none focus-visible:avelix-focus-ring'
		],
		statusDot: 'size-2 rounded-full shrink-0',
		titleWrap: 'flex items-center gap-2 min-w-0 flex-1',
		title: 'text-tiny font-medium text-foreground truncate',
		duration: 'text-[11px] font-mono text-default-400 tabular-nums shrink-0',
		content: 'px-3 py-2.5 border-t border-divider/50 bg-content2/50 text-tiny text-default-600'
	},
	variants: {
		status: {
			pending: { statusDot: 'bg-default-400' },
			running: { statusDot: 'bg-primary animate-pulse' },
			success: { statusDot: 'bg-success' },
			error: {
				base: 'border-danger/40 bg-danger-50/30 dark:bg-danger-50/10',
				statusDot: 'bg-danger'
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
		status: 'running',
		radius: 'lg'
	}
});

export type ChatToolCallVariantProps = VariantProps<typeof chatToolCallVariants>;
export type ChatToolCallSlots = keyof ReturnType<typeof chatToolCallVariants>;
