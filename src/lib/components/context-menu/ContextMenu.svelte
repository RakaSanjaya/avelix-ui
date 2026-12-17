<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
	import { scale } from 'svelte/transition';
	import { listboxVariants, type ListboxVariantProps } from '../listbox/listbox.variants.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor, AvelixUIRadius } from '../../types/shared.js';

	export interface ContextMenuEntry {
		key: string;
		label: string;
		description?: string;
		shortcut?: string;
		color?: AvelixUIColor;
		disabled?: boolean;
		showDivider?: boolean;
		onAction?: () => void;
	}

	let {
		items,
		variant = 'flat',
		color = 'default',
		radius = 'lg',
		onAction,
		menu,
		class: className = '',
		children
	}: {
		items?: ContextMenuEntry[];
		variant?: NonNullable<ListboxVariantProps['variant']>;
		color?: AvelixUIColor;
		radius?: AvelixUIRadius;
		onAction?: (key: string) => void;
		menu?: Snippet;
		class?: string;
		children?: Snippet;
	} = $props();

	const menuRadiusClass: Record<AvelixUIRadius, string> = {
		none: 'rounded-none',
		sm: 'rounded-small',
		md: 'rounded-medium',
		lg: 'rounded-large',
		full: 'rounded-full'
	};
</script>

<ContextMenuPrimitive.Root>
	<ContextMenuPrimitive.Trigger class={className}>
		{@render children?.()}
	</ContextMenuPrimitive.Trigger>
	<ContextMenuPrimitive.Portal>
		<ContextMenuPrimitive.Content forceMount>
			{#snippet child({ props, wrapperProps, open })}
				{#if open}
					<div {...wrapperProps} class="z-50">
						<div
							{...props}
							transition:scale={{ duration: 150, start: 0.94, opacity: 0 }}
							class={cn(
								'z-50 min-w-[200px] p-1.5 rounded-large bg-content1 text-foreground shadow-medium outline-none border border-divider/30',
								menuRadiusClass[radius]
							)}
						>
							{#if menu}
								{@render menu()}
							{:else if items}
								{#each items as item (item.key)}
									{@const slots = listboxVariants({ variant, color: item.color ?? color, radius })}
									<ContextMenuPrimitive.Item
										disabled={item.disabled}
										onSelect={() => {
											item.onAction?.();
											onAction?.(item.key);
										}}
										class={slots.item()}
									>
										<div class={slots.itemWrapper()}>
											<span class={slots.itemTitle()}>{item.label}</span>
											{#if item.description}
												<span class={slots.itemDescription()}>{item.description}</span>
											{/if}
										</div>
										{#if item.shortcut}
											<kbd class={slots.shortcut()}>{item.shortcut}</kbd>
										{/if}
									</ContextMenuPrimitive.Item>
									{#if item.showDivider}
										<ContextMenuPrimitive.Separator class={slots.divider()} />
									{/if}
								{/each}
							{/if}
						</div>
					</div>
				{/if}
			{/snippet}
		</ContextMenuPrimitive.Content>
	</ContextMenuPrimitive.Portal>
</ContextMenuPrimitive.Root>
