import { tv, type VariantProps } from '../../utils/tv.js';

export const dropzoneVariants = tv({
	slots: {
		base: 'w-full space-y-2.5',
		dropArea: [
			'relative flex flex-col items-center justify-center gap-2 rounded-large border border-dashed p-6 text-center',
			'transition-all duration-150 ease-avelix cursor-pointer outline-none focus-visible:avelix-focus-ring'
		],
		iconBadge: 'size-10 rounded-full bg-default-100 border border-divider/60 inline-flex items-center justify-center text-default-500',
		fileList: 'space-y-2',
		fileRow: 'flex items-center justify-between gap-3 px-3 py-2 rounded-medium bg-content1 border border-divider/60'
	},
	variants: {
		isDragging: {
			true: { dropArea: 'border-primary bg-primary/8 scale-[0.995]' },
			false: { dropArea: 'border-divider/80 bg-content1/60 hover:bg-content2/50 hover:border-default-400' }
		},
		isInvalid: {
			true: { dropArea: 'border-danger bg-danger-50/30 dark:bg-danger-50/10' },
			false: {}
		},
		isDisabled: {
			true: { dropArea: 'opacity-disabled pointer-events-none' },
			false: {}
		},
		radius: {
			none: { dropArea: 'rounded-none', fileRow: 'rounded-none' },
			sm: { dropArea: 'rounded-small', fileRow: 'rounded-small' },
			md: { dropArea: 'rounded-medium', fileRow: 'rounded-small' },
			lg: { dropArea: 'rounded-large', fileRow: 'rounded-medium' },
			full: { dropArea: 'rounded-full', fileRow: 'rounded-full' }
		}
	},
	defaultVariants: {
		isDragging: false,
		isInvalid: false,
		isDisabled: false,
		radius: 'lg'
	}
});

export type DropzoneVariantProps = VariantProps<typeof dropzoneVariants>;
export type DropzoneSlots = keyof ReturnType<typeof dropzoneVariants>;
