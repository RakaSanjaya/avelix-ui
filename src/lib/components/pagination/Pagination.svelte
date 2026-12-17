<script lang="ts">
	import { Pagination as PaginationPrimitive } from 'bits-ui';
	import {
		paginationVariants,
		type PaginationSlots,
		type PaginationVariantProps
	} from './pagination.variants.js';
	import { ripple } from '../../actions/ripple.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		total = 1,
		page = $bindable(1),
		perPage = 1,
		siblings = 1,
		variant = 'flat',
		color = 'primary',
		size = 'md',
		radius = 'md',
		showControls = true,
		showEdgeControls = true,
		showShadow = false,
		isCompact = false,
		isDisabled = false,
		loop = false,
		onChange,
		class: className = '',
		classNames
	}: PaginationVariantProps & {
		total: number;
		page?: number;
		perPage?: number;
		siblings?: number;
		showControls?: boolean;
		showEdgeControls?: boolean;
		showShadow?: boolean;
		isDisabled?: boolean;
		loop?: boolean;
		onChange?: (page: number) => void;
		class?: string;
		classNames?: SlotsToClasses<PaginationSlots>;
	} = $props();

	const totalPages = $derived(Math.max(1, Math.ceil(total / Math.max(1, perPage))));
	const slots = $derived(paginationVariants({ variant, color, size, radius, isCompact }));

	function goToPage(target: number) {
		if (isDisabled) return;
		const clamped = Math.min(Math.max(1, target), totalPages);
		if (clamped === page) return;
		page = clamped;
		onChange?.(clamped);
	}

	const activeShadowClass = $derived.by(() => {
		if (!showShadow) return '';
		const map: Record<string, string> = {
			default: 'data-[selected]:shadow-md data-[selected]:shadow-default/40',
			primary: 'data-[selected]:shadow-md data-[selected]:shadow-primary/40',
			secondary: 'data-[selected]:shadow-md data-[selected]:shadow-secondary/40',
			success: 'data-[selected]:shadow-md data-[selected]:shadow-success/40',
			warning: 'data-[selected]:shadow-md data-[selected]:shadow-warning/40',
			danger: 'data-[selected]:shadow-md data-[selected]:shadow-danger/40'
		};
		return map[color ?? 'primary'] ?? '';
	});
</script>

<PaginationPrimitive.Root
	count={total}
	{perPage}
	siblingCount={siblings}
	{loop}
	bind:page
	onPageChange={(p) => onChange?.(p)}
	class={cn(slots.base(), isDisabled && 'opacity-disabled pointer-events-none', classNames?.base, className)}
>
	{#snippet children({ pages })}
		<ul class={cn(slots.wrapper(), classNames?.wrapper)}>
			{#if showControls}
				{#if showEdgeControls}
					<li>
						<button
							type="button"
							disabled={isDisabled || page <= 1}
							aria-label="First page"
							onclick={() => goToPage(1)}
							class={cn(slots.item(), slots.prev(), classNames?.item, classNames?.prev)}
						>
							<Icon name="chevrons-left" class="size-3.5" />
						</button>
					</li>
				{/if}
				<li>
					<PaginationPrimitive.PrevButton
						disabled={isDisabled || page <= 1}
						aria-label="Previous page"
						class={cn(slots.item(), slots.prev(), classNames?.item, classNames?.prev)}
					>
						<Icon name="chevron-left" class="size-3.5" />
					</PaginationPrimitive.PrevButton>
				</li>
			{/if}

			{#each pages as p (p.key)}
				<li>
					{#if p.type === 'ellipsis'}
						<span class={cn(slots.item(), slots.ellipsis(), 'cursor-default hover:bg-transparent', classNames?.ellipsis)}>
							<Icon name="ellipsis" class="size-4" />
						</span>
					{:else}
						<PaginationPrimitive.Page page={p}>
							{#snippet child({ props })}
								<button
									{...props}
									use:ripple={{ disabled: isDisabled }}
									class={cn(slots.item(), activeShadowClass, classNames?.item)}
								>
									{p.value}
								</button>
							{/snippet}
						</PaginationPrimitive.Page>
					{/if}
				</li>
			{/each}

			{#if showControls}
				<li>
					<PaginationPrimitive.NextButton
						disabled={isDisabled || page >= totalPages}
						aria-label="Next page"
						class={cn(slots.item(), slots.next(), classNames?.item, classNames?.next)}
					>
						<Icon name="chevron-right" class="size-3.5" />
					</PaginationPrimitive.NextButton>
				</li>
				{#if showEdgeControls}
					<li>
						<button
							type="button"
							disabled={isDisabled || page >= totalPages}
							aria-label="Last page"
							onclick={() => goToPage(totalPages)}
							class={cn(slots.item(), slots.next(), classNames?.item, classNames?.next)}
						>
							<Icon name="chevrons-right" class="size-3.5" />
						</button>
					</li>
				{/if}
			{/if}
		</ul>
	{/snippet}
</PaginationPrimitive.Root>
