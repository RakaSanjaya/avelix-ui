import SelectRoot from './Select.svelte';
import SelectItem from './SelectItem.svelte';
import SelectSection from './SelectSection.svelte';

export const Select = Object.assign(SelectRoot, {
	Item: SelectItem,
	Section: SelectSection
});

export { SelectItem, SelectSection };
export type { SelectOptionItem } from './Select.svelte';
