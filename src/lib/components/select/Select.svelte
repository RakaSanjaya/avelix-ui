<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import { Select as SelectPrimitive } from 'bits-ui';
	import { scale } from 'svelte/transition';
	import { inputVariants, type InputVariantProps } from '../input/input.variants.js';
	import { setSelectContext } from './select-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	export interface SelectOptionItem {
		value: string;
		label: string;
		description?: string;
		disabled?: boolean;
	}

	const uid = $props.id();

	let {
		selectionMode = 'single',
		value = $bindable<string | string[]>(''),
		items,
		label,
		placeholder = 'Select an option',
		description,
		errorMessage,
		variant = 'flat',
		color = 'primary',
		size = 'md',
		radius,
		labelPlacement = 'outside',
		isOpen = $bindable(false),
		isSearchable = false,
		searchValue = $bindable(''),
		searchPlaceholder = 'Search options...',
		emptyContent = 'No results found.',
		isRequired = false,
		isDisabled = false,
		isInvalid,
		name,
		ariaLabel,
		startContent,
		renderValue,
		onSelectionChange,
		class: className = '',
		classNames,
		children
	}: InputVariantProps & {
		selectionMode?: 'single' | 'multiple';
		value?: string | string[];
		items?: SelectOptionItem[];
		label?: string | Snippet;
		placeholder?: string;
		description?: string | Snippet;
		errorMessage?: string | Snippet;
		isOpen?: boolean;
		isSearchable?: boolean;
		searchValue?: string;
		searchPlaceholder?: string;
		emptyContent?: string;
		isRequired?: boolean;
		name?: string;
		ariaLabel?: string;
		startContent?: Snippet;
		renderValue?: Snippet<[SelectOptionItem[]]>;
		onSelectionChange?: (val: string | string[]) => void;
		class?: string;
		classNames?: SlotsToClasses<
			| 'base'
			| 'label'
			| 'trigger'
			| 'mainWrapper'
			| 'innerWrapper'
			| 'selectorIcon'
			| 'value'
			| 'popoverContent'
			| 'searchInput'
			| 'emptyContent'
			| 'helperWrapper'
			| 'description'
			| 'errorMessage'
		>;
		children?: Snippet;
	} = $props();

	let registeredLabels = $state<Record<string, string>>({});
	let searchInputEl: HTMLInputElement | undefined = $state();

	setSelectContext({
		registerItem(val, lbl) {
			untrack(() => {
				if (registeredLabels[val] !== lbl) {
					registeredLabels[val] = lbl;
				}
			});
		},
		get searchQuery() {
			return isSearchable ? searchValue : '';
		}
	});

	$effect(() => {
		if (isOpen && isSearchable) {
			queueMicrotask(() => searchInputEl?.focus());
		} else if (!isOpen && isSearchable) {
			untrack(() => {
				searchValue = '';
			});
		}
	});

	const filteredItems = $derived.by(() => {
		if (!items) return undefined;
		const q = isSearchable ? searchValue.trim().toLowerCase() : '';
		if (!q) return items;
		return items.filter((item) =>
			`${item.label} ${item.description ?? ''} ${item.value}`.toLowerCase().includes(q)
		);
	});

	const effInvalid = $derived(isInvalid ?? Boolean(errorMessage));
	const selectedList = $derived.by((): SelectOptionItem[] => {
		const keys = Array.isArray(value) ? value : value ? [value] : [];
		return keys.map((k) => {
			const found = items?.find((i) => i.value === k);
			return found ?? { value: k, label: registeredLabels[k] ?? k };
		});
	});

	const hasValue = $derived(selectedList.length > 0);
	const isFilledWithin = $derived(isOpen || hasValue || Boolean(placeholder));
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

