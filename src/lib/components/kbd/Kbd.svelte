<script module lang="ts">
	import { tv, type VariantProps } from '../../utils/tv.js';

	export const kbdVariants = tv({
		base: 'px-1.5 py-0.5 inline-flex space-x-0.5 rtl:space-x-reverse items-center font-sans font-medium text-center text-tiny border border-divider/80 bg-content1 text-default-600 shadow-[0_1px_0_0_var(--avelix-divider)]',
		variants: {
			radius: {
				none: 'rounded-none',
				sm: 'rounded-small',
				md: 'rounded-medium',
				lg: 'rounded-large',
				full: 'rounded-full'
			}
		},
		defaultVariants: {
			radius: 'sm'
		}
	});

	export type KbdVariantProps = VariantProps<typeof kbdVariants>;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';

	export type KbdKey =
		| 'command'
		| 'shift'
		| 'ctrl'
		| 'option'
		| 'enter'
		| 'delete'
		| 'escape'
		| 'tab'
		| 'capslock'
		| 'up'
		| 'right'
		| 'down'
		| 'left'
		| 'pageup'
		| 'pagedown'
		| 'home'
		| 'end'
		| 'help'
		| 'space';

	const KBD_KEY_MAP: Record<KbdKey, { symbol: string; label: string }> = {
		command: { symbol: '⌘', label: 'Command' },
		shift: { symbol: '⇧', label: 'Shift' },
		ctrl: { symbol: '⌃', label: 'Control' },
		option: { symbol: '⌥', label: 'Option' },
		enter: { symbol: '↵', label: 'Enter' },
		delete: { symbol: '⌫', label: 'Delete' },
		escape: { symbol: '⎋', label: 'Escape' },
		tab: { symbol: '⇥', label: 'Tab' },
		capslock: { symbol: '⇪', label: 'Caps Lock' },
		up: { symbol: '↑', label: 'Up' },
		right: { symbol: '→', label: 'Right' },
		down: { symbol: '↓', label: 'Down' },
		left: { symbol: '←', label: 'Left' },
		pageup: { symbol: '⇞', label: 'Page Up' },
		pagedown: { symbol: '⇟', label: 'Page Down' },
		home: { symbol: '↖', label: 'Home' },
		end: { symbol: '↘', label: 'End' },
		help: { symbol: '?', label: 'Help' },
		space: { symbol: '␣', label: 'Space' }
	};

	let {
		keys,
		radius = 'sm',
		class: className = '',
		classNames,
		children,
		...restProps
	}: HTMLAttributes<HTMLElement> &
		KbdVariantProps & {
			keys?: KbdKey | KbdKey[];
			classNames?: SlotsToClasses<'base' | 'abbr' | 'content'>;
			children?: Snippet;
		} = $props();

	const keyList = $derived(keys ? (Array.isArray(keys) ? keys : [keys]) : []);
</script>

<kbd
	class={cn(kbdVariants({ radius }), classNames?.base, className)}
	{...restProps}
>
	{#each keyList as key}
		{@const meta = KBD_KEY_MAP[key]}
		<abbr title={meta.label} class={cn('no-underline', classNames?.abbr)}>
			{meta.symbol}
		</abbr>
	{/each}
	{#if children}
		<span class={cn(classNames?.content)}>
			{@render children()}
		</span>
	{/if}
</kbd>
