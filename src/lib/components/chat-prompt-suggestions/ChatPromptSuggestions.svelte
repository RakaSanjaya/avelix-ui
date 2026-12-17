<script lang="ts">
	import type { PromptSuggestionItem } from './index.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIRadius } from '../../types/shared.js';

	let {
		items = [],
		layout = 'grid',
		variant = 'bordered',
		radius,
		isDisabled = false,
		onSelect,
		class: className = ''
	}: {
		items?: PromptSuggestionItem[];
		layout?: 'grid' | 'row';
		variant?: 'bordered' | 'flat';
		radius?: AvelixUIRadius;
		isDisabled?: boolean;
		onSelect?: (item: PromptSuggestionItem) => void;
		class?: string;
	} = $props();

	const radiusClass: Record<AvelixUIRadius, string> = {
		none: 'rounded-none',
		sm: 'rounded-small',
		md: 'rounded-medium',
		lg: 'rounded-large',
		full: 'rounded-full'
	};

	const itemRadius = $derived(radius ?? (layout === 'row' ? 'full' : 'lg'));
</script>

<div
	class={cn(
		layout === 'grid'
			? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full'
			: 'flex flex-wrap items-center gap-2 w-full',
		className
	)}
>
	{#each items as item (item.id)}
		<button
			type="button"
			disabled={isDisabled}
			onclick={() => onSelect?.(item)}
			class={cn(
				'text-left transition-all duration-150 ease-avelix cursor-pointer outline-none focus-visible:avelix-focus-ring',
				'disabled:opacity-disabled disabled:pointer-events-none',
				radiusClass[itemRadius],
				layout === 'row' ? 'inline-flex items-center gap-2 px-3 py-1.5' : 'flex flex-col gap-1 p-3',
				variant === 'bordered'
					? 'bg-content1 border border-divider/60 hover:border-primary/50 hover:bg-content2/60 shadow-xs'
					: 'bg-default-100/80 dark:bg-content2/80 border border-transparent hover:bg-default-200/70'
			)}
		>
			<div class="flex items-center justify-between gap-2 w-full">
				<span class={cn('font-medium text-foreground', layout === 'grid' ? 'text-small' : 'text-tiny')}>
					{item.title}
				</span>
				{#if item.badge}
					<span class="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary shrink-0">
						{item.badge}
					</span>
				{/if}
			</div>
			{#if layout === 'grid' && item.description}
				<span class="text-tiny text-default-500 line-clamp-2">{item.description}</span>
			{/if}
		</button>
	{/each}
</div>
