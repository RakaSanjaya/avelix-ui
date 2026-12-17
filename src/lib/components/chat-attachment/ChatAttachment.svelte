<script lang="ts">
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIRadius } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		name,
		sizeLabel,
		type = 'file',
		previewSrc,
		isRemovable = false,
		radius = 'md',
		onRemove,
		class: className = ''
	}: {
		name: string;
		sizeLabel?: string;
		type?: 'file' | 'image' | 'code';
		previewSrc?: string;
		isRemovable?: boolean;
		radius?: AvelixUIRadius;
		onRemove?: () => void;
		class?: string;
	} = $props();

	const radiusClass: Record<AvelixUIRadius, string> = {
		none: 'rounded-none',
		sm: 'rounded-small',
		md: 'rounded-medium',
		lg: 'rounded-large',
		full: 'rounded-full'
	};
</script>

<div
	class={cn(
		'group inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-medium bg-content1 border border-divider/60 max-w-[240px]',
		radiusClass[radius],
		className
	)}
>
	{#if type === 'image' && previewSrc}
		<img src={previewSrc} alt={name} class="size-8 rounded-small object-cover border border-divider/40 shrink-0" />
	{:else}
		<span
			class={cn(
				'size-7 rounded-small inline-flex items-center justify-center shrink-0 text-[10px] font-mono font-semibold uppercase',
				type === 'code'
					? 'bg-secondary/12 text-secondary'
					: type === 'image'
						? 'bg-success/12 text-success'
						: 'bg-primary/12 text-primary'
			)}
		>
			{type === 'code' ? '</>' : type === 'image' ? 'IMG' : 'DOC'}
		</span>
	{/if}

	<div class="min-w-0 flex-1">
		<p class="text-tiny font-medium text-foreground truncate">{name}</p>
		{#if sizeLabel}
			<p class="text-[11px] text-default-400 leading-tight">{sizeLabel}</p>
		{/if}
	</div>

	{#if isRemovable && onRemove}
		<button
			type="button"
			aria-label="Remove {name}"
			onclick={onRemove}
			class="size-5 rounded-full inline-flex items-center justify-center text-default-400 hover:text-foreground hover:bg-default-100 cursor-pointer transition-colors shrink-0"
		>
			<Icon name="close" class="size-3" />
		</button>
	{/if}
</div>
