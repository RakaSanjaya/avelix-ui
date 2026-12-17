import { tv, type VariantProps } from '../../utils/tv.js';

export const tabsVariants = tv({
	slots: {
		base: 'inline-flex',
		tabList: 'flex p-1 h-fit gap-1 items-center flex-nowrap overflow-x-auto scrollbar-hide relative',
		tab: [
			'z-10 shrink-0 px-3 py-1 flex group relative justify-center items-center cursor-pointer font-medium',
			'transition-colors duration-150 tap-highlight-transparent select-none outline-none',
			'focus-visible:avelix-focus-ring',
			'disabled:opacity-40 disabled:cursor-not-allowed data-[disabled]:opacity-40 data-[disabled]:pointer-events-none'
		],
		tabContent: 'relative z-10 text-inherit whitespace-nowrap transition-colors inline-flex items-center gap-1.5',
		cursor: 'absolute z-0 transition-all duration-200 ease-avelix pointer-events-none',
		panel: 'py-3 px-0.5 outline-none focus-visible:avelix-focus-ring'
	},
	variants: {
		variant: {
			solid: {
				tabList: 'bg-default-100/90 border border-divider/50',
				cursor: 'bg-content1 border border-divider/60'
			},
			bordered: {
				tabList: 'bg-transparent border border-divider/80',
				cursor: 'bg-default-100'
			},
			light: {
				tabList: 'bg-transparent p-0 gap-1',
				cursor: 'bg-default-100'
			},
			underlined: {
				tabList: 'bg-transparent rounded-none border-b border-divider/70 p-0 gap-5',
				tab: 'px-1 py-2 rounded-none',
				cursor: 'h-[2px] bottom-0 top-auto rounded-full bg-foreground'
			}
		},
		color: {
			default: { tab: 'text-default-500 hover:text-default-700 data-[state=active]:text-foreground' },
			primary: { tab: 'text-default-500 hover:text-default-700 data-[state=active]:text-primary-foreground' },
			secondary: { tab: 'text-default-500 hover:text-default-700 data-[state=active]:text-secondary-foreground' },
			success: { tab: 'text-default-500 hover:text-default-700 data-[state=active]:text-success-foreground' },
			warning: { tab: 'text-default-500 hover:text-default-700 data-[state=active]:text-warning-foreground' },
			danger: { tab: 'text-default-500 hover:text-default-700 data-[state=active]:text-danger-foreground' }
		},
		size: {
			sm: { tab: 'h-7 px-2.5 text-tiny' },
			md: { tab: 'h-8 px-3 text-small' },
			lg: { tab: 'h-9 px-3.5 text-medium' }
		},
		radius: {
			none: { tabList: 'rounded-none', tab: 'rounded-none', cursor: 'rounded-none' },
			sm: { tabList: 'rounded-small', tab: 'rounded-small', cursor: 'rounded-small' },
			md: { tabList: 'rounded-medium', tab: 'rounded-small', cursor: 'rounded-small' },
			lg: { tabList: 'rounded-large', tab: 'rounded-medium', cursor: 'rounded-medium' },
			full: { tabList: 'rounded-full', tab: 'rounded-full', cursor: 'rounded-full' }
		},
		fullWidth: {
			true: { base: 'w-full', tabList: 'w-full', tab: 'flex-1' },
			false: {}
		},
		isVertical: {
			true: { base: 'flex-row gap-4', tabList: 'flex-col h-fit items-stretch', tab: 'justify-start' },
			false: { base: 'flex-col' }
		}
	},
	compoundVariants: [
		{ variant: 'solid', color: 'default', class: { cursor: 'bg-content1 border border-divider/60' } },
		{ variant: ['bordered', 'light'], color: 'default', class: { cursor: 'bg-default-100 border-transparent' } },
		{ variant: ['solid', 'bordered', 'light'], color: 'primary', class: { cursor: 'bg-primary border-transparent' } },
		{ variant: ['solid', 'bordered', 'light'], color: 'secondary', class: { cursor: 'bg-secondary border-transparent' } },
		{ variant: ['solid', 'bordered', 'light'], color: 'success', class: { cursor: 'bg-success border-transparent' } },
		{ variant: ['solid', 'bordered', 'light'], color: 'warning', class: { cursor: 'bg-warning border-transparent' } },
		{ variant: ['solid', 'bordered', 'light'], color: 'danger', class: { cursor: 'bg-danger border-transparent' } },

		{ variant: 'underlined', isVertical: true, class: { tabList: 'border-b-0 border-e border-divider/70 pe-2 gap-1', tab: 'px-2.5 py-1.5' } },

		{ variant: 'underlined', color: 'default', class: { cursor: 'bg-foreground', tab: 'data-[state=active]:text-foreground' } },
		{ variant: 'underlined', color: 'primary', class: { cursor: 'bg-primary', tab: 'data-[state=active]:text-primary' } },
		{ variant: 'underlined', color: 'secondary', class: { cursor: 'bg-secondary', tab: 'data-[state=active]:text-secondary' } },
		{ variant: 'underlined', color: 'success', class: { cursor: 'bg-success', tab: 'data-[state=active]:text-success' } },
		{ variant: 'underlined', color: 'warning', class: { cursor: 'bg-warning', tab: 'data-[state=active]:text-warning' } },
		{ variant: 'underlined', color: 'danger', class: { cursor: 'bg-danger', tab: 'data-[state=active]:text-danger' } }
	],
	defaultVariants: {
		variant: 'solid',
		color: 'default',
		size: 'md',
		radius: 'md',
		fullWidth: false,
		isVertical: false
	}
});

export type TabsVariantProps = VariantProps<typeof tabsVariants>;
export type TabsSlots = keyof ReturnType<typeof tabsVariants>;
