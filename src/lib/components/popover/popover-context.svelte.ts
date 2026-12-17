import { getContext, setContext } from 'svelte';
import type { AvelixUIPlacement, SlotsToClasses } from '../../types/shared.js';
import type { PopoverSlots } from './popover.variants.js';

export interface PopoverContextValue {
	readonly slots: ReturnType<typeof import('./popover.variants.js').popoverVariants>;
	readonly classNames?: SlotsToClasses<PopoverSlots>;
	readonly placement: AvelixUIPlacement;
	readonly offset: number;
	readonly showArrow: boolean;
	readonly backdrop: 'transparent' | 'opaque' | 'blur';
}

const POPOVER_CTX = Symbol('avelix-popover');

export function setPopoverContext(value: PopoverContextValue) {
	setContext(POPOVER_CTX, value);
}

export function getPopoverContext(): PopoverContextValue | undefined {
	return getContext<PopoverContextValue | undefined>(POPOVER_CTX);
}
