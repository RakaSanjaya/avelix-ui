import { getContext, setContext } from 'svelte';
import type { SlotsToClasses } from '../../types/shared.js';
import type { DrawerSlots } from './drawer.variants.js';

export interface DrawerContextValue {
	readonly slots: ReturnType<typeof import('./drawer.variants.js').drawerVariants>;
	readonly classNames?: SlotsToClasses<DrawerSlots>;
	readonly placement: 'left' | 'right' | 'top' | 'bottom';
	readonly isDismissable: boolean;
	readonly hideCloseButton: boolean;
	readonly close: () => void;
}

const DRAWER_CTX = Symbol('avelix-drawer');

export function setDrawerContext(value: DrawerContextValue) {
	setContext(DRAWER_CTX, value);
}

export function getDrawerContext(): DrawerContextValue | undefined {
	return getContext<DrawerContextValue | undefined>(DRAWER_CTX);
}
