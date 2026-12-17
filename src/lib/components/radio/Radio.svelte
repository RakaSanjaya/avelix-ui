<script lang="ts">
	import type { Snippet } from 'svelte';
	import { RadioGroup as RadioGroupPrimitive } from 'bits-ui';
	import { tv } from '../../utils/tv.js';
	import { getRadioGroupContext } from './radio-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor, AvelixUISize, SlotsToClasses } from '../../types/shared.js';

	const radioVariants = tv({
		slots: {
			base: [
				'group relative max-w-fit inline-flex items-center justify-start cursor-pointer tap-highlight-transparent p-2 -m-2 select-none',
				'data-[disabled]:opacity-disabled data-[disabled]:pointer-events-none'
			],
			wrapper: [
				'relative inline-flex items-center justify-center flex-shrink-0 overflow-hidden',
				'border-solid border-medium box-border border-default rounded-full',
				'group-hover:bg-default-100 group-active:scale-95',
				'group-focus-visible:avelix-focus-ring',
				'transition-transform-colors'
			],
			control: 'z-10 w-2 h-2 opacity-0 scale-0 rounded-full group-data-[state=checked]:opacity-100 group-data-[state=checked]:scale-100 transition-transform-opacity duration-200',
			labelWrapper: 'flex flex-col ms-2',
			label: 'relative text-foreground select-none transition-colors',
			description: 'relative text-tiny text-default-400 transition-colors'
		},
		variants: {
			color: {
				default: { wrapper: 'group-data-[state=checked]:border-default-500', control: 'bg-default-500' },
				primary: { wrapper: 'group-data-[state=checked]:border-primary', control: 'bg-primary' },
				secondary: { wrapper: 'group-data-[state=checked]:border-secondary', control: 'bg-secondary' },
				success: { wrapper: 'group-data-[state=checked]:border-success', control: 'bg-success' },
				warning: { wrapper: 'group-data-[state=checked]:border-warning', control: 'bg-warning' },
				danger: { wrapper: 'group-data-[state=checked]:border-danger', control: 'bg-danger' }
			},
			size: {
				sm: { wrapper: 'w-4 h-4', control: 'w-1.5 h-1.5', label: 'text-small' },
				md: { wrapper: 'w-5 h-5', control: 'w-2 h-2', label: 'text-medium' },
				lg: { wrapper: 'w-6 h-6', control: 'w-2.5 h-2.5', label: 'text-large' }
			},
			isInvalid: {
				true: { wrapper: '!border-danger', label: 'text-danger' },
				false: {}
			}
		},
		defaultVariants: {
			color: 'primary',
			size: 'md',
			isInvalid: false
		}
	});

	let {
		value,
		description,
		color,
		size,
		isDisabled = false,
		class: className = '',
		classNames,
		children: labelChildren
	}: {
		value: string;
		description?: string | Snippet;
		color?: AvelixUIColor;
		size?: AvelixUISize;
		isDisabled?: boolean;
		class?: string;
		classNames?: SlotsToClasses<
			'base' | 'wrapper' | 'control' | 'labelWrapper' | 'label' | 'description'
		>;
		children?: Snippet;
	} = $props();

	const ctx = getRadioGroupContext();
	const effColor = $derived(color ?? ctx?.color ?? 'primary');
	const effSize = $derived(size ?? ctx?.size ?? 'md');
	const effDisabled = $derived(isDisabled || (ctx?.isDisabled ?? false));
	const effInvalid = $derived(ctx?.isInvalid ?? false);

	const slots = $derived(radioVariants({ color: effColor, size: effSize, isInvalid: effInvalid }));
</script>

<RadioGroupPrimitive.Item
	{value}
	disabled={effDisabled}
	class={cn(slots.base(), classNames?.base, className)}
>
	{#snippet children({ checked })}
		<span
			data-checked={checked ? 'true' : undefined}
			class={cn(slots.wrapper(), classNames?.wrapper)}
		>
			<span class={cn(slots.control(), classNames?.control)}></span>
		</span>
		<div class={cn(slots.labelWrapper(), classNames?.labelWrapper)}>
			{#if labelChildren}
				<span class={cn(slots.label(), classNames?.label)}>
					{@render labelChildren()}
				</span>
			{/if}
			{#if description}
				<span class={cn(slots.description(), classNames?.description)}>
					{#if typeof description === 'string'}{description}{:else}{@render description()}{/if}
				</span>
			{/if}
		</div>
	{/snippet}
</RadioGroupPrimitive.Item>
