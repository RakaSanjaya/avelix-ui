<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Avatar } from '../avatar/index.js';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIColor, AvelixUIRadius } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';
	import type {
		ProfileCardClassNames,
		ProfilePresence,
		ProfileStat
	} from './profile-card.types.js';

	let {
		name,
		description,
		src,
		coverSrc,
		status,
		isVerified = false,
		stats = [],
		actions,
		color = 'primary',
		radius = 'lg',
		class: className = '',
		classNames,
		children
	}: {
		name: string;
		description?: string;
		src?: string;
		coverSrc?: string;
		status?: ProfilePresence;
		isVerified?: boolean;
		stats?: ProfileStat[];
		actions?: Snippet;
		color?: AvelixUIColor;
		radius?: AvelixUIRadius;
		class?: string;
		classNames?: ProfileCardClassNames;
		children?: Snippet;
	} = $props();

	const radiusClass: Record<AvelixUIRadius, string> = {
		none: 'rounded-none',
		sm: 'rounded-small',
		md: 'rounded-medium',
		lg: 'rounded-large',
		full: 'rounded-full'
	};

	const coverClass: Record<AvelixUIColor, string> = {
		default: 'from-default-200/80 via-default-100 to-content2',
		primary: 'from-primary/35 via-primary/10 to-secondary/20',
		secondary: 'from-secondary/35 via-secondary/10 to-primary/20',
		success: 'from-success/30 via-success/10 to-content2',
		warning: 'from-warning/30 via-warning/10 to-content2',
		danger: 'from-danger/30 via-danger/10 to-content2'
	};

	const ringClass: Record<AvelixUIColor, string> = {
		default: 'ring-default',
		primary: 'ring-primary',
		secondary: 'ring-secondary',
		success: 'ring-success',
		warning: 'ring-warning',
		danger: 'ring-danger'
	};

	const verifiedClass: Record<AvelixUIColor, string> = {
		default: 'bg-default-500 text-default-foreground',
		primary: 'bg-primary text-primary-foreground',
		secondary: 'bg-secondary text-secondary-foreground',
		success: 'bg-success text-success-foreground',
		warning: 'bg-warning text-warning-foreground',
		danger: 'bg-danger text-danger-foreground'
	};

	const statusClass: Record<ProfilePresence, string> = {
		online: 'bg-success',
		offline: 'bg-default-400',
		away: 'bg-warning',
		busy: 'bg-danger'
	};
</script>

<div
	class={cn(
		'relative w-full overflow-hidden border border-divider/60 bg-content1 shadow-small',
		radiusClass[radius],
		classNames?.base,
		className
	)}
>
	<div
		class={cn(
			'relative h-24 w-full overflow-hidden bg-gradient-to-br',
			coverClass[color],
			classNames?.cover
		)}
	>
		{#if coverSrc}
			<img src={coverSrc} alt="" class="absolute inset-0 size-full object-cover" />
			<div class="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent"></div>
		{/if}
	</div>

	<div class={cn('relative px-4 pb-4', classNames?.body)}>
		<div
			class={cn(
				'relative -mt-7 inline-flex rounded-full ring-2 ring-offset-2 ring-offset-content1',
				ringClass[color],
				classNames?.avatar
			)}
		>
			<Avatar {src} name={name} size="lg" radius="full" {color} />
			{#if status}
				<span
					role="img"
					aria-label={`Status: ${status}`}
					title={status}
					class={cn(
						'absolute bottom-0.5 end-0.5 size-3 rounded-full ring-2 ring-content1',
						statusClass[status]
					)}
				></span>
			{/if}
		</div>

		<div class={cn('mt-2.5 flex min-w-0 items-center gap-1.5', classNames?.name)}>
			<h3 class="truncate text-medium font-semibold text-foreground">{name}</h3>
			{#if isVerified}
				<span
					role="img"
					aria-label="Verified profile"
					title="Verified"
					class={cn(
						'inline-flex size-4 shrink-0 items-center justify-center rounded-full',
						verifiedClass[color]
					)}
				>
					<Icon name="check" class="size-2.5" />
				</span>
			{/if}
		</div>

		{#if description}
			<p class={cn('mt-0.5 text-small text-default-500 leading-snug', classNames?.description)}>
				{description}
			</p>
		{/if}

		{@render children?.()}

		{#if stats.length > 0}
			<div
				class={cn(
					'mt-3 flex items-stretch divide-x divide-divider/50 overflow-hidden rounded-medium border border-divider/50 bg-content2/50',
					classNames?.stats
				)}
			>
				{#each stats as stat}
					<div class={cn('min-w-0 flex-1 px-2 py-2 text-center', classNames?.stat)}>
						<div class="truncate text-small font-semibold tabular-nums text-foreground">
							{stat.value}
						</div>
						<div class="truncate text-[11px] text-default-400">{stat.label}</div>
					</div>
				{/each}
			</div>
		{/if}

		{#if actions}
			<div class={cn('mt-3 flex items-center gap-2', classNames?.actions)}>
				{@render actions()}
			</div>
		{/if}
	</div>
</div>
