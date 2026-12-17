<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getTableContext } from './table-context.svelte.js';
	import { Spinner } from '../spinner/index.js';
	import { cn } from '../../utils/cn.js';

	let {
		isLoading = false,
		isEmpty = false,
		emptyContent = 'No rows to display.',
		loadingContent,
		colspan = 99,
		class: className = '',
		children
	}: {
		isLoading?: boolean;
		isEmpty?: boolean;
		emptyContent?: string | Snippet;
		loadingContent?: Snippet;
		colspan?: number;
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getTableContext();
</script>

<tbody class={cn(ctx?.slots.tbody(), ctx?.classNames?.tbody, className)}>
	{#if isLoading}
		<tr>
			<td {colspan}>
				<div class={cn(ctx?.slots.loadingWrapper(), ctx?.classNames?.loadingWrapper)}>
					{#if loadingContent}
						{@render loadingContent()}
					{:else}
						<Spinner size="md" color="primary" />
					{/if}
				</div>
			</td>
		</tr>
	{:else if isEmpty}
		<tr>
			<td {colspan} class={cn(ctx?.slots.emptyWrapper(), ctx?.classNames?.emptyWrapper)}>
				{#if typeof emptyContent === 'string'}
					{emptyContent}
				{:else}
					{@render emptyContent()}
				{/if}
			</td>
		</tr>
	{:else}
		{@render children?.()}
	{/if}
</tbody>
