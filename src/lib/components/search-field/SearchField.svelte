<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Input, type InputVariantProps, type InputSlots } from '../input/index.js';
	import type { SlotsToClasses } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		value = $bindable(''),
		placeholder = 'Search...',
		isClearable = true,
		onSearch,
		startContent: customStartContent,
		...restProps
	}: InputVariantProps & {
		value?: string;
		label?: string | Snippet;
		placeholder?: string;
		description?: string | Snippet;
		errorMessage?: string | Snippet;
		isClearable?: boolean;
		isRequired?: boolean;
		isReadOnly?: boolean;
		onSearch?: (value: string) => void;
		startContent?: Snippet;
		endContent?: Snippet;
		class?: string;
		classNames?: SlotsToClasses<InputSlots>;
		[key: string]: unknown;
	} = $props();
</script>

<Input
	bind:value
	type="search"
	{placeholder}
	{isClearable}
	onkeydown={(e: KeyboardEvent) => {
		if (e.key === 'Enter') onSearch?.(value);
		if (e.key === 'Escape' && value) {
			value = '';
		}
	}}
	{...restProps}
>
	{#snippet startContent()}
		{#if customStartContent}
			{@render customStartContent()}
		{:else}
			<Icon name="search" class="size-4 text-default-400" />
		{/if}
	{/snippet}
</Input>
