import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const COMMON_UNITS = ['small', 'medium', 'large'] as const;

export const twMerge = extendTailwindMerge({
	extend: {
		theme: {
			spacing: ['unit', 'divider'],
			radius: [...COMMON_UNITS],
			shadow: [...COMMON_UNITS]
		},
		classGroups: {
			opacity: [{ opacity: ['disabled', 'hover'] }],
			shadow: [{ shadow: [...COMMON_UNITS] }],
			'font-size': [{ text: ['tiny', ...COMMON_UNITS] }],
			rounded: [{ rounded: [...COMMON_UNITS] }],
			'border-w': [{ border: [...COMMON_UNITS] }],
			'bg-color': [
				{
					bg: [
						'background',
						'foreground',
						'surface',
						'overlay',
						'focus',
						'divider',
						'content1',
						'content2',
						'content3',
						'content4',
						'accent',
						'accent-foreground',
						'field-background'
					]
				}
			],
			'text-color': [
				{
					text: [
						'background',
						'foreground',
						'surface',
						'overlay',
						'focus',
						'divider',
						'content1-foreground',
						'content2-foreground',
						'content3-foreground',
						'content4-foreground',
						'accent',
						'accent-foreground'
					]
				}
			]
		}
	}
});

/**
 * Merges conditional class names using `clsx` and AvelixUI-aware `tailwind-merge`.
 */
export function cn(...inputs: ClassValue[]): string {
	return twMerge(clsx(inputs));
}
