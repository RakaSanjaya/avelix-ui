import NavbarRoot from './Navbar.svelte';
import NavbarBrand from './NavbarBrand.svelte';
import NavbarContent from './NavbarContent.svelte';
import NavbarItem from './NavbarItem.svelte';
import NavbarMenuToggle from './NavbarMenuToggle.svelte';
import NavbarMenu from './NavbarMenu.svelte';
import NavbarMenuItem from './NavbarMenuItem.svelte';

export const Navbar = Object.assign(NavbarRoot, {
	Brand: NavbarBrand,
	Content: NavbarContent,
	Item: NavbarItem,
	MenuToggle: NavbarMenuToggle,
	Menu: NavbarMenu,
	MenuItem: NavbarMenuItem
});

export {
	NavbarBrand,
	NavbarContent,
	NavbarItem,
	NavbarMenuToggle,
	NavbarMenu,
	NavbarMenuItem
};
