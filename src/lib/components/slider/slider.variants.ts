import { tv, type VariantProps } from '../../utils/tv.js';

export const sliderVariants = tv({
	slots: {
		base: 'flex flex-col w-full gap-1',
		labelWrapper: 'w-full flex justify-between items-center',
		label: 'text-foreground',
		value: 'text-foreground font-medium',
		trackWrapper: 'relative flex gap-2 items-center',
		track: 'flex w-full relative rounded-full bg-default-300/50 cursor-pointer touch-none select-none',
		filler: 'h-full absolute rounded-full',
		thumb: [
			'flex justify-center items-center rounded-full shadow-small cursor-grab active:cursor-grabbing outline-none',
			'before:absolute before:w-11 before:h-11 before:rounded-full',
			'after:shadow-small after:bg-background after:rounded-full after:transition-transform after:duration-150',
			'hover:after:scale-95 active:after:scale-80 focus-visible:avelix-focus-ring'
		],
		step: 'h-1.5 w-1.5 rounded-full bg-default-300/50 data-[in-range=true]:bg-background/50',
		mark: 'text-tiny text-default-500 mt-2 select-none cursor-pointer'
	},
	variants: {
		color: {
			foreground: { filler: 'bg-foreground', thumb: 'bg-foreground' },
			primary: { filler: 'bg-primary', thumb: 'bg-primary' },
			secondary: { filler: 'bg-secondary', thumb: 'bg-secondary' },
			success: { filler: 'bg-success', thumb: 'bg-success' },
			warning: { filler: 'bg-warning', thumb: 'bg-warning' },
			danger: { filler: 'bg-danger', thumb: 'bg-danger' }
		},
		size: {
			sm: {
				label: 'text-small',
				value: 'text-small',
				track: 'h-1',
				thumb: 'w-4 h-4 after:w-3 after:h-3'
			},
			md: {
				label: 'text-small',
				value: 'text-small',
				track: 'h-3',
				thumb: 'w-5 h-5 after:w-4 after:h-4'
			},
			lg: {
				label: 'text-medium',
				value: 'text-medium',
				track: 'h-7',
				thumb: 'w-7 h-7 after:w-5 after:h-5'
			}
		},
		orientation: {
			horizontal: {
				trackWrapper: 'flex-row',
				track: 'items-center'
			},
			vertical: {
				base: 'h-full w-auto items-center',
				trackWrapper: 'flex-col h-full justify-center',
				track: 'w-3 h-full flex-col justify-center'
			}
		},
		isDisabled: {
			true: { base: 'opacity-disabled pointer-events-none' },
			false: {}
		}
	},
	defaultVariants: {
		color: 'primary',
		size: 'md',
		orientation: 'horizontal',
		isDisabled: false
	}
});

export type SliderVariantProps = VariantProps<typeof sliderVariants>;
export type SliderSlots = keyof ReturnType<typeof sliderVariants>;
