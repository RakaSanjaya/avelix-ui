import { getContext, setContext } from 'svelte';
import type { AvelixUIColor, SlotsToClasses } from '../../types/shared.js';
import type { TableSlots } from './table.variants.js';

export interface SortDescriptor {
	column: string;
	direction: 'ascending' | 'descending';
}

export interface TableContextValue {
	readonly slots: ReturnType<typeof import('./table.variants.js').tableVariants>;
	readonly classNames?: SlotsToClasses<TableSlots>;
	readonly selectionMode: 'none' | 'single' | 'multiple';
	readonly color: AvelixUIColor;
	readonly selectedKeys: string[];
	readonly allRowKeys: string[];
	readonly sortDescriptor?: SortDescriptor;
	readonly toggleRow: (key: string) => void;
	readonly toggleAll: () => void;
	readonly registerRowKey: (key: string) => void;
	readonly unregisterRowKey: (key: string) => void;
	readonly toggleSort: (column: string) => void;
}

const TABLE_CTX = Symbol('avelix-table');

export function setTableContext(value: TableContextValue) {
	setContext(TABLE_CTX, value);
}

export function getTableContext(): TableContextValue | undefined {
	return getContext<TableContextValue | undefined>(TABLE_CTX);
}
