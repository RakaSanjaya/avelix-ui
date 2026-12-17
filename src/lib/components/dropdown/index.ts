import DropdownRoot from './Dropdown.svelte';
import DropdownTrigger from './DropdownTrigger.svelte';
import DropdownMenu from './DropdownMenu.svelte';
import DropdownSection from './DropdownSection.svelte';
import DropdownItem from './DropdownItem.svelte';

export const Dropdown = Object.assign(DropdownRoot, {
	Trigger: DropdownTrigger,
	Menu: DropdownMenu,
	Section: DropdownSection,
	Item: DropdownItem
});

export { DropdownTrigger, DropdownMenu, DropdownSection, DropdownItem };
