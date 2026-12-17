import { getContext, setContext } from 'svelte';

export interface CardContextValue {
	readonly slots: ReturnType<typeof import('./card.variants.js').cardVariants>;
	readonly classNames?: Partial<Record<'base' | 'header' | 'body' | 'footer', string>>;
}

const CARD_CTX = Symbol('avelix-card');

export function setCardContext(value: CardContextValue) {
	setContext(CARD_CTX, value);
}

export function getCardContext(): CardContextValue | undefined {
	return getContext<CardContextValue | undefined>(CARD_CTX);
}
