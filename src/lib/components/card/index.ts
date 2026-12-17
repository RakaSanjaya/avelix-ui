import CardRoot from './Card.svelte';
import CardHeader from './CardHeader.svelte';
import CardBody from './CardBody.svelte';
import CardFooter from './CardFooter.svelte';

export const Card = Object.assign(CardRoot, {
	Header: CardHeader,
	Body: CardBody,
	Footer: CardFooter
});

export { CardHeader, CardBody, CardFooter };
export { cardVariants, type CardVariantProps, type CardSlots } from './card.variants.js';
