import { tv, type VariantProps } from '../../utils/tv.js';

export const avatarVariants = tv({
	slots: {
		base: [
			'flex relative justify-center items-center box-border overflow-hidden align-middle text-white z-0',
			'focus-visible:avelix-focus-ring select-none shrink-0'
		],
		img: 'flex object-cover w-full h-full transition-opacity duration-500 opacity-0 data-[loaded=true]:opacity-100',
		fallback: 'flex items-center justify-center w-full h-full',
		name: 'font-normal text-center text-inherit',
		icon: 'flex items-center justify-center w-full h-full text-inherit'
	},
	variants: {
		size: {
			sm: { base: 'w-8 h-8 text-tiny' },
			md: { base: 'w-10 h-10 text-tiny' },
			lg: { base: 'w-14 h-14 text-small' }
		},
		color: {
			default: { base: 'bg-default text-default-foreground' },
			primary: { base: 'bg-primary text-primary-foreground' },
			secondary: { base: 'bg-secondary text-secondary-foreground' },
			success: { base: 'bg-success text-success-foreground' },
			warning: { base: 'bg-warning text-warning-foreground' },
			danger: { base: 'bg-danger text-danger-foreground' }
		},
		radius: {
			none: { base: 'rounded-none' },
			sm: { base: 'rounded-small' },
			md: { base: 'rounded-medium' },
			lg: { base: 'rounded-large' },
			full: { base: 'rounded-full' }
		},
		isBordered: {
			true: { base: 'ring-2 ring-offset-2 ring-offset-background' },
			false: {}
		},
		isDisabled: {
			true: { base: 'opacity-disabled' },
			false: {}
		},
		isInGroup: {
			true: {
				base: '-ms-2 first:ms-0 hover:-translate-x-0.5 rtl:hover:translate-x-0.5 transition-transform'
			},
			false: {}
		},
		isInGridGroup: {
			true: { base: 'm-0 hover:translate-x-0' },
			false: {}
		}
	},
	compoundVariants: [
		{ isBordered: true, color: 'default', class: { base: 'ring-default' } },
		{ isBordered: true, color: 'primary', class: { base: 'ring-primary' } },
		{ isBordered: true, color: 'secondary', class: { base: 'ring-secondary' } },
		{ isBordered: true, color: 'success', class: { base: 'ring-success' } },
		{ isBordered: true, color: 'warning', class: { base: 'ring-warning' } },
		{ isBordered: true, color: 'danger', class: { base: 'ring-danger' } }
	],
	defaultVariants: {
		size: 'md',
		color: 'default',
		radius: 'full',
		isBordered: false,
		isDisabled: false,
		isInGroup: false,
		isInGridGroup: false
	}
});

export type AvatarVariantProps = VariantProps<typeof avatarVariants>;
export type AvatarSlots = keyof ReturnType<typeof avatarVariants>;
