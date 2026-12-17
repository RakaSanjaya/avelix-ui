import { getContext, setContext } from 'svelte';

export interface SelectContextValue {
	readonly registerItem: (value: string, label: string) => void;
	readonly searchQuery: string;
}

const SELECT_CTX = Symbol('avelix-select');

export function setSelectContext(value: SelectContextValue) {
	setContext(SELECT_CTX, value);
}

export function getSelectContext(): SelectContextValue | undefined {
	return getContext<SelectContextValue | undefined>(SELECT_CTX);
}
