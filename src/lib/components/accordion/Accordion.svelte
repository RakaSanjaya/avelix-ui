<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Accordion as AccordionPrimitive } from 'bits-ui';
	import {
		accordionVariants,
		type AccordionVariantProps
	} from './accordion.variants.js';
	import { setAccordionContext } from './accordion-context.svelte.js';
	import { cn } from '../../utils/cn.js';

	let {
		selectionMode = 'single',
		selectedKeys = $bindable<string | string[]>(),
		variant = 'light',
		radius = 'md',
		isCompact = false,
		showDivider = true,
		hideIndicator = false,
		isDisabled = false,
		class: className = '',
		children
	}: AccordionVariantProps & {
		selectionMode?: 'single' | 'multiple';
		selectedKeys?: string | string[];
		hideIndicator?: boolean;
		isDisabled?: boolean;
		class?: string;
		children?: Snippet;
	} = $props();

	const slots = $derived(accordionVariants({ variant, radius, isCompact, showDivider }));

	function checkOpen(val: string): boolean {
		if (Array.isArray(selectedKeys)) return selectedKeys.includes(val);
		return selectedKeys === val;
	}

	setAccordionContext({
		get slots() {
			return slots;
		},
		get hideIndicator() {
			return hideIndicator;
		},
		get isDisabled() {
			return isDisabled;
		},
		isOpen: checkOpen
	});
</script>

{#if selectionMode === 'multiple'}
	<AccordionPrimitive.Root
		type="multiple"
		bind:value={selectedKeys as string[]}
		disabled={isDisabled}
		class={cn(slots.base(), className)}
	>
		{@render children?.()}
	</AccordionPrimitive.Root>
{:else}
	<AccordionPrimitive.Root
		type="single"
		bind:value={selectedKeys as string}
		disabled={isDisabled}
		class={cn(slots.base(), className)}
	>
		{@render children?.()}
	</AccordionPrimitive.Root>
{/if}
