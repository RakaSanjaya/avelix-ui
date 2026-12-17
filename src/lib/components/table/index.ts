import TableRoot from './Table.svelte';
import TableHeader from './TableHeader.svelte';
import TableColumn from './TableColumn.svelte';
import TableBody from './TableBody.svelte';
import TableRow from './TableRow.svelte';
import TableCell from './TableCell.svelte';

export const Table = Object.assign(TableRoot, {
	Header: TableHeader,
	Column: TableColumn,
	Body: TableBody,
	Row: TableRow,
	Cell: TableCell
});

export { TableHeader, TableColumn, TableBody, TableRow, TableCell };
export type { SortDescriptor } from './table-context.svelte.js';
export { tableVariants, type TableVariantProps, type TableSlots } from './table.variants.js';
