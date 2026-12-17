<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { avatarVariants, type AvatarSlots, type AvatarVariantProps } from './avatar.variants.js';
	import { getAvatarGroupContext } from './avatar-context.svelte.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	let {
		src,
		alt,
		name,
		icon,
		fallback,
		color,
		size,
		radius,
		isBordered,
		isDisabled,
		isFocusable = false,
		showFallback = true,
		class: className = '',
		classNames,
		...restProps
	}: HTMLAttributes<HTMLSpanElement> &
		AvatarVariantProps & {
			src?: string;
			alt?: string;
			name?: string;
			icon?: Snippet;
			fallback?: Snippet;
			isFocusable?: boolean;
			showFallback?: boolean;
			classNames?: SlotsToClasses<AvatarSlots>;
		} = $props();

	const group = getAvatarGroupContext();

	const effSize = $derived(size ?? group?.size ?? 'md');
	const effColor = $derived(color ?? group?.color ?? 'default');
	const effRadius = $derived(radius ?? group?.radius ?? 'full');
	const effBordered = $derived(isBordered ?? group?.isBordered ?? false);
	const effDisabled = $derived(isDisabled ?? group?.isDisabled ?? false);

	let loaded = $state(false);
	let errored = $state(false);

	$effect(() => {
		// Reset state when src changes
		src;
		loaded = false;
		errored = false;
	});

	const initials = $derived.by(() => {
		if (!name) return '';
		const parts = name.trim().split(/\s+/);
		if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
		return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
	});

	const slots = $derived(
		avatarVariants({
			size: effSize,
			color: effColor,
			radius: effRadius,
			isBordered: effBordered,
			isDisabled: effDisabled,
			isInGroup: Boolean(group),
			isInGridGroup: Boolean(group?.isGrid)
		})
	);
</script>

{#snippet avatarInner()}
	{#if src && !errored}
		<img
			{src}
			alt={alt ?? name ?? 'Avatar'}
			data-loaded={loaded ? 'true' : undefined}
			onload={() => (loaded = true)}
			onerror={() => (errored = true)}
			class={cn(slots.img(), classNames?.img)}
		/>
	{/if}
	{#if (!src || errored || !loaded) && showFallback}
		<span class={cn(slots.fallback(), !src || errored ? '' : 'absolute inset-0', classNames?.fallback)}>
			{#if fallback}
				{@render fallback()}
			{:else if name}
				<span class={cn(slots.name(), classNames?.name)}>{initials}</span>
			{:else if icon}
				<span class={cn(slots.icon(), classNames?.icon)}>{@render icon()}</span>
			{:else}
				<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" class="size-[60%] opacity-80">
					<path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
				</svg>
			{/if}
		</span>
	{/if}
{/snippet}

{#if isFocusable}
	<button
		type="button"
		class={cn(slots.base(), 'cursor-pointer', classNames?.base, className)}
		{...restProps}
	>
		{@render avatarInner()}
	</button>
{:else}
	<span class={cn(slots.base(), classNames?.base, className)} {...restProps}>
		{@render avatarInner()}
	</span>
{/if}
