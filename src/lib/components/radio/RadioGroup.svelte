<script lang="ts">
	import type { Snippet } from 'svelte';
	import { RadioGroup as RadioGroupPrimitive } from 'bits-ui';
	import { setRadioGroupContext } from './radio-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type {
		AvelixUIColor,
		AvelixUIOrientation,
		AvelixUISize,
		SlotsToClasses
	} from '../../types/shared.js';

	let {
		value = $bindable(''),
		label,
		description,
		errorMessage,
		orientation = 'vertical',
		color = 'primary',
		size = 'md',
		isDisabled = false,
		isReadOnly = false,
		isRequired = false,
		isInvalid,
		name,
		onValueChange,
		class: className = '',
		classNames,
		children
	}: {
		value?: string;
		label?: string | Snippet;
		description?: string | Snippet;
		errorMessage?: string | Snippet;
		orientation?: AvelixUIOrientation;
		color?: AvelixUIColor;
		size?: AvelixUISize;
		isDisabled?: boolean;
		isReadOnly?: boolean;
		isRequired?: boolean;
		isInvalid?: boolean;
		name?: string;
		onValueChange?: (val: string) => void;
		class?: string;
		classNames?: SlotsToClasses<'base' | 'label' | 'wrapper' | 'description' | 'errorMessage'>;
		children?: Snippet;
	} = $props();

	const effInvalid = $derived(isInvalid ?? Boolean(errorMessage));

	setRadioGroupContext({
		get color() {
			return color;
		},
		get size() {
			return size;
		},
		get isDisabled() {
			return isDisabled;
		},
		get isInvalid() {
			return effInvalid;
		}
	});
</script>

<div class={cn('relative flex flex-col gap-2', classNames?.base, className)}>
	{#if label}
		<span
			class={cn(
				'relative text-medium text-default-500',
				isRequired && "after:content-['*'] after:text-danger after:ms-0.5",
				classNames?.label
			)}
		>
			{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
		</span>
	{/if}
	<RadioGroupPrimitive.Root
		bind:value
		{orientation}
		{name}
		disabled={isDisabled}
		readonly={isReadOnly}
		required={isRequired}
		onValueChange={(v) => onValueChange?.(v)}
		class={cn(
			'flex flex-wrap gap-2',
			orientation === 'vertical' ? 'flex-col' : 'flex-row',
			classNames?.wrapper
		)}
	>
		{@render children?.()}
	</RadioGroupPrimitive.Root>
	{#if effInvalid && errorMessage}
		<div class={cn('text-tiny text-danger', classNames?.errorMessage)}>
			{#if typeof errorMessage === 'string'}{errorMessage}{:else}{@render errorMessage()}{/if}
		</div>
	{:else if description}
		<div class={cn('text-tiny text-default-400', classNames?.description)}>
			{#if typeof description === 'string'}{description}{:else}{@render description()}{/if}
		</div>
	{/if}
</div>
