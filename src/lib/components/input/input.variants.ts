import { tv, type VariantProps } from '../../utils/tv.js';

export const inputVariants = tv({
	slots: {
		base: 'group flex flex-col data-[hidden=true]:hidden w-full',
		label: [
			'pointer-events-none origin-top-left rtl:origin-top-right subpixel-antialiased block text-small font-medium text-foreground',
			'transition-all duration-200 ease-avelix'
		],
		mainWrapper: 'h-full flex flex-col w-full',
		inputWrapper: [
			'relative w-full inline-flex tap-highlight-transparent flex-row items-center px-3 gap-2',
			'transition-all duration-150 ease-avelix cursor-text outline-none'
		],
		innerWrapper: 'inline-flex w-full items-center h-full box-border min-w-0',
		input: [
			'w-full font-normal bg-transparent !outline-none placeholder:text-default-400 focus-visible:outline-none',
			'text-small text-foreground leading-normal',
			'file:bg-transparent file:border-0 file:text-small file:font-medium'
		],
		clearButton: [
			'p-1 -m-1 z-10 hidden group-data-[filled=true]:inline-flex items-center justify-center select-none transition-opacity',
			'text-default-400 hover:text-foreground cursor-pointer active:opacity-disabled rounded-full',
			'focus-visible:avelix-focus-ring shrink-0'
		],
		helperWrapper: 'hidden group-data-[has-helper=true]:flex pt-1.5 px-0.5 relative flex-col gap-1',
		description: 'text-tiny text-default-400 leading-snug',
		errorMessage: 'text-tiny text-danger leading-snug'
	},
	variants: {
		variant: {
			flat: {
				inputWrapper: [
					'bg-default-100 border border-transparent shadow-xs',
					'hover:bg-default-200/70',
					'focus-within:bg-content1 focus-within:border-default-300',
					'group-data-[focus=true]:bg-content1 group-data-[focus=true]:border-default-300',
					'group-data-[open=true]:bg-content1 group-data-[open=true]:border-default-300'
				]
			},
			faded: {
				inputWrapper: [
					'bg-default-100 border-[1.5px] border-default-200 shadow-xs',
					'hover:border-default-300',
					'focus-within:border-default-foreground',
					'group-data-[focus=true]:border-default-foreground',
					'group-data-[open=true]:border-default-foreground'
				]
			},
			bordered: {
				inputWrapper: [
					'bg-content1/80 dark:bg-content1/50 border-[1.5px] border-default-200 shadow-xs',
					'hover:border-default-400',
					'focus-within:border-default-foreground',
					'group-data-[focus=true]:border-default-foreground',
					'group-data-[open=true]:border-default-foreground'
				]
			},
			underlined: {
				inputWrapper: [
					'!px-1 !pb-0 relative box-border border-b-2 border-default-200 rounded-none bg-transparent shadow-none',
					'hover:border-default-400',
					"after:content-[''] after:w-0 after:origin-center after:bg-default-foreground after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-[2px] after:h-[2px] after:transition-all after:duration-250",
					'focus-within:after:w-full group-data-[focus=true]:after:w-full group-data-[open=true]:after:w-full'
				]
			}
		},
		color: {
			default: {},
			primary: {},
			secondary: {},
			success: {},
			warning: {},
			danger: {}
		},
		size: {
			sm: {
				label: 'text-tiny',
				inputWrapper: 'h-8 min-h-8 px-2.5 rounded-small',
				input: 'text-tiny'
			},
			md: {
				label: 'text-small',
				inputWrapper: 'h-10 min-h-10 px-3 rounded-medium',
				input: 'text-small'
			},
			lg: {
				label: 'text-small',
				inputWrapper: 'h-12 min-h-12 px-3.5 rounded-large',
				input: 'text-medium'
			}
		},
		radius: {
			none: { inputWrapper: 'rounded-none' },
			sm: { inputWrapper: 'rounded-small' },
			md: { inputWrapper: 'rounded-medium' },
			lg: { inputWrapper: 'rounded-large' },
			full: { inputWrapper: 'rounded-full' }
		},
		labelPlacement: {
			outside: {
				base: 'gap-1.5',
				label: 'static pointer-events-auto text-foreground'
			},
			'outside-left': {
				base: 'flex-row items-center flex-nowrap gap-3',
				label: 'static pointer-events-auto text-foreground shrink-0',
				mainWrapper: 'flex-1'
			},
			inside: {
				label: 'absolute z-10 cursor-text start-3 top-1/2 -translate-y-1/2 text-default-500 font-normal',
				inputWrapper: 'flex-row items-center'
			}
		},
		isInvalid: {
			true: {
				label: '!text-danger',
				input: '!placeholder:text-danger/60 !text-danger'
			},
			false: {}
		},
		isDisabled: {
			true: {
				base: 'opacity-disabled pointer-events-none',
				inputWrapper: 'pointer-events-none',
				label: 'pointer-events-none'
			},
			false: {}
		},
		isMultiline: {
			true: {
				inputWrapper: '!h-auto py-2.5 items-start'
			},
			false: {}
		}
	},
	compoundVariants: [
		// Inside label heights & floating shift (always keeps flex-row items-center!)
		{ labelPlacement: 'inside', size: 'sm', class: { inputWrapper: 'h-12 min-h-12', label: 'start-2.5' } },
		{ labelPlacement: 'inside', size: 'md', class: { inputWrapper: 'h-14 min-h-14' } },
		{ labelPlacement: 'inside', size: 'lg', class: { inputWrapper: 'h-16 min-h-16', label: 'start-3.5' } },
		{
			labelPlacement: 'inside',
			class: {
				label:
					'group-data-[filled-within=true]:top-2 group-data-[filled-within=true]:translate-y-0 group-data-[filled-within=true]:text-[11px] group-data-[filled-within=true]:leading-tight group-data-[filled-within=true]:text-default-500'
			}
		},
		{
			labelPlacement: 'inside',
			isMultiline: true,
			class: {
				label: 'top-3 translate-y-0 group-data-[filled-within=true]:top-2'
			}
		},
		// Underlined radius must stay none
		{ variant: 'underlined', class: { inputWrapper: '!rounded-none' } },

		// Color focus borders + subtle AvelixUI v3 focus ring
		{
			variant: ['flat', 'bordered', 'faded'],
			color: 'default',
			class: {
				inputWrapper:
					'focus-within:ring-2 focus-within:ring-default/25 group-data-[focus=true]:ring-2 group-data-[focus=true]:ring-default/25 group-data-[open=true]:ring-2 group-data-[open=true]:ring-default/25'
			}
		},
		{
			variant: ['flat', 'bordered', 'faded'],
			color: 'primary',
			class: {
				inputWrapper:
					'focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 group-data-[focus=true]:border-primary group-data-[focus=true]:ring-2 group-data-[focus=true]:ring-primary/20 group-data-[open=true]:border-primary group-data-[open=true]:ring-2 group-data-[open=true]:ring-primary/20'
			}
		},
		{
			variant: ['flat', 'bordered', 'faded'],
			color: 'secondary',
			class: {
				inputWrapper:
					'focus-within:border-secondary focus-within:ring-2 focus-within:ring-secondary/20 group-data-[focus=true]:border-secondary group-data-[focus=true]:ring-2 group-data-[focus=true]:ring-secondary/20 group-data-[open=true]:border-secondary group-data-[open=true]:ring-2 group-data-[open=true]:ring-secondary/20'
			}
		},
		{
			variant: ['flat', 'bordered', 'faded'],
			color: 'success',
			class: {
				inputWrapper:
					'focus-within:border-success focus-within:ring-2 focus-within:ring-success/20 group-data-[focus=true]:border-success group-data-[focus=true]:ring-2 group-data-[focus=true]:ring-success/20 group-data-[open=true]:border-success group-data-[open=true]:ring-2 group-data-[open=true]:ring-success/20'
			}
		},
		{
			variant: ['flat', 'bordered', 'faded'],
			color: 'warning',
			class: {
				inputWrapper:
					'focus-within:border-warning focus-within:ring-2 focus-within:ring-warning/20 group-data-[focus=true]:border-warning group-data-[focus=true]:ring-2 group-data-[focus=true]:ring-warning/20 group-data-[open=true]:border-warning group-data-[open=true]:ring-2 group-data-[open=true]:ring-warning/20'
			}
		},
		{
			variant: ['flat', 'bordered', 'faded'],
			color: 'danger',
			class: {
				inputWrapper:
					'focus-within:border-danger focus-within:ring-2 focus-within:ring-danger/20 group-data-[focus=true]:border-danger group-data-[focus=true]:ring-2 group-data-[focus=true]:ring-danger/20 group-data-[open=true]:border-danger group-data-[open=true]:ring-2 group-data-[open=true]:ring-danger/20'
			}
		},

		{ variant: 'underlined', color: 'primary', class: { inputWrapper: 'after:bg-primary' } },
		{ variant: 'underlined', color: 'secondary', class: { inputWrapper: 'after:bg-secondary' } },
		{ variant: 'underlined', color: 'success', class: { inputWrapper: 'after:bg-success' } },
		{ variant: 'underlined', color: 'warning', class: { inputWrapper: 'after:bg-warning' } },
		{ variant: 'underlined', color: 'danger', class: { inputWrapper: 'after:bg-danger' } },

		// Invalid overrides
		{
			isInvalid: true,
			variant: 'flat',
			class: {
				inputWrapper:
					'bg-danger-50/70 dark:bg-danger-50/30 border-danger/50 hover:bg-danger-100/60 focus-within:!border-danger focus-within:!ring-danger/20'
			}
		},
		{
			isInvalid: true,
			variant: ['bordered', 'faded'],
			class: {
				inputWrapper:
					'!border-danger focus-within:!border-danger focus-within:!ring-danger/20 group-data-[focus=true]:!border-danger'
			}
		},
		{
			isInvalid: true,
			variant: 'underlined',
			class: { inputWrapper: 'border-danger after:bg-danger' }
		}
	],
	defaultVariants: {
		variant: 'flat',
		color: 'primary',
		size: 'md',
		labelPlacement: 'outside',
		isInvalid: false,
		isDisabled: false,
		isMultiline: false
	}
});

export type InputVariantProps = VariantProps<typeof inputVariants>;
export type InputSlots = keyof ReturnType<typeof inputVariants>;
