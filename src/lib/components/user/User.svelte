<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { Avatar, type AvatarVariantProps } from '../avatar/index.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIRadius, SlotsToClasses } from '../../types/shared.js';

	let {
		name,
		description,
		avatarProps = {},
		radius,
		isFocusable = false,
		class: className = '',
		classNames,
		...restProps
	}: HTMLAttributes<HTMLElement> & {
		name: string | Snippet;
		description?: string | Snippet;
		avatarProps?: AvatarVariantProps & {
			src?: string;
			alt?: string;
			name?: string;
			isBordered?: boolean;
		};
		radius?: AvelixUIRadius;
		isFocusable?: boolean;
		classNames?: SlotsToClasses<'base' | 'wrapper' | 'name' | 'description'>;
	} = $props();

	const radiusClass: Record<AvelixUIRadius, string> = {
		none: 'rounded-none',
		sm: 'rounded-small',
		md: 'rounded-medium',
		lg: 'rounded-large',
		full: 'rounded-full'
	};
	const baseRadiusClass = $derived(radiusClass[radius ?? 'sm']);
	const userAvatarProps = $derived({
		...avatarProps,
		radius: avatarProps.radius ?? radius ?? 'full'
	});
</script>

{#snippet userInner()}
	<Avatar name={typeof name === 'string' ? name : undefined} {...userAvatarProps} />
	<div class={cn('inline-flex flex-col items-start', classNames?.wrapper)}>
		<span class={cn('text-small text-inherit font-normal leading-tight', classNames?.name)}>
			{#if typeof name === 'string'}{name}{:else}{@render name()}{/if}
		</span>
		{#if description}
			<span class={cn('text-tiny text-default-400 leading-tight', classNames?.description)}>
				{#if typeof description === 'string'}{description}{:else}{@render description()}{/if}
			</span>
		{/if}
	</div>
{/snippet}

{#if isFocusable}
	<button
		type="button"
		class={cn(
			'inline-flex items-center justify-center gap-2 rounded-small outline-none focus-visible:avelix-focus-ring cursor-pointer text-start',
			baseRadiusClass,
			classNames?.base,
			className
		)}
		{...restProps}
	>
		{@render userInner()}
	</button>
{:else}
	<div
		class={cn(
			'inline-flex items-center justify-center gap-2 rounded-small outline-none',
			baseRadiusClass,
			classNames?.base,
			className
		)}
		{...restProps}
	>
		{@render userInner()}
	</div>
{/if}
