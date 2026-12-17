<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Checkbox as CheckboxPrimitive } from 'bits-ui';
	import { setCheckboxGroupContext } from './checkbox-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type {
		AvelixUIColor,
		AvelixUIOrientation,
		AvelixUIRadius,
		AvelixUISize,
		SlotsToClasses
	} from '../../types/shared.js';

	let {
		value = $bindable<string[]>([]),
		label,
		description,
		errorMessage,
		orientation = 'vertical',
		color = 'primary',
		size = 'md',
		radius,
		lineThrough = false,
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
		value?: string[];
		label?: string | Snippet;
		description?: string | Snippet;
		errorMessage?: string | Snippet;
		orientation?: AvelixUIOrientation;
		color?: AvelixUIColor;
		size?: AvelixUISize;
		radius?: AvelixUIRadius;
		lineThrough?: boolean;
		isDisabled?: boolean;
		isReadOnly?: boolean;
		isRequired?: boolean;
		isInvalid?: boolean;
		name?: string;
		onValueChange?: (val: string[]) => void;
		class?: string;
		classNames?: SlotsToClasses<'base' | 'label' | 'wrapper' | 'description' | 'errorMessage'>;
		children?: Snippet;
	} = $props();

	const effInvalid = $derived(isInvalid ?? Boolean(errorMessage));

	setCheckboxGroupContext({
		get color() {
			return color;
		},
		get size() {
			return size;
		},
		get radius() {
			return radius;
		},
		get isDisabled() {
			return isDisabled;
		},
		get isInvalid() {
			return effInvalid;
		},
		get lineThrough() {
			return lineThrough;
		}
	});
</script>

<CheckboxPrimitive.Group
	bind:value
	{name}
	disabled={isDisabled}
	readonly={isReadOnly}
	required={isRequired}
	onValueChange={(v) => onValueChange?.(v)}
	class={cn('relative flex flex-col gap-2', classNames?.base, className)}
>
	{#if label}
		<CheckboxPrimitive.GroupLabel
			class={cn(
				'relative text-medium text-default-500',
				isRequired && "after:content-['*'] after:text-danger after:ms-0.5",
				classNames?.label
			)}
		>
			{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
		</CheckboxPrimitive.GroupLabel>
	{/if}
	<div
		class={cn(
			'flex flex-wrap gap-2',
			orientation === 'vertical' ? 'flex-col' : 'flex-row',
			classNames?.wrapper
		)}
	>
		{@render children?.()}
	</div>
	{#if effInvalid && errorMessage}
		<div class={cn('text-tiny text-danger', classNames?.errorMessage)}>
			{#if typeof errorMessage === 'string'}{errorMessage}{:else}{@render errorMessage()}{/if}
		</div>
	{:else if description}
		<div class={cn('text-tiny text-default-400', classNames?.description)}>
			{#if typeof description === 'string'}{description}{:else}{@render description()}{/if}
		</div>
	{/if}
</CheckboxPrimitive.Group>
