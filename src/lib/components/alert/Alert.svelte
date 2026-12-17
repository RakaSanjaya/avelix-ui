<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { alertVariants, type AlertSlots, type AlertVariantProps } from './alert.variants.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		title,
		description,
		variant = 'flat',
		color = 'default',
		radius = 'md',
		isClosable = false,
		isVisible = $bindable(true),
		hideIcon = false,
		hideIconWrapper = false,
		icon,
		startContent,
		endContent,
		onClose,
		class: className = '',
		classNames,
		children,
		...restProps
	}: Omit<HTMLAttributes<HTMLDivElement>, 'title'> &
		AlertVariantProps & {
			title?: string | Snippet;
			description?: string | Snippet;
			isClosable?: boolean;
			isVisible?: boolean;
			hideIcon?: boolean;
			icon?: Snippet;
			startContent?: Snippet;
			endContent?: Snippet;
			onClose?: () => void;
			classNames?: SlotsToClasses<AlertSlots>;
			children?: Snippet;
		} = $props();

	const slots = $derived(alertVariants({ variant, color, radius, hideIconWrapper }));

	const iconName = $derived.by(() => {
		if (color === 'success') return 'success';
		if (color === 'warning') return 'warning';
		if (color === 'danger') return 'danger';
		return 'info';
	});
</script>

{#if isVisible}
	<div role="alert" class={cn(slots.base(), classNames?.base, className)} {...restProps}>
		{#if startContent}
			{@render startContent()}
		{/if}
		{#if !hideIcon}
			<div class={cn(slots.iconWrapper(), classNames?.iconWrapper)}>
				{#if icon}
					{@render icon()}
				{:else}
					<Icon name={iconName} class={cn(slots.alertIcon(), classNames?.alertIcon)} />
				{/if}
			</div>
		{/if}
		<div class={cn(slots.mainWrapper(), classNames?.mainWrapper)}>
			{#if title}
				<div class={cn(slots.title(), classNames?.title)}>
					{#if typeof title === 'string'}{title}{:else}{@render title()}{/if}
				</div>
			{/if}
			{#if description}
				<div class={cn(slots.description(), classNames?.description)}>
					{#if typeof description === 'string'}{description}{:else}{@render description()}{/if}
				</div>
			{/if}
			{@render children?.()}
		</div>
		{#if endContent}
			{@render endContent()}
		{/if}
		{#if isClosable}
			<button
				type="button"
				aria-label="Close alert"
				onclick={() => {
					isVisible = false;
					onClose?.();
				}}
				class={cn(slots.closeButton(), classNames?.closeButton)}
			>
				<Icon name="close" class="size-4" />
			</button>
		{/if}
	</div>
{/if}
