import AccordionRoot from './Accordion.svelte';
import AccordionItem from './AccordionItem.svelte';

export const Accordion = Object.assign(AccordionRoot, {
	Item: AccordionItem
});

export { AccordionItem };
export { AccordionRoot as Disclosure, AccordionItem as DisclosureItem };
export { accordionVariants, type AccordionVariantProps, type AccordionSlots } from './accordion.variants.js';
