import { cn } from './cn.js';

/**
 * Resolves a Tailwind-Variants slot map with consumer `classNames` overrides and an optional root `className`.
 */
export function resolveSlotClasses<T extends Record<string, (props?: Record<string, unknown>) => string>>(
	slots: T,
	classNames?: Partial<Record<keyof T, string>>,
	baseExtra?: string
): { [K in keyof T]: string } {
	const result = {} as { [K in keyof T]: string };
	for (const key of Object.keys(slots) as Array<keyof T>) {
		const slotFn = slots[key];
		const baseVal = typeof slotFn === 'function' ? slotFn() : '';
		const override = classNames?.[key];
		result[key] =
			key === 'base' ? cn(baseVal, override, baseExtra) : cn(baseVal, override);
	}
	return result;
}
