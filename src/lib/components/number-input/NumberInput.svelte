<script lang="ts">
	import type { Snippet } from 'svelte';
	import { inputVariants, type InputSlots, type InputVariantProps } from '../input/input.variants.js';
	import { getFormContext } from '../form/form-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	const uid = $props.id();

	let {
		value = $bindable<number | undefined>(undefined),
		minValue = -Infinity,
		maxValue = Infinity,
		step = 1,
		formatOptions,
		label,
		placeholder = '0',
		description,
		errorMessage,
		variant = 'flat',
		color = 'primary',
		size = 'md',
		radius,
		labelPlacement = 'outside',
		stepperVariant = 'inline',
		hideStepper = false,
		isClearable = false,
		isRequired = false,
		isReadOnly = false,
		isDisabled = false,
		isInvalid,
		name,
		startContent,
		endContent,
		onValueChange,
		class: className = '',
		classNames
	}: InputVariantProps & {
		value?: number;
		minValue?: number;
		maxValue?: number;
		step?: number;
		formatOptions?: Intl.NumberFormatOptions;
		label?: string | Snippet;
		placeholder?: string;
		description?: string | Snippet;
		errorMessage?: string | Snippet;
		stepperVariant?: 'inline' | 'stacked';
		hideStepper?: boolean;
		isClearable?: boolean;
		isRequired?: boolean;
		isReadOnly?: boolean;
		name?: string;
		startContent?: Snippet;
		endContent?: Snippet;
		onValueChange?: (val: number | undefined) => void;
		class?: string;
		classNames?: SlotsToClasses<InputSlots>;
	} = $props();

	const formCtx = getFormContext();
	let isFocused = $state(false);
	let rawText = $state('');
	let inputEl: HTMLInputElement | undefined = $state();

	const formattedDisplay = $derived.by(() => {
		if (value === undefined || Number.isNaN(value)) return '';
		if (formatOptions) {
			try {
				return new Intl.NumberFormat(undefined, formatOptions).format(value);
			} catch {
				return String(value);
			}
		}
		return String(value);
	});

	$effect(() => {
		if (!isFocused) {
			rawText = formattedDisplay;
		}
	});

	const formError = $derived.by(() => {
		if (!name || !formCtx?.validationErrors) return undefined;
		const err = formCtx.validationErrors[name];
		return Array.isArray(err) ? err[0] : err;
	});

	const resolvedError = $derived(errorMessage ?? formError);
	const effInvalid = $derived(isInvalid ?? Boolean(resolvedError));
	const isFilled = $derived(value !== undefined && !Number.isNaN(value));
	const isFilledWithin = $derived(isFocused || isFilled || Boolean(placeholder));
	const hasHelper = $derived(Boolean(description || (effInvalid && resolvedError)));

	function clamp(n: number): number {
		return Math.min(maxValue, Math.max(minValue, n));
	}

	function commitText() {
		const cleaned = rawText.replace(/[^0-9eE.+-]/g, '');
		if (!cleaned) {
			value = undefined;
			onValueChange?.(undefined);
			return;
		}
		const parsed = Number(cleaned);
		if (!Number.isNaN(parsed)) {
			const clamped = clamp(parsed);
			value = clamped;
			onValueChange?.(clamped);
		}
	}

	function adjust(delta: number) {
		if (isDisabled || isReadOnly) return;
		const base = value ?? (minValue > -Infinity ? minValue : 0);
		const next = clamp(Number((base + delta).toFixed(10)));
		value = next;
		rawText = String(next);
		onValueChange?.(next);
	}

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

	const inlineStepDisabledDec = $derived(
		isDisabled || isReadOnly || (value !== undefined && value <= minValue)
	);
	const inlineStepDisabledInc = $derived(
		isDisabled || isReadOnly || (value !== undefined && value >= maxValue)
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
			class={cn(
				slots.inputWrapper(),
				!hideStepper && stepperVariant === 'inline' && 'px-0 gap-0 overflow-hidden',
				!hideStepper && stepperVariant === 'stacked' && 'pe-0 overflow-hidden',
				classNames?.inputWrapper
			)}
		>
			{#if label && labelPlacement === 'inside'}
				<label
					for={uid}
					class={cn(
						slots.label(),
						!hideStepper && stepperVariant === 'inline' && 'start-12',
						isRequired && "after:content-['*'] after:text-danger after:ms-0.5",
						classNames?.label
					)}
				>
					{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
				</label>
			{/if}

			{#if !hideStepper && stepperVariant === 'inline'}
				<button
					type="button"
					aria-label="Decrease value"
					disabled={inlineStepDisabledDec}
					onclick={() => adjust(-step)}
					class="h-full px-3 flex items-center justify-center border-e border-divider/50 text-default-500 hover:text-foreground hover:bg-default-200/50 active:bg-default-200/80 disabled:opacity-30 disabled:pointer-events-none cursor-pointer transition-colors shrink-0 select-none"
				>
					<Icon name="minus" class="size-3.5" />
				</button>
			{/if}

			<div
				class={cn(
					slots.innerWrapper(),
					!hideStepper && stepperVariant === 'inline' && 'px-3',
					labelPlacement === 'inside' && label && 'pt-4',
					'gap-1.5',
					classNames?.innerWrapper
				)}
			>
				{#if startContent}
					<div class="shrink-0 flex items-center">{@render startContent()}</div>
				{/if}
				<input
					bind:this={inputEl}
					id={uid}
					{name}
					type="text"
					inputmode="decimal"
					role="spinbutton"
					aria-valuenow={value}
					aria-valuemin={minValue > -Infinity ? minValue : undefined}
					aria-valuemax={maxValue < Infinity ? maxValue : undefined}
					value={isFocused ? rawText : formattedDisplay}
					disabled={isDisabled}
					readonly={isReadOnly}
					required={isRequired}
					placeholder={labelPlacement === 'inside' && label && !isFocused ? '' : placeholder}
					onfocus={() => {
						isFocused = true;
						rawText = value !== undefined ? String(value) : '';
					}}
					onblur={() => {
						isFocused = false;
						commitText();
					}}
					oninput={(e) => {
						rawText = (e.currentTarget as HTMLInputElement).value;
					}}
					onkeydown={(e) => {
						if (e.key === 'ArrowUp') {
							e.preventDefault();
							adjust(step);
						} else if (e.key === 'ArrowDown') {
							e.preventDefault();
							adjust(-step);
						} else if (e.key === 'Enter') {
							commitText();
						}
					}}
					class={cn(
						slots.input(),
						'tabular-nums',
						!hideStepper && stepperVariant === 'inline' && 'text-center',
						classNames?.input
					)}
				/>
				{#if isClearable && isFilled && !isReadOnly && !isDisabled}
					<button
						type="button"
						aria-label="Clear number"
						onclick={() => {
							value = undefined;
							rawText = '';
							onValueChange?.(undefined);
						}}
						class={cn(slots.clearButton(), classNames?.clearButton)}
					>
						<Icon name="close" class="size-3.5" />
					</button>
				{/if}
				{#if endContent}
					<div class="shrink-0 flex items-center">{@render endContent()}</div>
				{/if}
			</div>

			{#if !hideStepper && stepperVariant === 'inline'}
				<button
					type="button"
					aria-label="Increase value"
					disabled={inlineStepDisabledInc}
					onclick={() => adjust(step)}
					class="h-full px-3 flex items-center justify-center border-s border-divider/50 text-default-500 hover:text-foreground hover:bg-default-200/50 active:bg-default-200/80 disabled:opacity-30 disabled:pointer-events-none cursor-pointer transition-colors shrink-0 select-none"
				>
					<Icon name="plus" class="size-3.5" />
				</button>
			{:else if !hideStepper && stepperVariant === 'stacked'}
				<div class="flex flex-col h-full border-s border-divider/50 shrink-0">
					<button
						type="button"
						aria-label="Increase value"
						disabled={inlineStepDisabledInc}
						onclick={() => adjust(step)}
						class="flex-1 px-2.5 flex items-center justify-center border-b border-divider/50 text-default-500 hover:text-foreground hover:bg-default-200/50 disabled:opacity-30 cursor-pointer transition-colors"
					>
						<Icon name="chevron-up" class="size-3" />
					</button>
					<button
						type="button"
						aria-label="Decrease value"
						disabled={inlineStepDisabledDec}
						onclick={() => adjust(-step)}
						class="flex-1 px-2.5 flex items-center justify-center text-default-500 hover:text-foreground hover:bg-default-200/50 disabled:opacity-30 cursor-pointer transition-colors"
					>
						<Icon name="chevron-down" class="size-3" />
					</button>
				</div>
			{/if}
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
