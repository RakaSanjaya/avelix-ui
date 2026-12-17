import PopoverRoot from './Popover.svelte';
import PopoverTrigger from './PopoverTrigger.svelte';
import PopoverContent from './PopoverContent.svelte';

export const Popover = Object.assign(PopoverRoot, {
	Trigger: PopoverTrigger,
	Content: PopoverContent
});

export { PopoverTrigger, PopoverContent };
export { popoverVariants, type PopoverVariantProps, type PopoverSlots } from './popover.variants.js';