{#snippet triggerContent()}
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
		<SelectPrimitive.Trigger
			id={uid}
			disabled={isDisabled}
			aria-label={ariaLabel ?? (typeof label === 'string' ? label : undefined)}
			class={cn(
				slots.inputWrapper(),
				'cursor-pointer justify-between text-start',
				classNames?.trigger
			)}
		>
			{#if label && labelPlacement === 'inside'}
				<span
					class={cn(
						slots.label(),
						isRequired && "after:content-['*'] after:text-danger after:ms-0.5",
						classNames?.label
					)}
				>
					{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
				</span>
			{/if}
			<div
				class={cn(
					slots.innerWrapper(),
					labelPlacement === 'inside' && label && 'pt-4',
					'gap-1.5 overflow-hidden',
					classNames?.innerWrapper
				)}
			>
				{#if startContent}
					<span class="shrink-0 flex items-center">{@render startContent()}</span>
				{/if}
				<span
					class={cn(
						'flex-1 truncate text-small',
						hasValue ? 'text-foreground' : 'text-default-500',
						classNames?.value
					)}
				>
					{#if hasValue}
						{#if renderValue}
							{@render renderValue(selectedList)}
						{:else}
							{selectedList.map((i) => i.label).join(', ')}
						{/if}
					{:else}
						{placeholder}
					{/if}
				</span>
			</div>
			<Icon
				name="chevron-down"
				class={cn(
					'size-4 text-default-500 shrink-0 transition-transform duration-150',
					isOpen && 'rotate-180',
					classNames?.selectorIcon
				)}
			/>
		</SelectPrimitive.Trigger>

		{#if hasHelper}
			<div class={cn(slots.helperWrapper(), classNames?.helperWrapper)}>
				{#if effInvalid && errorMessage}
					<div class={cn(slots.errorMessage(), classNames?.errorMessage)}>
						{#if typeof errorMessage === 'string'}{errorMessage}{:else}{@render errorMessage()}{/if}
					</div>
				{:else if description}
					<div class={cn(slots.description(), classNames?.description)}>
						{#if typeof description === 'string'}{description}{:else}{@render description()}{/if}
					</div>
				{/if}
			</div>
		{/if}
	</div>
{/snippet}

{#snippet portalContent()}
	<SelectPrimitive.Portal>
		<SelectPrimitive.Content forceMount sideOffset={6}>
			{#snippet child({ props, wrapperProps, open })}
				{#if open}
					<div {...wrapperProps} class="z-[70]">
						<div
							{...props}
							transition:scale={{ duration: 150, start: 0.96, opacity: 0 }}
							class={cn(
								'z-[70] min-w-[var(--bits-select-anchor-width)] p-1.5 rounded-large bg-content1 text-foreground shadow-large outline-none border border-divider/70',
								classNames?.popoverContent
							)}
						>
							{#if isSearchable}
								<div class="flex items-center gap-2 px-2.5 py-1.5 mb-1.5 rounded-medium bg-default-100/70 dark:bg-content2/70 border border-divider/60 focus-within:border-primary transition-colors">
									<Icon name="search" class="size-3.5 text-default-400 shrink-0" />
									<input
										bind:this={searchInputEl}
										type="text"
										bind:value={searchValue}
										placeholder={searchPlaceholder}
										onkeydown={(e) => {
											if (e.key !== 'Escape') e.stopPropagation();
										}}
										class={cn(
											'w-full bg-transparent outline-none text-small text-foreground placeholder:text-default-400',
											classNames?.searchInput
										)}
									/>
									{#if searchValue}
										<button
											type="button"
											aria-label="Clear search"
											onclick={() => {
												searchValue = '';
												searchInputEl?.focus();
											}}
											class="size-5 rounded-full inline-flex items-center justify-center text-default-400 hover:text-foreground hover:bg-default-200/70 cursor-pointer shrink-0 transition-colors"
										>
											<Icon name="close" class="size-3" />
										</button>
									{/if}
								</div>
							{/if}

							<div class="max-h-64 w-full flex flex-col gap-0.5 overflow-y-auto scrollbar-hide">
								{#if filteredItems}
									{#if filteredItems.length === 0}
										<div class={cn('py-6 px-3 text-center text-small text-default-400', classNames?.emptyContent)}>
											{emptyContent}
										</div>
									{:else}
										{#each filteredItems as item (item.value)}
											<SelectPrimitive.Item
												value={item.value}
												label={item.label}
												disabled={item.disabled}
												class="flex items-center justify-between gap-2 px-2.5 py-2 rounded-medium text-small cursor-pointer outline-none select-none transition-colors data-[highlighted]:bg-default-100 data-[selected]:bg-primary/12 data-[selected]:text-primary data-[selected]:font-medium data-[disabled]:opacity-disabled data-[disabled]:pointer-events-none"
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
											</SelectPrimitive.Item>
										{/each}
									{/if}
								{/if}
								{@render children?.()}
							</div>
						</div>
					</div>
				{/if}
			{/snippet}
		</SelectPrimitive.Content>
	</SelectPrimitive.Portal>
{/snippet}

<div
	data-open={isOpen ? 'true' : undefined}
	data-filled={hasValue ? 'true' : undefined}
	data-filled-within={isFilledWithin ? 'true' : undefined}
	data-invalid={effInvalid ? 'true' : undefined}
	data-disabled={isDisabled ? 'true' : undefined}
	data-has-helper={hasHelper ? 'true' : undefined}
	class={cn(slots.base(), classNames?.base, className)}
>
	{#if selectionMode === 'multiple'}
		<SelectPrimitive.Root
			type="multiple"
			bind:value={value as string[]}
			bind:open={isOpen}
			{name}
			disabled={isDisabled}
			required={isRequired}
			onValueChange={(v) => onSelectionChange?.(v)}
		>
			{@render triggerContent()}
			{@render portalContent()}
		</SelectPrimitive.Root>
	{:else}
		<SelectPrimitive.Root
			type="single"
			bind:value={value as string}
			bind:open={isOpen}
			{name}
			disabled={isDisabled}
			required={isRequired}
			onValueChange={(v) => onSelectionChange?.(v)}
		>
			{@render triggerContent()}
			{@render portalContent()}
		</SelectPrimitive.Root>
	{/if}
</div>
