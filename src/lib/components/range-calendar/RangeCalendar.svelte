<script lang="ts">
	import { RangeCalendar as RangeCalendarPrimitive } from 'bits-ui';
	import type { DateValue } from '@internationalized/date';
	import {
		calendarVariants,
		type CalendarSlots,
		type CalendarVariantProps
	} from '../calendar/calendar.variants.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	export interface DateRangeValue {
		start: DateValue | undefined;
		end: DateValue | undefined;
	}

	let {
		value = $bindable<DateRangeValue>({ start: undefined, end: undefined }),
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
		value?: DateRangeValue;
		placeholder?: DateValue;
		minValue?: DateValue;
		maxValue?: DateValue;
		isDateUnavailable?: (date: DateValue) => boolean;
		visibleMonths?: number;
		weekdayStyle?: 'narrow' | 'short' | 'long';
		isDisabled?: boolean;
		isReadOnly?: boolean;
		onChange?: (val: DateRangeValue) => void;
		class?: string;
		classNames?: SlotsToClasses<CalendarSlots>;
	} = $props();

	const slots = $derived(calendarVariants({ color, radius }));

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

<RangeCalendarPrimitive.Root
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
			<RangeCalendarPrimitive.Header class={cn(slots.header(), classNames?.header)}>
				<RangeCalendarPrimitive.PrevButton class={cn(slots.prevButton(), classNames?.prevButton)}>
					<Icon name="chevron-left" class="size-4" />
				</RangeCalendarPrimitive.PrevButton>
				<RangeCalendarPrimitive.Heading class={cn(slots.title(), classNames?.title)} />
				<RangeCalendarPrimitive.NextButton class={cn(slots.nextButton(), classNames?.nextButton)}>
					<Icon name="chevron-right" class="size-4" />
				</RangeCalendarPrimitive.NextButton>
			</RangeCalendarPrimitive.Header>
		</div>

		<div class={cn(slots.gridWrapper(), classNames?.gridWrapper)}>
			{#each months as month (month.value.toString())}
				<RangeCalendarPrimitive.Grid class={cn(slots.grid(), classNames?.grid)}>
					<RangeCalendarPrimitive.GridHead class={cn(slots.gridHeader(), classNames?.gridHeader)}>
						<RangeCalendarPrimitive.GridRow class={cn(slots.gridHeaderRow(), classNames?.gridHeaderRow)}>
							{#each weekdays as day}
								<RangeCalendarPrimitive.HeadCell class={cn(slots.gridHeaderCell(), classNames?.gridHeaderCell)}>
									{day}
								</RangeCalendarPrimitive.HeadCell>
							{/each}
						</RangeCalendarPrimitive.GridRow>
					</RangeCalendarPrimitive.GridHead>
					<RangeCalendarPrimitive.GridBody class={cn(slots.gridBody(), classNames?.gridBody)}>
						{#each month.weeks as weekDates}
							<RangeCalendarPrimitive.GridRow class={cn(slots.gridBodyRow(), classNames?.gridBodyRow)}>
								{#each weekDates as date (date.toString())}
									<RangeCalendarPrimitive.Cell
										{date}
										month={month.value}
										class={cn(slots.cell(), classNames?.cell)}
									>
										<RangeCalendarPrimitive.Day
											class={cn(
												slots.cellButton(),
												'data-[highlighted]:rounded-none data-[selection-start]:rounded-s-full data-[selection-end]:rounded-e-full',
												rangeHighlightClass,
												classNames?.cellButton
											)}
										/>
									</RangeCalendarPrimitive.Cell>
								{/each}
							</RangeCalendarPrimitive.GridRow>
						{/each}
					</RangeCalendarPrimitive.GridBody>
				</RangeCalendarPrimitive.Grid>
			{/each}
		</div>
	{/snippet}
</RangeCalendarPrimitive.Root>
