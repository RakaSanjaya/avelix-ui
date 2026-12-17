import { tv, type VariantProps } from '../../utils/tv.js';

export const drawerVariants = tv({
	slots: {
		wrapper: 'fixed inset-0 z-50 flex',
		base: 'relative z-50 flex flex-col bg-content1 text-foreground outline-none shadow-large overflow-hidden',
		backdrop: 'fixed inset-0 z-50',
		header: 'flex py-4 px-6 flex-initial text-large font-semibold border-b border-divider/60',
		body: 'flex flex-1 flex-col gap-3 px-6 py-4 overflow-y-auto',
		footer: 'flex flex-row gap-2 px-6 py-4 justify-end border-t border-divider/60',
		closeButton: [
			'absolute appearance-none select-none top-2.5 end-2.5 p-2 text-foreground-500 rounded-full',
			'hover:bg-default-100 active:bg-default-200 tap-highlight-transparent cursor-pointer',
			'outline-none focus-visible:avelix-focus-ring transition-colors'
		]
	},
	variants: {
		placement: {
			right: { wrapper: 'justify-end', base: 'h-full' },
			left: { wrapper: 'justify-start', base: 'h-full' },
			top: { wrapper: 'items-start', base: 'w-full' },
			bottom: { wrapper: 'items-end', base: 'w-full' }
		},
		size: {
			xs: {},
			sm: {},
			md: {},
			lg: {},
			xl: {},
			'2xl': {},
			full: {}
		},
		backdrop: {
			transparent: { backdrop: 'bg-transparent' },
			opaque: { backdrop: 'bg-overlay/50' },
			blur: { backdrop: 'backdrop-blur-md backdrop-saturate-150 bg-overlay/30' }
		},
		radius: {
			none: { base: 'rounded-none' },
			sm: {},
			md: {},
			lg: {},
			full: {}
		}
	},
	compoundVariants: [
		{ placement: ['left', 'right'], size: 'xs', class: { base: 'w-full max-w-xs' } },
		{ placement: ['left', 'right'], size: 'sm', class: { base: 'w-full max-w-sm' } },
		{ placement: ['left', 'right'], size: 'md', class: { base: 'w-full max-w-md' } },
		{ placement: ['left', 'right'], size: 'lg', class: { base: 'w-full max-w-lg' } },
		{ placement: ['left', 'right'], size: 'xl', class: { base: 'w-full max-w-xl' } },
		{ placement: ['left', 'right'], size: '2xl', class: { base: 'w-full max-w-2xl' } },
		{ placement: ['left', 'right'], size: 'full', class: { base: 'w-screen max-w-screen rounded-none' } },

		{ placement: ['top', 'bottom'], size: 'xs', class: { base: 'max-h-[25vh]' } },
		{ placement: ['top', 'bottom'], size: 'sm', class: { base: 'max-h-[35vh]' } },
		{ placement: ['top', 'bottom'], size: 'md', class: { base: 'max-h-[50vh]' } },
		{ placement: ['top', 'bottom'], size: 'lg', class: { base: 'max-h-[65vh]' } },
		{ placement: ['top', 'bottom'], size: 'xl', class: { base: 'max-h-[80vh]' } },
		{ placement: ['top', 'bottom'], size: '2xl', class: { base: 'max-h-[90vh]' } },
		{ placement: ['top', 'bottom'], size: 'full', class: { base: 'h-screen max-h-screen rounded-none' } },

		{ placement: 'right', radius: 'sm', class: { base: 'rounded-s-small' } },
		{ placement: 'right', radius: 'md', class: { base: 'rounded-s-medium' } },
		{ placement: 'right', radius: 'lg', class: { base: 'rounded-s-large' } },
		{ placement: 'right', radius: 'full', class: { base: 'rounded-s-full' } },
		{ placement: 'left', radius: 'sm', class: { base: 'rounded-e-small' } },
		{ placement: 'left', radius: 'md', class: { base: 'rounded-e-medium' } },
		{ placement: 'left', radius: 'lg', class: { base: 'rounded-e-large' } },
		{ placement: 'left', radius: 'full', class: { base: 'rounded-e-full' } },
		{ placement: 'top', radius: 'sm', class: { base: 'rounded-b-small' } },
		{ placement: 'top', radius: 'md', class: { base: 'rounded-b-medium' } },
		{ placement: 'top', radius: 'lg', class: { base: 'rounded-b-large' } },
		{ placement: 'top', radius: 'full', class: { base: 'rounded-b-full' } },
		{ placement: 'bottom', radius: 'sm', class: { base: 'rounded-t-small' } },
		{ placement: 'bottom', radius: 'md', class: { base: 'rounded-t-medium' } },
		{ placement: 'bottom', radius: 'lg', class: { base: 'rounded-t-large' } },
		{ placement: 'bottom', radius: 'full', class: { base: 'rounded-t-full' } }
	],
	defaultVariants: {
		placement: 'right',
		size: 'md',
		backdrop: 'opaque',
		radius: 'lg'
	}
});

export type DrawerVariantProps = VariantProps<typeof drawerVariants>;
export type DrawerSlots = keyof ReturnType<typeof drawerVariants>;
