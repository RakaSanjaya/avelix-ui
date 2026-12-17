<script lang="ts">
	import { fly, fade } from 'svelte/transition';
	import { tv } from '../../utils/tv.js';
	import { cn } from '../../utils/cn.js';
	import {
		toastQueue,
		closeToast,
		type ToastPlacement
	} from './toast.svelte.js';
	import Icon from '../../icons/Icon.svelte';

	const toastVariants = tv({
		slots: {
			base: [
				'group relative flex items-center gap-3 w-full sm:w-[388px] px-4 py-3',
				'bg-content1/95 backdrop-blur-md text-foreground border border-divider/70 shadow-large',
				'overflow-hidden pointer-events-auto transition-all duration-150'
			],
			iconBadge: 'shrink-0 size-8 rounded-full border inline-flex items-center justify-center',
			icon: 'size-4',
			content: 'flex-1 flex flex-col gap-0.5 min-w-0',
			title: 'text-small font-semibold tracking-tight leading-snug',
			description: 'text-tiny text-default-500 leading-snug',
			actionButton: [
				'shrink-0 inline-flex items-center px-2.5 py-1 rounded-small text-tiny font-medium',
				'border border-divider/70 bg-content2/80 text-foreground hover:bg-default-200/70 cursor-pointer transition-colors'
			],
			closeButton: [
				'shrink-0 size-7 -me-1 rounded-full inline-flex items-center justify-center',
				'text-default-400 hover:text-foreground hover:bg-default-100 cursor-pointer transition-colors focus-visible:avelix-focus-ring'
			],
			progressBar: 'absolute bottom-0 left-0 h-[2px]'
		},
		variants: {
			variant: {
				flat: {},
				solid: {
					description: 'text-current/85',
					actionButton: 'border-white/25 bg-white/15 text-current hover:bg-white/25',
					closeButton: 'text-current/75 hover:text-current hover:bg-white/15',
					progressBar: 'bg-current opacity-55'
				},
				bordered: { base: 'bg-content1/95' }
			},
			color: {
				default: {},
				primary: {},
				secondary: {},
				success: {},
				warning: {},
				danger: {}
			},
			radius: {
				none: { base: 'rounded-none' },
				sm: { base: 'rounded-small' },
				md: { base: 'rounded-medium' },
				lg: { base: 'rounded-large' },
				full: { base: 'rounded-full' }
			}
		},
		compoundVariants: [
			{ variant: 'flat', color: 'default', class: { iconBadge: 'bg-default-100 text-default-600 border-divider/60', progressBar: 'bg-foreground/40' } },
			{ variant: 'flat', color: 'primary', class: { base: 'border-primary/30', iconBadge: 'bg-primary/12 text-primary border-primary/25', progressBar: 'bg-primary' } },
			{ variant: 'flat', color: 'secondary', class: { base: 'border-secondary/30', iconBadge: 'bg-secondary/12 text-secondary border-secondary/25', progressBar: 'bg-secondary' } },
			{ variant: 'flat', color: 'success', class: { base: 'border-success/30', iconBadge: 'bg-success/12 text-success border-success/25', progressBar: 'bg-success' } },
			{ variant: 'flat', color: 'warning', class: { base: 'border-warning/35', iconBadge: 'bg-warning/15 text-warning-600 dark:text-warning border-warning/30', progressBar: 'bg-warning' } },
			{ variant: 'flat', color: 'danger', class: { base: 'border-danger/30', iconBadge: 'bg-danger/12 text-danger border-danger/25', progressBar: 'bg-danger' } },

			{ variant: 'bordered', color: 'default', class: { base: 'border-default-300', iconBadge: 'bg-default-100 text-default-600 border-divider/60', progressBar: 'bg-foreground/40' } },
			{ variant: 'bordered', color: 'primary', class: { base: 'border-primary/60', iconBadge: 'bg-primary/12 text-primary border-primary/25', progressBar: 'bg-primary' } },
			{ variant: 'bordered', color: 'secondary', class: { base: 'border-secondary/60', iconBadge: 'bg-secondary/12 text-secondary border-secondary/25', progressBar: 'bg-secondary' } },
			{ variant: 'bordered', color: 'success', class: { base: 'border-success/60', iconBadge: 'bg-success/12 text-success border-success/25', progressBar: 'bg-success' } },
			{ variant: 'bordered', color: 'warning', class: { base: 'border-warning/60', iconBadge: 'bg-warning/15 text-warning-600 dark:text-warning border-warning/30', progressBar: 'bg-warning' } },
			{ variant: 'bordered', color: 'danger', class: { base: 'border-danger/60', iconBadge: 'bg-danger/12 text-danger border-danger/25', progressBar: 'bg-danger' } },

			{ variant: 'solid', color: 'default', class: { base: 'bg-foreground text-background border-foreground', iconBadge: 'bg-background/15 text-background border-background/20' } },
			{ variant: 'solid', color: 'primary', class: { base: 'bg-primary text-primary-foreground border-primary', iconBadge: 'bg-white/15 text-primary-foreground border-white/20' } },
			{ variant: 'solid', color: 'secondary', class: { base: 'bg-secondary text-secondary-foreground border-secondary', iconBadge: 'bg-white/15 text-secondary-foreground border-white/20' } },
			{ variant: 'solid', color: 'success', class: { base: 'bg-success text-success-foreground border-success', iconBadge: 'bg-black/10 text-success-foreground border-black/15' } },
			{ variant: 'solid', color: 'warning', class: { base: 'bg-warning text-warning-foreground border-warning', iconBadge: 'bg-black/10 text-warning-foreground border-black/15' } },
			{ variant: 'solid', color: 'danger', class: { base: 'bg-danger text-danger-foreground border-danger', iconBadge: 'bg-white/15 text-danger-foreground border-white/20' } }
		],
		defaultVariants: {
			variant: 'flat',
			color: 'default',
			radius: 'lg'
		}
	});

	let {
		placement = 'bottom-right',
		maxVisibleToasts = 3,
		toastOffset = 16
	}: {
		placement?: ToastPlacement;
		maxVisibleToasts?: number;
		toastOffset?: number;
	} = $props();

	const visibleToasts = $derived(toastQueue.toasts.slice(0, maxVisibleToasts));

	const regionPosition = $derived.by(() => {
		switch (placement) {
			case 'top-left':
				return 'top-0 left-0 items-start flex-col';
			case 'top-center':
				return 'top-0 left-1/2 -translate-x-1/2 items-center flex-col';
			case 'top-right':
				return 'top-0 right-0 items-end flex-col';
			case 'bottom-left':
				return 'bottom-0 left-0 items-start flex-col-reverse';
			case 'bottom-center':
				return 'bottom-0 left-1/2 -translate-x-1/2 items-center flex-col-reverse';
			default:
				return 'bottom-0 right-0 items-end flex-col-reverse';
		}
	});

	const flyY = $derived(placement.startsWith('top') ? -24 : 24);
