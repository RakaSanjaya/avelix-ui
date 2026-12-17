<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DateRangePicker as DateRangePickerPrimitive, Portal } from 'bits-ui';
	import type { DateValue } from '@internationalized/date';
	import { scale } from 'svelte/transition';
	import { inputVariants, type InputVariantProps } from '../input/input.variants.js';
	import { calendarVariants } from '../calendar/calendar.variants.js';
	import type { DateRangeValue } from '../range-calendar/RangeCalendar.svelte';
	import { cn } from '../../utils/cn.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		value = $bindable<DateRangeValue>({ start: undefined, end: undefined }),
		placeholder = $bindable<DateValue | undefined>(undefined),
		isOpen = $bindable(false),
		minValue,
		maxValue,
		visibleMonths = 1,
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
		value?: DateRangeValue;
		placeholder?: DateValue;
		isOpen?: boolean;
		minValue?: DateValue;
		maxValue?: DateValue;
		visibleMonths?: number;
		label?: string | Snippet;
		description?: string | Snippet;
		errorMessage?: string | Snippet;
		color?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
		isRequired?: boolean;
		isReadOnly?: boolean;
		onChange?: (val: DateRangeValue) => void;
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

	const rangeHighlightClass = $derived.by(() => {
		const c = color ?? 'primary';
		const map: Record<string, string> = {
			default: 'data-[highlighted]:bg-default-100 data-[highlighted]:text-foreground data-[selection-start]:!bg-foreground data-[selection-start]:!text-background data-[selection-end]:!bg-foreground data-[selection-end]:!text-background',
			primary: 'data-[highlighted]:bg-primary-50 data-[highlighted]:text-primary dark:data-[highlighted]:text-primary-600 data-[selection-start]:!bg-primary data-[selection-start]:!text-primary-foreground data-[selection-end]:!bg-primary data-[selection-end]:!text-primary-foreground',
			secondary: 'data-[highlighted]:bg-secondary-50 data-[highlighted]:text-secondary dark:data-[highlighted]:text-secondary-600 data-[selection-start]:!bg-secondary data-[selection-start]:!text-secondary-foreground data-[selection-end]:!bg-secondary data-[selection-end]:!text-secondary-foreground',
			success: 'data-[highlighted]:bg-success-50 data-[highlighted]:text-success-700 dark:data-[highlighted]:text-success-600 data-[selection-start]:!bg-success data-[selection-start]:!text-success-foreground data-[selection-end]:!bg-success data-[selection-end]:!text-success-foreground',
			warning: 'data-[highlighted]:bg-warning-50 data-[highlighted]:text-warning-700 dark:data-[highlighted]:text-warning-600 data-[selection-start]:!bg-warning data-[selection-start]:!text-warning-foreground data-[selection-end]:!bg-warning data-[selection-end]:!text-warning-foreground',
			danger: 'data-[highlighted]:bg-danger-50 data-[highlighted]:text-danger dark:data-[highlighted]:text-danger-500 data-[selection-start]:!bg-danger data-[selection-start]:!text-danger-foreground data-[selection-end]:!bg-danger data-[selection-end]:!text-danger-foreground'
		};
		return map[c] ?? map.primary;
	});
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
	<DateRangePickerPrimitive.Root
		bind:value
		bind:placeholder
		bind:open={isOpen}
		{minValue}
		{maxValue}
		numberOfMonths={visibleMonths}
		disabled={isDisabled}
		readonly={isReadOnly}
		required={isRequired}
		onValueChange={(v) => onChange?.(v)}
	>
		{#if label && (labelPlacement === 'outside' || labelPlacement === 'outside-left')}
			<DateRangePickerPrimitive.Label
				class={cn(
					slots.label(),
					isRequired && "after:content-['*'] after:text-danger after:ms-0.5"
				)}
			>
				{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
			</DateRangePickerPrimitive.Label>
		{/if}

		<div class={slots.mainWrapper()}>
			<div class={slots.inputWrapper()}>
				{#if label && labelPlacement === 'inside'}
					<DateRangePickerPrimitive.Label
						class={cn(
							slots.label(),
							isRequired && "after:content-['*'] after:text-danger after:ms-0.5"
						)}
					>
						{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
					</DateRangePickerPrimitive.Label>
				{/if}

				<div
					class={cn(
						slots.innerWrapper(),
						labelPlacement === 'inside' && label && 'pt-4',
						'justify-between gap-2'
					)}
				>
					<div class="flex items-center gap-1 text-small text-foreground min-w-0 overflow-x-auto">
						<DateRangePickerPrimitive.Input type="start" class="flex items-center gap-0.5 outline-none shrink-0">
							{#snippet children({ segments })}
								{#each segments as { part, value: segVal }}
									<DateRangePickerPrimitive.Segment
										{part}
										class="px-0.5 py-0.5 rounded-small outline-none tabular-nums font-medium focus:bg-primary/15 focus:text-primary data-[placeholder]:text-default-400 data-[placeholder]:font-normal transition-colors"
									>
										{segVal}
									</DateRangePickerPrimitive.Segment>
								{/each}
							{/snippet}
						</DateRangePickerPrimitive.Input>
						<span aria-hidden="true" class="text-default-400 px-0.5 shrink-0">–</span>
						<DateRangePickerPrimitive.Input type="end" class="flex items-center gap-0.5 outline-none shrink-0">
							{#snippet children({ segments })}
								{#each segments as { part, value: segVal }}
									<DateRangePickerPrimitive.Segment
										{part}
										class="px-0.5 py-0.5 rounded-small outline-none tabular-nums font-medium focus:bg-primary/15 focus:text-primary data-[placeholder]:text-default-400 data-[placeholder]:font-normal transition-colors"
									>
										{segVal}
									</DateRangePickerPrimitive.Segment>
								{/each}
							{/snippet}
						</DateRangePickerPrimitive.Input>
					</div>

					<DateRangePickerPrimitive.Trigger
						aria-label="Open range calendar"
						class="size-7 -me-1 inline-flex items-center justify-center rounded-small text-default-500 hover:bg-default-200/70 hover:text-foreground active:scale-95 cursor-pointer transition-all shrink-0"
					>
						<Icon name="calendar" class="size-4" />
					</DateRangePickerPrimitive.Trigger>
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

		<Portal>
			<DateRangePickerPrimitive.Content forceMount sideOffset={8}>
				{#snippet child({ props, wrapperProps, open })}
					{#if open}
						<div {...wrapperProps} class="z-[70]">
							<div
								{...props}
								transition:scale={{ duration: 150, start: 0.96, opacity: 0 }}
								class={cn(calSlots.base(), 'shadow-large border border-divider/70 bg-content1')}
							>
								<DateRangePickerPrimitive.Calendar>
									{#snippet children({ months, weekdays })}
										<div class={calSlots.headerWrapper()}>
											<DateRangePickerPrimitive.Header class={calSlots.header()}>
												<DateRangePickerPrimitive.PrevButton class={calSlots.prevButton()}>
													<Icon name="chevron-left" class="size-4" />
												</DateRangePickerPrimitive.PrevButton>
												<DateRangePickerPrimitive.Heading class={calSlots.title()} />
												<DateRangePickerPrimitive.NextButton class={calSlots.nextButton()}>
													<Icon name="chevron-right" class="size-4" />
												</DateRangePickerPrimitive.NextButton>
											</DateRangePickerPrimitive.Header>
										</div>
										<div class={calSlots.gridWrapper()}>
											{#each months as month (month.value.toString())}
												<DateRangePickerPrimitive.Grid class={calSlots.grid()}>
													<DateRangePickerPrimitive.GridHead class={calSlots.gridHeader()}>
														<DateRangePickerPrimitive.GridRow class={calSlots.gridHeaderRow()}>
															{#each weekdays as day}
																<DateRangePickerPrimitive.HeadCell class={calSlots.gridHeaderCell()}>
																	{day}
																</DateRangePickerPrimitive.HeadCell>
															{/each}
														</DateRangePickerPrimitive.GridRow>
													</DateRangePickerPrimitive.GridHead>
													<DateRangePickerPrimitive.GridBody class={calSlots.gridBody()}>
														{#each month.weeks as weekDates}
															<DateRangePickerPrimitive.GridRow class={calSlots.gridBodyRow()}>
																{#each weekDates as date (date.toString())}
																	<DateRangePickerPrimitive.Cell {date} month={month.value} class={calSlots.cell()}>
																		<DateRangePickerPrimitive.Day
																			class={cn(
																				calSlots.cellButton(),
																				'data-[highlighted]:rounded-none data-[selection-start]:rounded-s-full data-[selection-end]:rounded-e-full',
																				rangeHighlightClass
																			)}
																		/>
																	</DateRangePickerPrimitive.Cell>
																{/each}
															</DateRangePickerPrimitive.GridRow>
														{/each}
													</DateRangePickerPrimitive.GridBody>
												</DateRangePickerPrimitive.Grid>
											{/each}
										</div>
									{/snippet}
								</DateRangePickerPrimitive.Calendar>
							</div>
						</div>
					{/if}
				{/snippet}
			</DateRangePickerPrimitive.Content>
		</Portal>
	</DateRangePickerPrimitive.Root>
</div>
