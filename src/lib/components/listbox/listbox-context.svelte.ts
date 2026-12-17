import { getContext, setContext } from 'svelte';
import type { AvelixUIColor, AvelixUIRadius } from '../../types/shared.js';
import type { ListboxVariantProps } from './listbox.variants.js';

export interface ListboxContextValue {
	readonly variant: NonNullable<ListboxVariantProps['variant']>;
	readonly color: AvelixUIColor;
	readonly radius: AvelixUIRadius;
	readonly selectionMode: 'none' | 'single' | 'multiple';
	readonly hideSelectedIcon: boolean;
	readonly isSelected: (key: string) => boolean;
	readonly toggleKey: (key: string) => void;
	readonly onAction?: (key: string) => void;
}

const LISTBOX_CTX = Symbol('avelix-listbox');

export function setListboxContext(value: ListboxContextValue) {
	setContext(LISTBOX_CTX, value);
}

export function getListboxContext(): ListboxContextValue | undefined {
	return getContext<ListboxContextValue | undefined>(LISTBOX_CTX);
}
