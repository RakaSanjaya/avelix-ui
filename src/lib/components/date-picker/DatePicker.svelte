<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DatePicker as DatePickerPrimitive } from 'bits-ui';
	import type { DateValue } from '@internationalized/date';
	import { scale } from 'svelte/transition';
	import { inputVariants, type InputVariantProps } from '../input/input.variants.js';
	import { calendarVariants } from '../calendar/calendar.variants.js';
	import { cn } from '../../utils/cn.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		value = $bindable<DateValue | undefined>(undefined),
		placeholder = $bindable<DateValue | undefined>(undefined),
		isOpen = $bindable(false),
		minValue,
		maxValue,
		isDateUnavailable,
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
		onChange,
		class: className = ''
	}: Omit<InputVariantProps, 'color'> & {
		value?: DateValue;
		placeholder?: DateValue;
		isOpen?: boolean;
		minValue?: DateValue;
		maxValue?: DateValue;
		isDateUnavailable?: (date: DateValue) => boolean;
		label?: string | Snippet;
		description?: string | Snippet;
		errorMessage?: string | Snippet;
		color?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
		isRequired?: boolean;
		isReadOnly?: boolean;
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
	const calSlots = $derived(calendarVariants({ color }));
</script>

<div
	data-focus={isFocused ? 'true' : undefined}
	data-open={isOpen ? 'true' : undefined}
	data-filled="true"
	data-filled-within="true"
	data-invalid={effInvalid ? 'true' : undefined}
	data-disabled={isDisabled ? 'true' : undefined}
	data-has-helper={hasHelper ? 'true' : undefined}
	onfocusin={() => (isFocused = true)}
	onfocusout={() => (isFocused = false)}
	class={cn(slots.base(), className)}
>
	<DatePickerPrimitive.Root
		bind:value
		bind:placeholder
		bind:open={isOpen}
		{minValue}
		{maxValue}
		{isDateUnavailable}
		disabled={isDisabled}
		readonly={isReadOnly}
		required={isRequired}
		onValueChange={(v) => onChange?.(v)}
	>
		{#if label && (labelPlacement === 'outside' || labelPlacement === 'outside-left')}
			<DatePickerPrimitive.Label
				class={cn(
					slots.label(),
					isRequired && "after:content-['*'] after:text-danger after:ms-0.5"
				)}
			>
				{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
			</DatePickerPrimitive.Label>
		{/if}

		<div class={slots.mainWrapper()}>
			<div class={slots.inputWrapper()}>
				{#if label && labelPlacement === 'inside'}
					<DatePickerPrimitive.Label
						class={cn(
							slots.label(),
							isRequired && "after:content-['*'] after:text-danger after:ms-0.5"
						)}
					>
						{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
					</DatePickerPrimitive.Label>
				{/if}

				<div
					class={cn(
						slots.innerWrapper(),
						labelPlacement === 'inside' && label && 'pt-4',
						'justify-between gap-2'
					)}
				>
					<DatePickerPrimitive.Input class="flex items-center gap-0.5 text-small text-foreground outline-none min-w-0">
						{#snippet children({ segments })}
							{#each segments as { part, value: segVal }}
								<DatePickerPrimitive.Segment
									{part}
									class="px-1 py-0.5 rounded-small outline-none tabular-nums font-medium focus:bg-primary/15 focus:text-primary data-[placeholder]:text-default-400 data-[placeholder]:font-normal transition-colors"
								>
									{segVal}
								</DatePickerPrimitive.Segment>
							{/each}
						{/snippet}
					</DatePickerPrimitive.Input>

					<DatePickerPrimitive.Trigger
						aria-label="Open calendar"
						class="size-7 -me-1 inline-flex items-center justify-center rounded-small text-default-500 hover:bg-default-200/70 hover:text-foreground active:scale-95 cursor-pointer transition-all shrink-0"
					>
						<Icon name="calendar" class="size-4" />
					</DatePickerPrimitive.Trigger>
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

		<DatePickerPrimitive.Portal>
			<DatePickerPrimitive.Content forceMount sideOffset={8}>
				{#snippet child({ props, wrapperProps, open })}
					{#if open}
						<div {...wrapperProps} class="z-[70]">
							<div
								{...props}
								transition:scale={{ duration: 150, start: 0.96, opacity: 0 }}
								class={cn(calSlots.base(), 'shadow-large border border-divider/70 bg-content1')}
							>
								<DatePickerPrimitive.Calendar>
									{#snippet children({ months, weekdays })}
										<div class={calSlots.headerWrapper()}>
											<DatePickerPrimitive.Header class={calSlots.header()}>
												<DatePickerPrimitive.PrevButton class={calSlots.prevButton()}>
													<Icon name="chevron-left" class="size-4" />
												</DatePickerPrimitive.PrevButton>
												<DatePickerPrimitive.Heading class={calSlots.title()} />
												<DatePickerPrimitive.NextButton class={calSlots.nextButton()}>
													<Icon name="chevron-right" class="size-4" />
												</DatePickerPrimitive.NextButton>
											</DatePickerPrimitive.Header>
										</div>
										<div class={calSlots.gridWrapper()}>
											{#each months as month (month.value.toString())}
												<DatePickerPrimitive.Grid class={calSlots.grid()}>
													<DatePickerPrimitive.GridHead class={calSlots.gridHeader()}>
														<DatePickerPrimitive.GridRow class={calSlots.gridHeaderRow()}>
															{#each weekdays as day}
																<DatePickerPrimitive.HeadCell class={calSlots.gridHeaderCell()}>
																	{day}
																</DatePickerPrimitive.HeadCell>
															{/each}
														</DatePickerPrimitive.GridRow>
													</DatePickerPrimitive.GridHead>
													<DatePickerPrimitive.GridBody class={calSlots.gridBody()}>
														{#each month.weeks as weekDates}
															<DatePickerPrimitive.GridRow class={calSlots.gridBodyRow()}>
																{#each weekDates as date (date.toString())}
																	<DatePickerPrimitive.Cell {date} month={month.value} class={calSlots.cell()}>
																		<DatePickerPrimitive.Day class={calSlots.cellButton()} />
																	</DatePickerPrimitive.Cell>
																{/each}
															</DatePickerPrimitive.GridRow>
														{/each}
													</DatePickerPrimitive.GridBody>
												</DatePickerPrimitive.Grid>
											{/each}
										</div>
									{/snippet}
								</DatePickerPrimitive.Calendar>
							</div>
						</div>
					{/if}
				{/snippet}
			</DatePickerPrimitive.Content>
		</DatePickerPrimitive.Portal>
	</DatePickerPrimitive.Root>
</div>
