import { tv, type VariantProps } from '../../utils/tv.js';

export const chatVariants = tv({
	slots: {
		base: [
			'flex flex-col w-full bg-content1 border border-divider/60 overflow-hidden',
			'text-foreground'
		],
		header: 'flex items-center justify-between gap-3 px-4 py-3 border-b border-divider/60 bg-content1/80 backdrop-blur-md shrink-0',
		body: 'relative flex-1 min-h-0 flex flex-col',
		messages: 'flex-1 px-4 py-5 space-y-5',
		emptyState: 'flex-1 h-full w-full flex flex-col items-center justify-center text-center p-6 gap-4 bg-content2/35',
		footer: 'p-3 pt-2 border-t border-divider/50 bg-content1/90 backdrop-blur-md shrink-0',
		composer: [
			'relative flex flex-col w-full rounded-large bg-default-100/80 dark:bg-content2/80 border border-divider/60',
			'focus-within:bg-content1 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20',
			'transition-all duration-150 ease-avelix'
		],
		textarea: [
			'w-full resize-none bg-transparent px-3.5 pt-3 pb-2 text-small text-foreground placeholder:text-default-400',
			'outline-none leading-relaxed max-h-40'
		],
		composerToolbar: 'flex items-center justify-between gap-2 px-2.5 pb-2 pt-1',
		messageRow: 'group flex items-start gap-3 w-full',
		messageContentWrap: 'flex flex-col gap-1 max-w-[82%] min-w-0',
		messageHeader: 'flex items-center gap-2 text-tiny text-default-400 px-0.5',
		messageBubble: 'px-3.5 py-2.5 text-small leading-relaxed break-words transition-colors',
		messageActions: 'flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity pt-0.5'
	},
	variants: {
		radius: {
			none: { base: 'rounded-none', composer: 'rounded-none' },
			sm: { base: 'rounded-small', composer: 'rounded-small' },
			md: { base: 'rounded-medium', composer: 'rounded-medium' },
			lg: { base: 'rounded-large', composer: 'rounded-large' },
			full: { base: 'rounded-full', composer: 'rounded-full' }
		},
		shadow: {
			none: { base: 'shadow-none' },
			sm: { base: 'shadow-small' },
			md: { base: 'shadow-medium' },
			lg: { base: 'shadow-large' }
		},
		variant: {
			bordered: { base: 'bg-content1 border border-divider/60' },
			flat: { base: 'bg-content1/60 border-transparent' },
			minimal: { base: 'bg-transparent border-transparent shadow-none' }
		}
	},
	defaultVariants: {
		radius: 'lg',
		shadow: 'none',
		variant: 'bordered'
	}
});

export type ChatVariantProps = VariantProps<typeof chatVariants>;
export type ChatSlots = keyof ReturnType<typeof chatVariants>;
