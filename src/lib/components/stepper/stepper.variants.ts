import { tv, type VariantProps } from '../../utils/tv.js';

export const stepperVariants = tv({
	slots: {
		base: 'w-full flex',
		step: 'relative flex min-w-0',
		trigger: [
			'group flex items-center text-left outline-none rounded-medium transition-colors duration-150',
			'focus-visible:avelix-focus-ring'
		],
		indicator: [
			'rounded-full border font-semibold inline-flex items-center justify-center shrink-0',
			'transition-all duration-200 ease-avelix tabular-nums'
		],
		labelWrap: 'min-w-0 flex flex-col',
		title: 'font-medium tracking-tight truncate transition-colors',
		description: 'text-default-400 truncate',
		connector: 'rounded-full bg-default-200/80 dark:bg-default-100 overflow-hidden',
		connectorFill: 'h-full w-full transition-all duration-300 ease-avelix'
	},
	variants: {
		size: {
			sm: {
				trigger: 'gap-2',
				indicator: 'size-6 text-[11px]',
				title: 'text-tiny',
				description: 'text-[11px]'
			},
			md: {
				trigger: 'gap-2.5',
				indicator: 'size-8 text-tiny',
				title: 'text-small',
				description: 'text-tiny'
			},
			lg: {
				trigger: 'gap-3',
				indicator: 'size-10 text-small',
				title: 'text-medium',
				description: 'text-tiny'
			}
		},
		orientation: {
			horizontal: {
				base: 'flex-row items-center gap-2.5',
				step: 'items-center min-w-0'
			},
			vertical: {
				base: 'flex-col gap-0',
				step: 'flex-col items-stretch'
			}
		},
		variant: {
			solid: {},
			flat: {},
			bordered: {}
		},
		radius: {
			none: { trigger: 'rounded-none' },
			sm: { trigger: 'rounded-small' },
			md: { trigger: 'rounded-medium' },
			lg: { trigger: 'rounded-large' },
			full: { trigger: 'rounded-full' }
		}
	},
	defaultVariants: {
		size: 'md',
		orientation: 'horizontal',
		variant: 'solid',
		radius: 'md'
	}
});

export type StepperVariantProps = VariantProps<typeof stepperVariants>;
export type StepperSlots = keyof ReturnType<typeof stepperVariants>;
