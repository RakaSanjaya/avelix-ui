import { tv, type VariantProps } from '../../utils/tv.js';

export const modalVariants = tv({
	slots: {
		wrapper: 'fixed inset-0 z-50 flex w-screen justify-center overflow-x-auto p-3 sm:p-4',
		base: [
			'relative z-50 flex flex-col w-full bg-content1 border border-divider/70 outline-none box-border sm:my-12 text-foreground',
			'transition-all duration-200'
		],
		backdrop: 'fixed inset-0 z-50 transition-opacity duration-200',
		header: 'flex flex-col gap-0.5 px-6 pt-5 pb-3.5 pe-12 flex-initial text-medium font-semibold tracking-tight text-foreground border-b border-divider/50 shrink-0',
		body: 'flex flex-1 flex-col gap-3 px-6 py-4 text-small text-default-600 leading-relaxed',
		footer: 'flex flex-row items-center gap-2 px-6 py-3.5 justify-end border-t border-divider/50 bg-content2/40 shrink-0',
		closeButton: [
			'absolute appearance-none select-none top-3.5 end-3.5 size-8 inline-flex items-center justify-center text-default-400 rounded-full z-10',
			'hover:text-foreground hover:bg-default-100 active:bg-default-200 tap-highlight-transparent cursor-pointer',
			'outline-none focus-visible:avelix-focus-ring transition-colors'
		]
	},
	variants: {
		size: {
			xs: { base: 'max-w-xs' },
			sm: { base: 'max-w-sm' },
			md: { base: 'max-w-md' },
			lg: { base: 'max-w-lg' },
			xl: { base: 'max-w-xl' },
			'2xl': { base: 'max-w-2xl' },
			'3xl': { base: 'max-w-3xl' },
			'4xl': { base: 'max-w-4xl' },
			'5xl': { base: 'max-w-5xl' },
			full: { wrapper: 'p-0 sm:p-0', base: 'my-0 sm:my-0 max-w-full h-[100dvh] !rounded-none border-0' }
		},
		radius: {
			none: { base: 'rounded-none' },
			sm: { base: 'rounded-small' },
			md: { base: 'rounded-medium' },
			lg: { base: 'rounded-large' },
			full: { base: 'rounded-full' }
		},
		backdrop: {
			transparent: { backdrop: 'bg-transparent' },
			opaque: { backdrop: 'bg-black/50 dark:bg-black/65' },
			blur: { backdrop: 'backdrop-blur-md backdrop-saturate-150 bg-black/35 dark:bg-black/55' }
		},
		shadow: {
			none: { base: 'shadow-none' },
			sm: { base: 'shadow-small' },
			md: { base: 'shadow-medium' },
			lg: { base: 'shadow-large' }
		},
		placement: {
			auto: { wrapper: 'items-end sm:items-center' },
			center: { wrapper: 'items-center' },
			top: { wrapper: 'items-start' },
			'top-center': { wrapper: 'items-start sm:items-center' },
			bottom: { wrapper: 'items-end' },
			'bottom-center': { wrapper: 'items-end sm:items-center' }
		},
		scrollBehavior: {
			normal: { base: 'overflow-hidden' },
			inside: { base: 'max-h-[calc(100%_-_6rem)] overflow-hidden', body: 'overflow-y-auto' },
			outside: { wrapper: 'items-start sm:items-start overflow-y-auto', base: 'my-12 overflow-hidden' }
		}
	},
	defaultVariants: {
		size: 'md',
		radius: 'lg',
		backdrop: 'opaque',
		shadow: 'lg',
		placement: 'auto',
		scrollBehavior: 'normal'
	}
});

export type ModalVariantProps = VariantProps<typeof modalVariants>;
export type ModalSlots = keyof ReturnType<typeof modalVariants>;
