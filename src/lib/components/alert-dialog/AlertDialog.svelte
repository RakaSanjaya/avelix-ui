<script lang="ts">
	import type { Snippet } from 'svelte';
	import { AlertDialog as AlertDialogPrimitive } from 'bits-ui';
	import { fade, scale } from 'svelte/transition';
	import { modalVariants, type ModalSlots, type ModalVariantProps } from '../modal/modal.variants.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor, SlotsToClasses } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		isOpen = $bindable(false),
		title,
		description,
		color = 'danger',
		hideIcon = false,
		size = 'md',
		radius = 'lg',
		backdrop = 'blur',
		shadow = 'lg',
		onOpenChange,
		classNames,
		icon: customIcon,
		trigger,
		actions,
		children
	}: ModalVariantProps & {
		isOpen?: boolean;
		title?: string | Snippet;
		description?: string | Snippet;
		color?: AvelixUIColor;
		hideIcon?: boolean;
		onOpenChange?: (open: boolean) => void;
		classNames?: SlotsToClasses<ModalSlots>;
		icon?: Snippet;
		trigger?: Snippet;
		actions?: Snippet<[{ close: () => void }]>;
		children?: Snippet<[{ close: () => void }]>;
	} = $props();

	const slots = $derived(
		modalVariants({ size, radius, backdrop, shadow, placement: 'center', scrollBehavior: 'normal' })
	);

	const badgeStyleMap: Record<AvelixUIColor, string> = {
		default: 'bg-default-100 text-default-600 border-divider/60',
		primary: 'bg-primary/12 text-primary border-primary/25',
		secondary: 'bg-secondary/12 text-secondary border-secondary/25',
		success: 'bg-success/12 text-success border-success/25',
		warning: 'bg-warning/15 text-warning-600 dark:text-warning border-warning/30',
		danger: 'bg-danger/12 text-danger border-danger/25'
	};

	const iconNameMap: Record<AvelixUIColor, 'info' | 'success' | 'warning' | 'danger'> = {
		default: 'info',
		primary: 'info',
		secondary: 'info',
		success: 'success',
		warning: 'warning',
		danger: 'danger'
	};

	const close = () => {
		isOpen = false;
		onOpenChange?.(false);
	};
</script>

<AlertDialogPrimitive.Root bind:open={isOpen} {onOpenChange}>
	{#if trigger}
		<AlertDialogPrimitive.Trigger>
			{#snippet child({ props })}
				<span {...props} class="inline-flex">{@render trigger()}</span>
			{/snippet}
		</AlertDialogPrimitive.Trigger>
	{/if}

	<AlertDialogPrimitive.Portal>
		<AlertDialogPrimitive.Overlay forceMount>
			{#snippet child({ props, open })}
				{#if open}
					<div
						{...props}
						transition:fade={{ duration: 180 }}
						class={cn(slots.backdrop(), classNames?.backdrop)}
					></div>
				{/if}
			{/snippet}
		</AlertDialogPrimitive.Overlay>

		<AlertDialogPrimitive.Content forceMount>
			{#snippet child({ props, open })}
				{#if open}
					<div class={cn(slots.wrapper(), classNames?.wrapper)}>
						<div
							{...props}
							transition:scale={{ duration: 180, start: 0.96, opacity: 0 }}
							class={cn(slots.base(), classNames?.base)}
						>
							<div class="p-6 flex items-start gap-4">
								{#if !hideIcon}
									<span
										class={cn(
											'size-10 rounded-full border inline-flex items-center justify-center shrink-0 mt-0.5',
											badgeStyleMap[color]
										)}
									>
										{#if customIcon}
											{@render customIcon()}
										{:else}
											<Icon name={iconNameMap[color]} class="size-5" />
										{/if}
									</span>
								{/if}

								<div class="min-w-0 flex-1 space-y-1.5">
									{#if title}
										<AlertDialogPrimitive.Title
											class={cn(
												'text-medium font-semibold tracking-tight text-foreground leading-snug',
												classNames?.header
											)}
										>
											{#if typeof title === 'string'}{title}{:else}{@render title()}{/if}
										</AlertDialogPrimitive.Title>
									{/if}

									{#if description}
										<AlertDialogPrimitive.Description
											class={cn('text-small text-default-500 leading-relaxed', classNames?.body)}
										>
											{#if typeof description === 'string'}{description}{:else}{@render description()}{/if}
										</AlertDialogPrimitive.Description>
									{/if}

									{#if children}
										<div class={cn('pt-2 text-small text-default-600', classNames?.body)}>
											{@render children({ close })}
										</div>
									{/if}
								</div>
							</div>

							{#if actions}
								<div class={cn(slots.footer(), classNames?.footer)}>
									{@render actions({ close })}
								</div>
							{/if}
						</div>
					</div>
				{/if}
			{/snippet}
		</AlertDialogPrimitive.Content>
	</AlertDialogPrimitive.Portal>
</AlertDialogPrimitive.Root>
