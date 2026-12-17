import { getContext, setContext } from 'svelte';
import type { AvelixUIColor, AvelixUIPlacement, AvelixUIRadius } from '../../types/shared.js';
import type { ListboxVariantProps } from '../listbox/listbox.variants.js';

export interface DropdownContextValue {
	readonly placement: AvelixUIPlacement;
	readonly offset: number;
	readonly variant: NonNullable<ListboxVariantProps['variant']>;
	readonly color: AvelixUIColor;
	readonly radius: AvelixUIRadius;
	readonly onAction?: (key: string) => void;
}

const DROPDOWN_CTX = Symbol('avelix-dropdown');

export function setDropdownContext(value: DropdownContextValue) {
	setContext(DROPDOWN_CTX, value);
}

export function getDropdownContext(): DropdownContextValue | undefined {
	return getContext<DropdownContextValue | undefined>(DROPDOWN_CTX);
}
