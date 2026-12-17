import ListboxRoot from './Listbox.svelte';
import ListboxSection from './ListboxSection.svelte';
import ListboxItem from './ListboxItem.svelte';

export const Listbox = Object.assign(ListboxRoot, {
	Section: ListboxSection,
	Item: ListboxItem
});

export { ListboxSection, ListboxItem };
export { listboxVariants, type ListboxVariantProps, type ListboxSlots } from './listbox.variants.js';
