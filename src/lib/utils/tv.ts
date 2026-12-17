import { createTV } from 'tailwind-variants';
import { twMerge } from './cn.js';

export type { VariantProps } from 'tailwind-variants';

/**
 * Configured `tailwind-variants` factory using AvelixUI-extended `twMerge`.
 */
export const tv = createTV({
	twMerge: (classList) => twMerge(classList)
});
