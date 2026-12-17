<script lang="ts">
	import type { StepItem } from './index.js';
	import {
		stepperVariants,
		type StepperSlots,
		type StepperVariantProps
	} from './stepper.variants.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor, SlotsToClasses } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		items = [],
		activeStep = $bindable(0),
		orientation = 'horizontal',
		variant = 'solid',
		size = 'md',
		radius = 'md',
		color = 'primary',
		isClickable = true,
		onStepChange,
		class: className = '',
		classNames
	}: StepperVariantProps & {
		items?: StepItem[];
		activeStep?: number;
		color?: AvelixUIColor;
		isClickable?: boolean;
		onStepChange?: (index: number) => void;
		class?: string;
		classNames?: SlotsToClasses<StepperSlots>;
	} = $props();

	const slots = $derived(stepperVariants({ size, orientation, variant, radius }));

	const solidIndicatorMap: Record<AvelixUIColor, string> = {
		default: 'bg-foreground text-background border-foreground',
		primary: 'bg-primary text-primary-foreground border-primary',
		secondary: 'bg-secondary text-secondary-foreground border-secondary',
		success: 'bg-success text-success-foreground border-success',
		warning: 'bg-warning text-warning-foreground border-warning',
		danger: 'bg-danger text-danger-foreground border-danger'
	};

	const flatIndicatorMap: Record<AvelixUIColor, string> = {
		default: 'bg-default-200/80 text-foreground border-default-300',
		primary: 'bg-primary/15 text-primary border-primary/40',
		secondary: 'bg-secondary/15 text-secondary border-secondary/40',
		success: 'bg-success/15 text-success border-success/40',
		warning: 'bg-warning/15 text-warning-700 dark:text-warning border-warning/40',
		danger: 'bg-danger/15 text-danger border-danger/40'
	};

	const borderedIndicatorMap: Record<AvelixUIColor, string> = {
		default: 'bg-content1 text-foreground border-foreground',
		primary: 'bg-content1 text-primary border-primary',
		secondary: 'bg-content1 text-secondary border-secondary',
		success: 'bg-content1 text-success border-success',
		warning: 'bg-content1 text-warning-700 dark:text-warning border-warning',
		danger: 'bg-content1 text-danger border-danger'
	};

	const ringMap: Record<AvelixUIColor, string> = {
		default: 'ring-4 ring-default-400/20',
		primary: 'ring-4 ring-primary/18',
		secondary: 'ring-4 ring-secondary/18',
		success: 'ring-4 ring-success/18',
		warning: 'ring-4 ring-warning/20',
		danger: 'ring-4 ring-danger/18'
	};

	const lineBgMap: Record<AvelixUIColor, string> = {
		default: 'bg-foreground',
		primary: 'bg-primary',
		secondary: 'bg-secondary',
		success: 'bg-success',
		warning: 'bg-warning',
		danger: 'bg-danger'
	};

	const verticalConnectorOffset = $derived(
		size === 'sm' ? 'ms-3' : size === 'lg' ? 'ms-5' : 'ms-4'
	);

	function getIndicatorClasses(status: string): string {
		if (status === 'error') {
			return variant === 'flat'
				? 'bg-danger/15 text-danger border-danger/50 ring-4 ring-danger/15'
				: 'bg-danger text-danger-foreground border-danger ring-4 ring-danger/15';
		}
		if (status === 'completed' || status === 'current') {
			const palette =
				variant === 'flat'
					? flatIndicatorMap[color]
					: variant === 'bordered'
						? borderedIndicatorMap[color]
						: solidIndicatorMap[color];
			return cn(palette, status === 'current' && ringMap[color]);
		}
		return 'bg-content1 text-default-400 border-divider/80 group-hover:border-default-400';
	}

	function goToStep(index: number, item: StepItem) {
		if (!isClickable || item.isDisabled) return;
		activeStep = index;
		onStepChange?.(index);
	}
</script>

<ol class={cn(slots.base(), classNames?.base, className)}>
	{#each items as item, idx (item.id ?? idx)}
		{@const status =
			item.status ?? (idx < activeStep ? 'completed' : idx === activeStep ? 'current' : 'upcoming')}
		{@const isLast = idx === items.length - 1}
		<li class={cn(slots.step(), classNames?.step)}>
			<button
				type="button"
				disabled={!isClickable || item.isDisabled}
				onclick={() => goToStep(idx, item)}
				aria-current={status === 'current' ? 'step' : undefined}
				class={cn(
					slots.trigger(),
					isClickable && !item.isDisabled
						? 'cursor-pointer hover:bg-default-100/60 px-2 py-1.5 -mx-2'
						: 'cursor-default px-1 py-1 -mx-1',
					item.isDisabled && 'opacity-disabled pointer-events-none',
					classNames?.trigger
				)}
			>
				<span class={cn(slots.indicator(), getIndicatorClasses(status), classNames?.indicator)}>
					{#if status === 'completed'}
						<Icon name="check" class={size === 'sm' ? 'size-3' : 'size-3.5'} />
					{:else if status === 'error'}
						<Icon name="close" class={size === 'sm' ? 'size-3' : 'size-3.5'} />
					{:else}
						{idx + 1}
					{/if}
				</span>

				<div class={cn(slots.labelWrap(), classNames?.labelWrap)}>
					<span
						class={cn(
							slots.title(),
							status === 'error'
								? 'text-danger'
								: status === 'current' || status === 'completed'
									? 'text-foreground'
									: 'text-default-500',
							classNames?.title
						)}
					>
						{item.title}
					</span>
					{#if item.description}
						<span class={cn(slots.description(), classNames?.description)}>
							{item.description}
						</span>
					{/if}
				</div>
			</button>

			{#if !isLast && orientation === 'vertical'}
				<div class={cn(slots.connector(), 'w-[2px] h-6 my-1 -translate-x-1/2', verticalConnectorOffset, classNames?.connector)}>
					<div
						class={cn(slots.connectorFill(), idx < activeStep ? lineBgMap[color] : 'bg-transparent', classNames?.connectorFill)}
						style:height={idx < activeStep ? '100%' : '0%'}
					></div>
				</div>
			{/if}
		</li>
		{#if !isLast && orientation === 'horizontal'}
			<li aria-hidden="true" class={cn(slots.connector(), 'flex-1 h-[2px] min-w-6', classNames?.connector)}>
				<div
					class={cn(slots.connectorFill(), idx < activeStep ? lineBgMap[color] : 'bg-transparent', classNames?.connectorFill)}
					style:width={idx < activeStep ? '100%' : '0%'}
				></div>
			</li>
		{/if}
	{/each}
</ol>
