<script lang="ts">
	import { Calendar as CalendarPrimitive } from 'bits-ui';
	import type { DateValue } from '@internationalized/date';
	import {
		calendarVariants,
		type CalendarSlots,
		type CalendarVariantProps
	} from './calendar.variants.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		value = $bindable<DateValue | undefined>(undefined),
		placeholder = $bindable<DateValue | undefined>(undefined),
		minValue,
		maxValue,
		isDateUnavailable,
		visibleMonths = 1,
		weekdayStyle = 'narrow',
		color = 'primary',
		radius = 'lg',
		isDisabled = false,
		isReadOnly = false,
		onChange,
		class: className = '',
		classNames
	}: CalendarVariantProps & {
		value?: DateValue;
		placeholder?: DateValue;
		minValue?: DateValue;
		maxValue?: DateValue;
		isDateUnavailable?: (date: DateValue) => boolean;
		visibleMonths?: number;
		weekdayStyle?: 'narrow' | 'short' | 'long';
		isDisabled?: boolean;
		isReadOnly?: boolean;
		onChange?: (val: DateValue | undefined) => void;
		class?: string;
		classNames?: SlotsToClasses<CalendarSlots>;
	} = $props();

	const slots = $derived(calendarVariants({ color, radius }));
</script>

<CalendarPrimitive.Root
	type="single"
	bind:value
	bind:placeholder
	{minValue}
	{maxValue}
	{isDateUnavailable}
	numberOfMonths={visibleMonths}
	weekdayFormat={weekdayStyle}
	disabled={isDisabled}
	readonly={isReadOnly}
	onValueChange={(v) => onChange?.(v)}
	class={cn(slots.base(), isDisabled && 'opacity-disabled pointer-events-none', classNames?.base, className)}
>
	{#snippet children({ months, weekdays })}
		<div class={cn(slots.headerWrapper(), classNames?.headerWrapper)}>
			<CalendarPrimitive.Header class={cn(slots.header(), classNames?.header)}>
				<CalendarPrimitive.PrevButton class={cn(slots.prevButton(), classNames?.prevButton)}>
					<Icon name="chevron-left" class="size-4" />
				</CalendarPrimitive.PrevButton>
				<CalendarPrimitive.Heading class={cn(slots.title(), classNames?.title)} />
				<CalendarPrimitive.NextButton class={cn(slots.nextButton(), classNames?.nextButton)}>
					<Icon name="chevron-right" class="size-4" />
				</CalendarPrimitive.NextButton>
			</CalendarPrimitive.Header>
		</div>

		<div class={cn(slots.gridWrapper(), classNames?.gridWrapper)}>
			{#each months as month (month.value.toString())}
				<CalendarPrimitive.Grid class={cn(slots.grid(), classNames?.grid)}>
					<CalendarPrimitive.GridHead class={cn(slots.gridHeader(), classNames?.gridHeader)}>
						<CalendarPrimitive.GridRow class={cn(slots.gridHeaderRow(), classNames?.gridHeaderRow)}>
							{#each weekdays as day}
								<CalendarPrimitive.HeadCell class={cn(slots.gridHeaderCell(), classNames?.gridHeaderCell)}>
									{day}
								</CalendarPrimitive.HeadCell>
							{/each}
						</CalendarPrimitive.GridRow>
					</CalendarPrimitive.GridHead>
					<CalendarPrimitive.GridBody class={cn(slots.gridBody(), classNames?.gridBody)}>
						{#each month.weeks as weekDates}
							<CalendarPrimitive.GridRow class={cn(slots.gridBodyRow(), classNames?.gridBodyRow)}>
								{#each weekDates as date (date.toString())}
									<CalendarPrimitive.Cell {date} month={month.value} class={cn(slots.cell(), classNames?.cell)}>
										<CalendarPrimitive.Day class={cn(slots.cellButton(), classNames?.cellButton)} />
									</CalendarPrimitive.Cell>
								{/each}
							</CalendarPrimitive.GridRow>
						{/each}
					</CalendarPrimitive.GridBody>
				</CalendarPrimitive.Grid>
			{/each}
		</div>
	{/snippet}
</CalendarPrimitive.Root>
