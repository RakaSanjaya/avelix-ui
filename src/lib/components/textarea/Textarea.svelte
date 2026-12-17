<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLTextareaAttributes } from 'svelte/elements';
	import { inputVariants, type InputSlots, type InputVariantProps } from '../input/input.variants.js';
	import { getFormContext } from '../form/form-context.svelte.js';
	import { autoResize } from '../../actions/auto-resize.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	const uid = $props.id();

	let {
		value = $bindable(''),
		label,
		placeholder,
		description,
		errorMessage,
		variant = 'flat',
		color = 'primary',
		size = 'md',
		radius,
		labelPlacement = 'outside',
		minRows = 3,
		maxRows = 8,
		disableAutosize = false,
		isRequired = false,
		isReadOnly = false,
		isDisabled = false,
		isInvalid,
		name,
		startContent,
		endContent,
		onValueChange,
		class: className = '',
		classNames,
		...restProps
	}: Omit<HTMLTextareaAttributes, 'value'> &
		InputVariantProps & {
			value?: string;
			label?: string | Snippet;
			description?: string | Snippet;
			errorMessage?: string | Snippet;
			minRows?: number;
			maxRows?: number;
			disableAutosize?: boolean;
			isRequired?: boolean;
			isReadOnly?: boolean;
			startContent?: Snippet;
			endContent?: Snippet;
			onValueChange?: (val: string) => void;
			classNames?: SlotsToClasses<InputSlots>;
		} = $props();

	const formCtx = getFormContext();
	let isFocused = $state(false);
	let textareaEl: HTMLTextAreaElement | undefined = $state();

	const formError = $derived.by(() => {
		if (!name || !formCtx?.validationErrors) return undefined;
		const err = formCtx.validationErrors[name];
		return Array.isArray(err) ? err[0] : err;
	});

	const resolvedError = $derived(errorMessage ?? formError);
	const effInvalid = $derived(isInvalid ?? Boolean(resolvedError));
	const isFilled = $derived(Boolean(value && value.length > 0));
	const isFilledWithin = $derived(isFocused || isFilled || Boolean(placeholder));
	const hasHelper = $derived(Boolean(description || (effInvalid && resolvedError)));

	const slots = $derived(
		inputVariants({
			variant,
			color,
			size,
			radius,
			labelPlacement,
			isInvalid: effInvalid,
			isDisabled,
			isMultiline: true
		})
	);
</script>

<div
	data-focus={isFocused ? 'true' : undefined}
	data-filled={isFilled ? 'true' : undefined}
	data-filled-within={isFilledWithin ? 'true' : undefined}
	data-invalid={effInvalid ? 'true' : undefined}
	data-disabled={isDisabled ? 'true' : undefined}
	data-has-helper={hasHelper ? 'true' : undefined}
	class={cn(slots.base(), classNames?.base, className)}
>
	{#if label && (labelPlacement === 'outside' || labelPlacement === 'outside-left')}
		<label
			for={uid}
			class={cn(
				slots.label(),
				isRequired && "after:content-['*'] after:text-danger after:ms-0.5",
				classNames?.label
			)}
		>
			{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
		</label>
	{/if}

	<div class={cn(slots.mainWrapper(), classNames?.mainWrapper)}>
		<div
			role="presentation"
			onclick={() => textareaEl?.focus()}
			class={cn(slots.inputWrapper(), classNames?.inputWrapper)}
		>
			{#if label && labelPlacement === 'inside'}
				<label
					for={uid}
					class={cn(
						slots.label(),
						isRequired && "after:content-['*'] after:text-danger after:ms-0.5",
						classNames?.label
					)}
				>
					{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
				</label>
			{/if}

			<div
				class={cn(
					slots.innerWrapper(),
					labelPlacement === 'inside' && label && 'pt-5',
					'items-start gap-2',
					classNames?.innerWrapper
				)}
			>
				{#if startContent}
					<div class="shrink-0 pt-0.5">{@render startContent()}</div>
				{/if}
				<textarea
					bind:this={textareaEl}
					id={uid}
					{name}
					rows={minRows}
					bind:value
					disabled={isDisabled}
					readonly={isReadOnly}
					required={isRequired}
					aria-invalid={effInvalid ? 'true' : undefined}
					placeholder={labelPlacement === 'inside' && label && !isFocused ? '' : placeholder}
					use:autoResize={{ disabled: disableAutosize, minRows, maxRows }}
					onfocus={() => (isFocused = true)}
					onblur={() => (isFocused = false)}
					oninput={(e) => onValueChange?.((e.currentTarget as HTMLTextAreaElement).value)}
					class={cn(slots.input(), 'resize-none py-0.5', classNames?.input)}
					{...restProps}
				></textarea>
				{#if endContent}
					<div class="shrink-0 pt-0.5">{@render endContent()}</div>
				{/if}
			</div>
		</div>

		{#if hasHelper}
			<div class={cn(slots.helperWrapper(), classNames?.helperWrapper)}>
				{#if effInvalid && resolvedError}
					<div class={cn(slots.errorMessage(), classNames?.errorMessage)}>
						{#if typeof resolvedError === 'string'}{resolvedError}{:else}{@render resolvedError()}{/if}
					</div>
				{:else if description}
					<div class={cn(slots.description(), classNames?.description)}>
						{#if typeof description === 'string'}{description}{:else}{@render description()}{/if}
					</div>
				{/if}
			</div>
		{/if}
	</div>
</div>
