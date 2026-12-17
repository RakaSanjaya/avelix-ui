<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Combobox as ComboboxPrimitive } from 'bits-ui';
	import { scale } from 'svelte/transition';
	import { inputVariants, type InputVariantProps } from '../input/input.variants.js';
	import { cn } from '../../utils/cn.js';
	import Icon from '../../icons/Icon.svelte';

	export interface AutocompleteOption {
		value: string;
		label: string;
		description?: string;
		disabled?: boolean;
	}

	const uid = $props.id();

	let {
		value = $bindable(''),
		inputValue = $bindable(''),
		items = [],
		label,
		placeholder = 'Search or select...',
		description,
		errorMessage,
		emptyContent = 'No results found.',
		variant = 'flat',
		color = 'primary',
		size = 'md',
		radius,
		labelPlacement = 'outside',
		isOpen = $bindable(false),
		isClearable = true,
		isRequired = false,
		isDisabled = false,
		isInvalid,
		startContent,
		onSelectionChange,
		onInputChange,
		class: className = ''
	}: InputVariantProps & {
		value?: string;
		inputValue?: string;
		items?: AutocompleteOption[];
		label?: string | Snippet;
		placeholder?: string;
		description?: string | Snippet;
		errorMessage?: string | Snippet;
		emptyContent?: string;
		isOpen?: boolean;
		isClearable?: boolean;
		isRequired?: boolean;
		startContent?: Snippet;
		onSelectionChange?: (val: string) => void;
		onInputChange?: (query: string) => void;
		class?: string;
	} = $props();

	let isFocused = $state(false);

	const filteredItems = $derived.by(() => {
		const q = inputValue.trim().toLowerCase();
		if (!q) return items;
		return items.filter(
			(item) =>
				item.label.toLowerCase().includes(q) ||
				(item.description?.toLowerCase().includes(q) ?? false)
		);
	});

	const effInvalid = $derived(isInvalid ?? Boolean(errorMessage));
	const isFilled = $derived(Boolean(inputValue && inputValue.length > 0));
	const isFilledWithin = $derived(isFocused || isOpen || isFilled || Boolean(placeholder));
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
	data-open={isOpen ? 'true' : undefined}
	data-filled={isFilled ? 'true' : undefined}
	data-filled-within={isFilledWithin ? 'true' : undefined}
	data-invalid={effInvalid ? 'true' : undefined}
	data-disabled={isDisabled ? 'true' : undefined}
	data-has-helper={hasHelper ? 'true' : undefined}
	class={cn(slots.base(), className)}
>
	<ComboboxPrimitive.Root
		type="single"
		bind:value
		bind:open={isOpen}
		{inputValue}
		disabled={isDisabled}
		required={isRequired}
		onValueChange={(v) => {
			const match = items.find((i) => i.value === v);
			if (match) inputValue = match.label;
			onSelectionChange?.(v);
		}}
	>
		{#if label && (labelPlacement === 'outside' || labelPlacement === 'outside-left')}
			<label
				for={uid}
				class={cn(
					slots.label(),
					isRequired && "after:content-['*'] after:text-danger after:ms-0.5"
				)}
			>
				{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
			</label>
		{/if}

		<div class={slots.mainWrapper()}>
			<div class={slots.inputWrapper()}>
				{#if label && labelPlacement === 'inside'}
					<label
						for={uid}
						class={cn(
							slots.label(),
							isRequired && "after:content-['*'] after:text-danger after:ms-0.5"
						)}
					>
						{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
					</label>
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
					<ComboboxPrimitive.Input
						id={uid}
						{placeholder}
						onfocus={() => (isFocused = true)}
						onblur={() => (isFocused = false)}
						oninput={(e) => {
							const q = (e.currentTarget as HTMLInputElement).value;
							inputValue = q;
							onInputChange?.(q);
						}}
						class={slots.input()}
					/>
					{#if isClearable && isFilled && !isDisabled}
						<button
							type="button"
							aria-label="Clear selection"
							onclick={() => {
								value = '';
								inputValue = '';
								onSelectionChange?.('');
								onInputChange?.('');
							}}
							class={slots.clearButton()}
						>
							<Icon name="close" class="size-4" />
						</button>
					{/if}
					<ComboboxPrimitive.Trigger
						aria-label="Toggle options"
						class="p-1 text-default-500 hover:text-foreground cursor-pointer rounded-full"
					>
						<Icon
							name="chevron-down"
							class={cn('size-4 transition-transform duration-150', isOpen && 'rotate-180')}
						/>
					</ComboboxPrimitive.Trigger>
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

		<ComboboxPrimitive.Portal>
			<ComboboxPrimitive.Content forceMount sideOffset={6}>
				{#snippet child({ props, wrapperProps, open })}
					{#if open}
						<div {...wrapperProps} class="z-50">
							<div
								{...props}
								transition:scale={{ duration: 150, start: 0.96, opacity: 0 }}
								class="z-50 min-w-[var(--bits-combobox-anchor-width)] p-1.5 rounded-large bg-content1 text-foreground shadow-medium outline-none border border-divider/30"
							>
								<div class="max-h-64 w-full flex flex-col gap-0.5 overflow-y-auto scrollbar-hide">
									{#if filteredItems.length === 0}
										<div class="py-4 text-center text-small text-default-400">
											{emptyContent}
										</div>
									{:else}
										{#each filteredItems as item (item.value)}
											<ComboboxPrimitive.Item
												value={item.value}
												label={item.label}
												disabled={item.disabled}
												class="flex items-center justify-between gap-2 px-2 py-1.5 rounded-small text-small cursor-pointer outline-none select-none data-[highlighted]:bg-default/40 data-[selected]:font-medium data-[disabled]:opacity-disabled"
											>
												{#snippet children({ selected })}
													<div class="flex flex-col items-start min-w-0">
														<span class="truncate">{item.label}</span>
														{#if item.description}
															<span class="text-tiny text-default-400">{item.description}</span>
														{/if}
													</div>
													{#if selected}
														<Icon name="check" class="size-3.5 shrink-0 text-primary" />
													{/if}
												{/snippet}
											</ComboboxPrimitive.Item>
										{/each}
									{/if}
								</div>
							</div>
						</div>
					{/if}
				{/snippet}
			</ComboboxPrimitive.Content>
		</ComboboxPrimitive.Portal>
	</ComboboxPrimitive.Root>
</div>
