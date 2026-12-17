import SidebarRoot from './Sidebar.svelte';
import SidebarGroup from './SidebarGroup.svelte';
import SidebarItem from './SidebarItem.svelte';

export const Sidebar = Object.assign(SidebarRoot, {
	Group: SidebarGroup,
	Item: SidebarItem
});

export { SidebarGroup, SidebarItem };
export { sidebarVariants, type SidebarVariantProps, type SidebarSlots } from './sidebar.variants.js';
