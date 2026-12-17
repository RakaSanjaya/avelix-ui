<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Chip, type ChipVariantProps } from '../chip/index.js';
	import { cn } from '../../utils/cn.js';

	export interface TagItem {
		id: string;
		label: string;
		disabled?: boolean;
	}

	let {
		items = [],
		label,
		description,
		errorMessage,
		selectionMode = 'none',
		selectedKeys = $bindable<string[]>([]),
		variant = 'flat',
		color = 'default',
		size = 'md',
		radius = 'full',
		onRemove,
		class: className = '',
		children
	}: {
		items?: TagItem[];
		label?: string;
		description?: string;
		errorMessage?: string;
		selectionMode?: 'none' | 'single' | 'multiple';
		selectedKeys?: string[];
		variant?: ChipVariantProps['variant'];
		color?: ChipVariantProps['color'];
		size?: ChipVariantProps['size'];
		radius?: ChipVariantProps['radius'];
		onRemove?: (id: string) => void;
		class?: string;
		children?: Snippet;
	} = $props();

	function toggleTag(id: string) {
		if (selectionMode === 'none') return;
		if (selectionMode === 'single') {
			selectedKeys = selectedKeys.includes(id) ? [] : [id];
		} else {
			selectedKeys = selectedKeys.includes(id)
				? selectedKeys.filter((k) => k !== id)
				: [...selectedKeys, id];
		}
	}
</script>

<div class={cn('flex flex-col gap-1.5', className)}>
	{#if label}
		<span class="text-small text-foreground font-medium">{label}</span>
	{/if}
	<div role="listbox" aria-label={label ?? 'Tags'} class="flex flex-wrap gap-2">
		{#if children}
			{@render children()}
		{:else}
			{#each items as item (item.id)}
				{@const selected = selectedKeys.includes(item.id)}
				<Chip
					variant={selected ? 'solid' : variant}
					color={selected ? 'primary' : color}
					{size}
					{radius}
					isDisabled={item.disabled}
					onClose={onRemove ? () => onRemove(item.id) : undefined}
					role={selectionMode !== 'none' ? 'option' : undefined}
					aria-selected={selectionMode !== 'none' ? selected : undefined}
					tabindex={selectionMode !== 'none' && !item.disabled ? 0 : undefined}
					class={selectionMode !== 'none' ? 'cursor-pointer select-none' : ''}
					onclick={() => !item.disabled && toggleTag(item.id)}
					onkeydown={(e: KeyboardEvent) => {
						if ((e.key === 'Enter' || e.key === ' ') && !item.disabled) {
							e.preventDefault();
							toggleTag(item.id);
						}
					}}
				>
					{item.label}
				</Chip>
			{/each}
		{/if}
	</div>
	{#if errorMessage}
		<p class="text-tiny text-danger">{errorMessage}</p>
	{:else if description}
		<p class="text-tiny text-default-400">{description}</p>
	{/if}
</div>
