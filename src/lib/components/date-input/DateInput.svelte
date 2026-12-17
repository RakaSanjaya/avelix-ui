<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DateField as DateFieldPrimitive } from 'bits-ui';
	import type { DateValue } from '@internationalized/date';
	import { inputVariants, type InputVariantProps } from '../input/input.variants.js';
	import { cn } from '../../utils/cn.js';

	let {
		value = $bindable<DateValue | undefined>(undefined),
		placeholder = $bindable<DateValue | undefined>(undefined),
		minValue,
		maxValue,
		granularity = 'day',
		hourCycle,
		label,
		description,
		errorMessage,
		variant = 'flat',
		color = 'primary',
		size = 'md',
		radius,
		labelPlacement = 'outside',
		isRequired = false,
		isDisabled = false,
		isReadOnly = false,
		isInvalid,
		startContent,
		endContent,
		onChange,
		class: className = ''
	}: InputVariantProps & {
		value?: DateValue;
		placeholder?: DateValue;
		minValue?: DateValue;
		maxValue?: DateValue;
		granularity?: 'day' | 'hour' | 'minute' | 'second';
		hourCycle?: 12 | 24;
		label?: string | Snippet;
		description?: string | Snippet;
		errorMessage?: string | Snippet;
		isRequired?: boolean;
		isReadOnly?: boolean;
		startContent?: Snippet;
		endContent?: Snippet;
		onChange?: (val: DateValue | undefined) => void;
		class?: string;
	} = $props();

	let isFocused = $state(false);
	const effInvalid = $derived(isInvalid ?? Boolean(errorMessage));
	const hasHelper = $derived(Boolean(description || (effInvalid && errorMessage)));

	const slots = $derived(
		inputVariants({
			variant,
			color,
			size,
			radius,
			labelPlacement,
			isInvalid: effInvalid,
			isDisabled
		})
	);
</script>

<div
	data-focus={isFocused ? 'true' : undefined}
	data-filled="true"
	data-filled-within="true"
	data-invalid={effInvalid ? 'true' : undefined}
	data-disabled={isDisabled ? 'true' : undefined}
	data-has-helper={hasHelper ? 'true' : undefined}
	onfocusin={() => (isFocused = true)}
	onfocusout={() => (isFocused = false)}
	class={cn(slots.base(), className)}
>
	<DateFieldPrimitive.Root
		bind:value
		bind:placeholder
		{minValue}
		{maxValue}
		{granularity}
		{hourCycle}
		disabled={isDisabled}
		readonly={isReadOnly}
		required={isRequired}
		onValueChange={(v) => onChange?.(v)}
	>
		{#if label && (labelPlacement === 'outside' || labelPlacement === 'outside-left')}
			<DateFieldPrimitive.Label
				class={cn(
					slots.label(),
					isRequired && "after:content-['*'] after:text-danger after:ms-0.5"
				)}
			>
				{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
			</DateFieldPrimitive.Label>
		{/if}

		<div class={slots.mainWrapper()}>
			<div class={slots.inputWrapper()}>
				{#if label && labelPlacement === 'inside'}
					<DateFieldPrimitive.Label
						class={cn(
							slots.label(),
							isRequired && "after:content-['*'] after:text-danger after:ms-0.5"
						)}
					>
						{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
					</DateFieldPrimitive.Label>
				{/if}
				<div
					class={cn(
						slots.innerWrapper(),
						labelPlacement === 'inside' && label && 'pt-4',
						'gap-1.5'
					)}
				>
					{#if startContent}
						<span class="shrink-0 flex items-center">{@render startContent()}</span>
					{/if}
					<DateFieldPrimitive.Input class="flex items-center gap-0.5 text-small text-foreground outline-none min-w-0">
						{#snippet children({ segments })}
							{#each segments as { part, value: segVal }}
								<DateFieldPrimitive.Segment
									{part}
									class="px-1 py-0.5 rounded-small outline-none tabular-nums font-medium focus:bg-primary/15 focus:text-primary data-[placeholder]:text-default-400 data-[placeholder]:font-normal transition-colors"
								>
									{segVal}
								</DateFieldPrimitive.Segment>
							{/each}
						{/snippet}
					</DateFieldPrimitive.Input>
					{#if endContent}
						<span class="ms-auto shrink-0 flex items-center">{@render endContent()}</span>
					{/if}
				</div>
			</div>

			{#if hasHelper}
				<div class={slots.helperWrapper()}>
					{#if effInvalid && errorMessage}
						<div class={slots.errorMessage()}>
							{#if typeof errorMessage === 'string'}{errorMessage}{:else}{@render errorMessage()}{/if}
						</div>
					{:else if description}
						<div class={slots.description()}>
							{#if typeof description === 'string'}{description}{:else}{@render description()}{/if}
						</div>
					{/if}
				</div>
			{/if}
		</div>
	</DateFieldPrimitive.Root>
</div>
