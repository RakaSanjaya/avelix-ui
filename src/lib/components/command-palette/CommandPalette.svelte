<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { CommandItem } from './index.js';
	import { commandPaletteVariants, type CommandPaletteVariantProps } from './command-palette.variants.js';
	import { Modal } from '../modal/index.js';
	import { Kbd, type KbdKey } from '../kbd/index.js';
	import { cn } from '../../utils/cn.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		isOpen = $bindable(false),
		query = $bindable(''),
		items = [],
		placeholder = 'Type a command or search...',
		emptyMessage = 'No matching commands found.',
		enableGlobalShortcut = true,
		radius = 'lg',
		onSelect,
		itemContent,
		footer,
		class: className = ''
	}: {
		isOpen?: boolean;
		query?: string;
		items?: CommandItem[];
		placeholder?: string;
		emptyMessage?: string;
		enableGlobalShortcut?: boolean;
		radius?: CommandPaletteVariantProps['radius'];
		onSelect?: (item: CommandItem) => void;
		itemContent?: Snippet<[CommandItem, boolean]>;
		footer?: Snippet;
		class?: string;
	} = $props();

	const slots = commandPaletteVariants();
	let activeIdx = $state(0);
	let inputEl: HTMLInputElement | undefined = $state();

	$effect(() => {
		if (isOpen) {
			queueMicrotask(() => inputEl?.focus());
		}
	});

	const filtered = $derived.by(() => {
		const q = query.trim().toLowerCase();
		if (!q) return items;
		return items.filter((item) => {
			const haystack = [item.label, item.description ?? '', item.group ?? '', ...(item.keywords ?? [])]
				.join(' ')
				.toLowerCase();
			return haystack.includes(q);
		});
	});

	const grouped = $derived.by(() => {
		const groups: Array<{ name: string; entries: Array<{ item: CommandItem; flatIndex: number }> }> = [];
		const indexMap = new Map<string, number>();

		filtered.forEach((item, flatIndex) => {
			const groupName = item.group ?? 'Commands';
			let gIdx = indexMap.get(groupName);
			if (gIdx === undefined) {
				gIdx = groups.length;
				indexMap.set(groupName, gIdx);
				groups.push({ name: groupName, entries: [] });
			}
			groups[gIdx].entries.push({ item, flatIndex });
		});

		return groups;
	});

	$effect(() => {
		query;
		filtered.length;
		activeIdx = 0;
	});

	$effect(() => {
		if (!enableGlobalShortcut || typeof window === 'undefined') return;
		function onKey(e: KeyboardEvent) {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault();
				isOpen = !isOpen;
			}
		}
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});

	function choose(item: CommandItem) {
		if (item.isDisabled) return;
		isOpen = false;
		query = '';
		item.onSelect?.();
		onSelect?.(item);
	}

	function handleInputKeydown(e: KeyboardEvent) {
		if (!filtered.length) return;
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			activeIdx = (activeIdx + 1) % filtered.length;
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
		} else if (e.key === 'Enter') {
			e.preventDefault();
			const target = filtered[activeIdx];
			if (target) choose(target);
		}
	}
</script>

<Modal
	bind:isOpen
	size="lg"
	{radius}
	backdrop="blur"
	hideCloseButton
	classNames={{ base: cn('p-0 overflow-hidden', className) }}
>
	<Modal.Content>
		<div class={slots.searchRow()}>
			<Icon name="search" class="size-4 text-default-400 shrink-0" />
			<input
				bind:this={inputEl}
				type="text"
				bind:value={query}
				{placeholder}
				onkeydown={handleInputKeydown}
				class={slots.searchInput()}
			/>
			<Kbd class="text-[10px] py-0 px-1.5 shadow-none">ESC</Kbd>
		</div>

		<div class={slots.list()} role="listbox" aria-label="Command palette">
			{#if grouped.length === 0}
				<div class="py-10 text-center text-small text-default-400">{emptyMessage}</div>
			{:else}
				{#each grouped as grp (grp.name)}
					<div>
						<div class={slots.groupHeading()}>{grp.name}</div>
						<div class="space-y-0.5">
							{#each grp.entries as { item, flatIndex } (item.id)}
								{@const active = flatIndex === activeIdx}
								<button
									type="button"
									role="option"
									aria-selected={active}
									disabled={item.isDisabled}
									onmouseenter={() => (activeIdx = flatIndex)}
									onclick={() => choose(item)}
									class={commandPaletteVariants({ isActive: active, radius }).item()}
								>
									{#if itemContent}
										{@render itemContent(item, active)}
									{:else}
										<div class="min-w-0 flex-1">
											<p class="text-small font-medium text-foreground truncate">{item.label}</p>
											{#if item.description}
												<p class="text-tiny text-default-400 truncate">{item.description}</p>
											{/if}
										</div>
										{#if item.shortcut?.length}
											<div class="flex items-center gap-1 shrink-0">
												<Kbd
													keys={item.shortcut.slice(0, -1) as KbdKey[]}
													class="text-[10px] py-0 px-1.5 shadow-none"
												>
													{item.shortcut[item.shortcut.length - 1]}
												</Kbd>
											</div>
										{/if}
									{/if}
								</button>
							{/each}
						</div>
					</div>
				{/each}
			{/if}
		</div>

		{#if footer}
			<div class={slots.footer()}>
				{@render footer()}
			</div>
		{:else}
			<div class={slots.footer()}>
				<div class="flex items-center gap-3">
					<span class="inline-flex items-center gap-1"><Kbd class="text-[10px] py-0 px-1 shadow-none">↑↓</Kbd> Navigate</span>
					<span class="inline-flex items-center gap-1"><Kbd keys={['enter']} class="text-[10px] py-0 px-1 shadow-none" /> Select</span>
				</div>
				<span class="font-mono">{filtered.length} commands</span>
			</div>
		{/if}
	</Modal.Content>
</Modal>
