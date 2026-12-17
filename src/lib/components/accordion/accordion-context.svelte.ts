import { getContext, setContext } from 'svelte';

export interface AccordionContextValue {
	readonly slots: ReturnType<typeof import('./accordion.variants.js').accordionVariants>;
	readonly hideIndicator: boolean;
	readonly isDisabled: boolean;
	readonly isOpen: (value: string) => boolean;
}

const ACCORDION_CTX = Symbol('avelix-accordion');

export function setAccordionContext(value: AccordionContextValue) {
	setContext(ACCORDION_CTX, value);
}

export function getAccordionContext(): AccordionContextValue | undefined {
	return getContext<AccordionContextValue | undefined>(ACCORDION_CTX);
}
