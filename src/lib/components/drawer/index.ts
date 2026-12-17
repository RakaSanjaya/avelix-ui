import DrawerRoot from './Drawer.svelte';
import DrawerContent from './DrawerContent.svelte';
import DrawerHeader from './DrawerHeader.svelte';
import DrawerBody from './DrawerBody.svelte';
import DrawerFooter from './DrawerFooter.svelte';

export const Drawer = Object.assign(DrawerRoot, {
	Content: DrawerContent,
	Header: DrawerHeader,
	Body: DrawerBody,
	Footer: DrawerFooter
});

export { DrawerContent, DrawerHeader, DrawerBody, DrawerFooter };
export { drawerVariants, type DrawerVariantProps, type DrawerSlots } from './drawer.variants.js';
