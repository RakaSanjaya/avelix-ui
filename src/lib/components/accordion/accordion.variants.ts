import { tv, type VariantProps } from '../../utils/tv.js';

export const accordionVariants = tv({
	slots: {
		base: 'px-2 w-full',
		item: 'group',
		heading: 'flex',
		trigger: [
			'flex py-4 w-full h-full gap-3 items-center tap-highlight-transparent outline-none cursor-pointer',
			'focus-visible:avelix-focus-ring rounded-small transition-opacity',
			'data-[disabled=true]:opacity-disabled data-[disabled=true]:pointer-events-none'
		],
		startContent: 'shrink-0',
		titleWrapper: 'flex-1 flex flex-col text-start',
		title: 'text-foreground text-large',
		subtitle: 'text-small text-default-500 font-normal',
		indicator: 'text-default-400 transition-transform duration-200 -rotate-90 group-data-[open=true]:rotate-0',
		contentWrapper:
			'grid grid-rows-[0fr] transition-[grid-template-rows] duration-250 ease-avelix group-data-[open=true]:grid-rows-[1fr]',
		content: 'overflow-hidden',
		contentInner: 'py-2 pt-0 text-small text-default-600'
	},
	variants: {
		variant: {
			light: {
				base: 'px-2'
			},
			shadow: {
				base: 'px-4 bg-content1 shadow-medium rounded-medium'
			},
			bordered: {
				base: 'px-4 border-medium border-divider rounded-medium'
			},
			splitted: {
				base: 'flex flex-col gap-2 px-0',
				item: 'px-4 bg-content1 shadow-medium rounded-medium'
			}
		},
		isCompact: {
			true: {
				trigger: 'py-2',
				title: 'text-medium',
				subtitle: 'text-small',
				indicator: 'text-medium'
			},
			false: {}
		},
		showDivider: {
			true: {},
			false: {}
		},
		radius: {
			none: { base: 'rounded-none', item: 'rounded-none', trigger: 'rounded-none' },
			sm: { base: 'rounded-small', item: 'rounded-small', trigger: 'rounded-small' },
			md: { base: 'rounded-medium', item: 'rounded-medium', trigger: 'rounded-medium' },
			lg: { base: 'rounded-large', item: 'rounded-large', trigger: 'rounded-large' },
			full: { base: 'rounded-full', item: 'rounded-full', trigger: 'rounded-full' }
		}
	},
	compoundVariants: [
		{
			variant: ['light', 'shadow', 'bordered'],
			showDivider: true,
			class: { item: 'border-b border-divider last:border-b-0' }
		}
	],
	defaultVariants: {
		variant: 'light',
		isCompact: false,
		showDivider: true,
		radius: 'md'
	}
});

export type AccordionVariantProps = VariantProps<typeof accordionVariants>;
export type AccordionSlots = keyof ReturnType<typeof accordionVariants>;
