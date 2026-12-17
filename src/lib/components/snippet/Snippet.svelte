<script module lang="ts">
	import { tv, type VariantProps } from '../../utils/tv.js';

	export const snippetVariants = tv({
		slots: {
			base: 'inline-flex items-center justify-between h-fit rounded-large gap-2',
			pre: 'bg-transparent text-inherit font-mono font-normal inline-block whitespace-nowrap',
			symbol: 'select-none',
			copyButton: [
				'group relative z-10 text-large p-1.5 rounded-small cursor-pointer select-none',
				'hover:opacity-80 active:opacity-50 transition-opacity tap-highlight-transparent',
				'focus-visible:avelix-focus-ring'
			],
			checkIcon: 'size-4 text-success transition-transform duration-200',
			copyIcon: 'size-4 transition-transform duration-200'
		},
		variants: {
			variant: {
				flat: {},
				solid: {},
				bordered: { base: 'border-medium bg-transparent' },
				shadow: {}
			},
			color: {
				default: {},
				primary: {},
				secondary: {},
				success: {},
				warning: {},
				danger: {}
			},
			size: {
				sm: { base: 'px-1.5 py-0.5 text-tiny rounded-small' },
				md: { base: 'px-3 py-1.5 text-small rounded-medium' },
				lg: { base: 'px-4 py-2 text-medium rounded-large' }
			},
			radius: {
				none: { base: 'rounded-none' },
				sm: { base: 'rounded-small' },
				md: { base: 'rounded-medium' },
				lg: { base: 'rounded-large' },
				full: { base: 'rounded-full' }
			},
			fullWidth: {
				true: { base: 'w-full' },
				false: {}
			}
		},
		compoundVariants: [
			{ variant: 'flat', color: 'default', class: { base: 'bg-default/40 text-default-foreground' } },
			{ variant: 'flat', color: 'primary', class: { base: 'bg-primary/20 text-primary' } },
			{ variant: 'flat', color: 'secondary', class: { base: 'bg-secondary/20 text-secondary' } },
			{ variant: 'flat', color: 'success', class: { base: 'bg-success/20 text-success-700 dark:text-success' } },
			{ variant: 'flat', color: 'warning', class: { base: 'bg-warning/20 text-warning-700 dark:text-warning' } },
			{ variant: 'flat', color: 'danger', class: { base: 'bg-danger/20 text-danger' } },

			{ variant: 'solid', color: 'default', class: { base: 'bg-default text-default-foreground' } },
			{ variant: 'solid', color: 'primary', class: { base: 'bg-primary text-primary-foreground' } },
			{ variant: 'solid', color: 'secondary', class: { base: 'bg-secondary text-secondary-foreground' } },
			{ variant: 'solid', color: 'success', class: { base: 'bg-success text-success-foreground' } },
			{ variant: 'solid', color: 'warning', class: { base: 'bg-warning text-warning-foreground' } },
			{ variant: 'solid', color: 'danger', class: { base: 'bg-danger text-danger-foreground' } },

			{ variant: 'bordered', color: 'default', class: { base: 'border-default text-foreground' } },
			{ variant: 'bordered', color: 'primary', class: { base: 'border-primary text-primary' } },
			{ variant: 'bordered', color: 'secondary', class: { base: 'border-secondary text-secondary' } },
			{ variant: 'bordered', color: 'success', class: { base: 'border-success text-success' } },
			{ variant: 'bordered', color: 'warning', class: { base: 'border-warning text-warning' } },
			{ variant: 'bordered', color: 'danger', class: { base: 'border-danger text-danger' } },

			{ variant: 'shadow', color: 'default', class: { base: 'bg-default text-default-foreground shadow-lg shadow-default/50' } },
			{ variant: 'shadow', color: 'primary', class: { base: 'bg-primary text-primary-foreground shadow-lg shadow-primary/40' } },
			{ variant: 'shadow', color: 'secondary', class: { base: 'bg-secondary text-secondary-foreground shadow-lg shadow-secondary/40' } },
			{ variant: 'shadow', color: 'success', class: { base: 'bg-success text-success-foreground shadow-lg shadow-success/40' } },
			{ variant: 'shadow', color: 'warning', class: { base: 'bg-warning text-warning-foreground shadow-lg shadow-warning/40' } },
			{ variant: 'shadow', color: 'danger', class: { base: 'bg-danger text-danger-foreground shadow-lg shadow-danger/40' } }
		],
		defaultVariants: {
			variant: 'flat',
			color: 'default',
			size: 'md',
			radius: 'lg',
			fullWidth: false
		}
	});

	export type SnippetVariantProps = VariantProps<typeof snippetVariants>;
	export type SnippetSlots = keyof ReturnType<typeof snippetVariants>;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		symbol = '$',
		hideSymbol = false,
		hideCopyButton = false,
		timeout = 2000,
		codeString,
		variant = 'flat',
		color = 'default',
		size = 'md',
		radius = 'lg',
		fullWidth = false,
		onCopy,
		class: className = '',
		classNames,
		children,
		...restProps
	}: HTMLAttributes<HTMLDivElement> &
		SnippetVariantProps & {
			symbol?: string;
			hideSymbol?: boolean;
			hideCopyButton?: boolean;
			timeout?: number;
			codeString?: string;
			onCopy?: (value: string) => void;
			classNames?: SlotsToClasses<SnippetSlots>;
			children?: Snippet | string | string[];
		} = $props();

	let copied = $state(false);
	let preEl: HTMLPreElement | undefined = $state();
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function handleCopy() {
		const textToCopy =
			codeString ??
			(typeof children === 'string'
				? children
				: Array.isArray(children)
					? children.join('\n')
					: preEl?.innerText ?? '');

		try {
			await navigator.clipboard.writeText(textToCopy.trim());
			copied = true;
			onCopy?.(textToCopy);
			clearTimeout(timer);
			timer = setTimeout(() => {
				copied = false;
			}, timeout);
		} catch {
			// Ignore clipboard permission errors in restricted environments
		}
	}

	const slots = $derived(snippetVariants({ variant, color, size, radius, fullWidth }));
</script>

<div class={cn(slots.base(), classNames?.base, className)} {...restProps}>
	<div class="flex flex-col overflow-x-auto scrollbar-hide">
		{#if Array.isArray(children)}
			{#each children as line}
				<pre class={cn(slots.pre(), classNames?.pre)}>
					{#if !hideSymbol && symbol}<span class={cn(slots.symbol(), classNames?.symbol)}>{symbol} </span>{/if}{line}
				</pre>
			{/each}
		{:else}
			<pre bind:this={preEl} class={cn(slots.pre(), classNames?.pre)}>
				{#if !hideSymbol && symbol}<span class={cn(slots.symbol(), classNames?.symbol)}>{symbol} </span>{/if}{#if typeof children === 'string'}{children}{:else}{@render children?.()}{/if}
			</pre>
		{/if}
	</div>
	{#if !hideCopyButton}
		<button
			type="button"
			aria-label={copied ? 'Copied' : 'Copy to clipboard'}
			onclick={handleCopy}
			class={cn(slots.copyButton(), classNames?.copyButton)}
		>
			{#if copied}
				<Icon name="check" class={cn(slots.checkIcon(), classNames?.checkIcon)} />
			{:else}
				<Icon name="copy" class={cn(slots.copyIcon(), classNames?.copyIcon)} />
			{/if}
		</button>
	{/if}
</div>