</script>

{#if visibleToasts.length > 0}
	<div
		aria-live="polite"
		aria-label="Notifications"
		class={cn('fixed z-[100] flex gap-2.5 pointer-events-none max-w-[calc(100vw-16px)]', regionPosition)}
		style={`padding: ${toastOffset}px;`}
	>
		{#each visibleToasts as t (t.id)}
			{@const slots = toastVariants({ variant: t.variant, color: t.color, radius: t.radius })}
			{@const iconName =
				t.color === 'success'
					? 'success'
					: t.color === 'warning'
						? 'warning'
						: t.color === 'danger'
							? 'danger'
							: 'info'}
			<div
				role="status"
				in:fly={{ y: flyY, duration: 220 }}
				out:fade={{ duration: 150 }}
				class={slots.base()}
			>
				{#if !t.hideIcon}
					<span class={slots.iconBadge()}>
						<Icon name={iconName} class={slots.icon()} />
					</span>
				{/if}

				<div class={slots.content()}>
					{#if t.title}
						<div class={slots.title()}>{t.title}</div>
					{/if}
					{#if t.description}
						<div class={slots.description()}>{t.description}</div>
					{/if}
				</div>

				{#if t.actionLabel || !t.hideCloseButton}
					<div class="flex items-center gap-1.5 shrink-0">
						{#if t.actionLabel}
							<button
								type="button"
								onclick={() => {
									t.onAction?.();
									closeToast(t.id);
								}}
								class={slots.actionButton()}
							>
								{t.actionLabel}
							</button>
						{/if}

						{#if !t.hideCloseButton}
							<button
								type="button"
								aria-label="Dismiss notification"
								onclick={() => closeToast(t.id)}
								class={slots.closeButton()}
							>
								<Icon name="close" class="size-3.5" />
							</button>
						{/if}
					</div>
				{/if}

				{#if t.shouldShowTimeoutProgress && t.timeout > 0}
					<div
						class={slots.progressBar()}
						style={`width: 100%; animation: avelix-toast-shrink ${t.timeout}ms linear forwards;`}
					></div>
				{/if}
			</div>
		{/each}
	</div>
{/if}

<style>
	@keyframes avelix-toast-shrink {
		from {
			transform: scaleX(1);
			transform-origin: left;
		}
		to {
			transform: scaleX(0);
			transform-origin: left;
		}
	}
</style>
