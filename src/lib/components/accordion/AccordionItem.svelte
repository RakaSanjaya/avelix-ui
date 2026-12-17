<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Accordion as AccordionPrimitive } from 'bits-ui';
	import { getAccordionContext } from './accordion-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		value,
		title,
		subtitle,
		isDisabled = false,
		hideIndicator,
		startContent,
		indicator,
		class: className = '',
		children
	}: {
		value: string;
		title?: string | Snippet;
		subtitle?: string | Snippet;
		isDisabled?: boolean;
		hideIndicator?: boolean;
		startContent?: Snippet;
		indicator?: Snippet<[{ isOpen: boolean }]>;
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getAccordionContext();
	const effDisabled = $derived(isDisabled || (ctx?.isDisabled ?? false));
	const effHideIndicator = $derived(hideIndicator ?? ctx?.hideIndicator ?? false);
	const isOpen = $derived(ctx?.isOpen(value) ?? false);
</script>

<AccordionPrimitive.Item
	{value}
	disabled={effDisabled}
	data-open={isOpen ? 'true' : undefined}
	class={cn(ctx?.slots.item(), className)}
>
	<AccordionPrimitive.Header class={ctx?.slots.heading()}>
		<AccordionPrimitive.Trigger
			data-disabled={effDisabled ? 'true' : undefined}
			class={ctx?.slots.trigger()}
		>
			{#if startContent}
				<div class={ctx?.slots.startContent()}>
					{@render startContent()}
				</div>
			{/if}
			<div class={ctx?.slots.titleWrapper()}>
				{#if title}
					<span class={ctx?.slots.title()}>
						{#if typeof title === 'string'}{title}{:else}{@render title()}{/if}
					</span>
				{/if}
				{#if subtitle}
					<span class={ctx?.slots.subtitle()}>
						{#if typeof subtitle === 'string'}{subtitle}{:else}{@render subtitle()}{/if}
					</span>
				{/if}
			</div>
			{#if !effHideIndicator}
				<span aria-hidden="true" class={ctx?.slots.indicator()}>
					{#if indicator}
						{@render indicator({ isOpen })}
					{:else}
						<Icon name="chevron-left" class="size-4" />
					{/if}
				</span>
			{/if}
		</AccordionPrimitive.Trigger>
	</AccordionPrimitive.Header>
	<div class={ctx?.slots.contentWrapper()}>
		<div class={ctx?.slots.content()}>
			<AccordionPrimitive.Content forceMount>
				{#snippet child({ props })}
					<div {...props} class={ctx?.slots.contentInner()}>
						{@render children?.()}
					</div>
				{/snippet}
			</AccordionPrimitive.Content>
		</div>
	</div>
</AccordionPrimitive.Item>
