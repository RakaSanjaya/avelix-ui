<script module lang="ts">
	import { tv, type VariantProps } from '../../utils/tv.js';

	export const inputOtpVariants = tv({
		slots: {
			base: 'relative flex flex-col gap-1.5 w-fit select-none',
			label: 'text-small font-medium text-foreground',
			segmentWrapper: 'inline-flex gap-x-2 items-center',
			segment: [
				'relative flex justify-center items-center font-semibold transition-all duration-150 ease-avelix tabular-nums',
				'data-[active=true]:z-10'
			],
			caret: 'w-0.5 h-1/2 bg-foreground animate-[avelix-caret-blink_1s_infinite]',
			passwordChar: 'w-2 h-2 rounded-full bg-current',
			helperWrapper: 'flex flex-col gap-1 pt-0.5',
			description: 'text-tiny text-default-400',
			errorMessage: 'text-tiny text-danger'
		},
		variants: {
			variant: {
				flat: {
					segment:
						'bg-default-100 border border-transparent shadow-xs data-[active=true]:bg-content1 data-[active=true]:border-default-300 data-[active=true]:ring-2'
				},
				bordered: {
					segment:
						'bg-content1/80 dark:bg-content1/50 border-[1.5px] border-default-200 shadow-xs data-[active=true]:ring-2'
				},
				faded: {
					segment:
						'bg-default-100 border-[1.5px] border-default-200 shadow-xs data-[active=true]:ring-2'
				},
				underlined: {
					segment:
						'border-b-2 border-default-200 rounded-none bg-transparent data-[active=true]:border-foreground'
				}
			},
			color: {
				default: { segment: 'data-[active=true]:border-default-foreground data-[active=true]:ring-default/25' },
				primary: { segment: 'data-[active=true]:border-primary data-[active=true]:ring-primary/20 data-[active=true]:text-primary' },
				secondary: { segment: 'data-[active=true]:border-secondary data-[active=true]:ring-secondary/20 data-[active=true]:text-secondary' },
				success: { segment: 'data-[active=true]:border-success data-[active=true]:ring-success/20 data-[active=true]:text-success' },
				warning: { segment: 'data-[active=true]:border-warning data-[active=true]:ring-warning/20 data-[active=true]:text-warning' },
				danger: { segment: 'data-[active=true]:border-danger data-[active=true]:ring-danger/20 data-[active=true]:text-danger' }
			},
			size: {
				sm: { label: 'text-tiny', segment: 'w-8 h-8 text-tiny' },
				md: { label: 'text-small', segment: 'w-10 h-10 text-small' },
				lg: { label: 'text-small', segment: 'w-12 h-12 text-medium' }
			},
			radius: {
				none: { segment: 'rounded-none' },
				sm: { segment: 'rounded-small' },
				md: { segment: 'rounded-medium' },
				lg: { segment: 'rounded-large' },
				full: { segment: 'rounded-full' }
			},
			isInvalid: {
				true: { label: '!text-danger', segment: '!border-danger !text-danger bg-danger-50/50 dark:bg-danger-50/20' },
				false: {}
			},
			isDisabled: {
				true: { base: 'opacity-disabled pointer-events-none' },
				false: {}
			}
		},
		compoundVariants: [{ variant: 'underlined', class: { segment: '!rounded-none !ring-0' } }],
		defaultVariants: {
			variant: 'flat',
			color: 'primary',
			size: 'md',
			radius: 'md',
			isInvalid: false,
			isDisabled: false
		}
	});

	export type InputOtpVariantProps = VariantProps<typeof inputOtpVariants>;
	export type InputOtpSlots = keyof ReturnType<typeof inputOtpVariants>;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { PinInput } from 'bits-ui';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	let {
		length = 4,
		value = $bindable(''),
		type = 'text',
		label,
		variant = 'flat',
		color = 'primary',
		size = 'md',
		radius = 'md',
		description,
		errorMessage,
		isInvalid,
		isDisabled = false,
		onComplete,
		onValueChange,
		class: className = '',
		classNames
	}: InputOtpVariantProps & {
		length?: number;
		value?: string;
		type?: 'text' | 'password';
		label?: string | Snippet;
		description?: string | Snippet;
		errorMessage?: string | Snippet;
		onComplete?: (code: string) => void;
		onValueChange?: (val: string) => void;
		class?: string;
		classNames?: SlotsToClasses<InputOtpSlots>;
	} = $props();

	const effInvalid = $derived(isInvalid ?? Boolean(errorMessage));
	const slots = $derived(
		inputOtpVariants({ variant, color, size, radius, isInvalid: effInvalid, isDisabled })
	);
</script>

<div class={cn(slots.base(), classNames?.base, className)}>
	{#if label}
		<span class={cn(slots.label(), classNames?.label)}>
			{#if typeof label === 'string'}{label}{:else}{@render label()}{/if}
		</span>
	{/if}

	<PinInput.Root
		maxlength={length}
		bind:value
		disabled={isDisabled}
		{onComplete}
		onValueChange={(v) => onValueChange?.(v)}
		class={cn(slots.segmentWrapper(), classNames?.segmentWrapper)}
	>
		{#snippet children({ cells })}
			{#each cells as cell, idx (idx)}
				<PinInput.Cell
					{cell}
					data-active={cell.isActive ? 'true' : undefined}
					class={cn(slots.segment(), classNames?.segment)}
				>
					{#if cell.char !== null && cell.char !== undefined}
						{#if type === 'password'}
							<span class={cn(slots.passwordChar(), classNames?.passwordChar)}></span>
						{:else}
							{cell.char}
						{/if}
					{:else if cell.hasFakeCaret}
						<div class={cn(slots.caret(), classNames?.caret)}></div>
					{/if}
				</PinInput.Cell>
			{/each}
		{/snippet}
	</PinInput.Root>

	{#if effInvalid && errorMessage}
		<div class={cn(slots.helperWrapper(), classNames?.helperWrapper)}>
			<div class={cn(slots.errorMessage(), classNames?.errorMessage)}>
				{#if typeof errorMessage === 'string'}{errorMessage}{:else}{@render errorMessage()}{/if}
			</div>
		</div>
	{:else if description}
		<div class={cn(slots.helperWrapper(), classNames?.helperWrapper)}>
			<div class={cn(slots.description(), classNames?.description)}>
				{#if typeof description === 'string'}{description}{:else}{@render description()}{/if}
			</div>
		</div>
	{/if}
</div>
