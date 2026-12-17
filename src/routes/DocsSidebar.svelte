<script lang="ts">
	import { page } from '$app/state';
	import { COMPONENT_DOCS, DOC_CATEGORIES } from '#lib/docs/registry.js';
	import { Chip, cn } from '#lib';
	import Icon from '#lib/icons/Icon.svelte';

	let {
		onNavigate
	}: {
		onNavigate?: () => void;
	} = $props();

	let filterText = $state('');
	let collapsed = $state<Record<string, boolean>>({});

	const currentPath = $derived(page.url.pathname);

	const filteredByCategory = $derived.by(() => {
		const q = filterText.trim().toLowerCase();
		return DOC_CATEGORIES.map((category) => {
			const items = COMPONENT_DOCS.filter(
				(c) =>
					c.category === category &&
					(!q ||
						c.name.toLowerCase().includes(q) ||
						c.slug.toLowerCase().includes(q) ||
						c.description.toLowerCase().includes(q))
			);
			return { category, items };
		}).filter((g) => g.items.length > 0);
	});

	function toggleGroup(cat: string) {
		collapsed = { ...collapsed, [cat]: !collapsed[cat] };
	}
</script>

<aside class="flex flex-col h-full w-full select-none">
	<!-- Inline Scalar-style Filter -->
	<div class="p-3 border-b border-divider/50">
		<div class="relative flex items-center">
			<Icon name="search" class="size-3.5 text-default-400 absolute start-2.5 pointer-events-none" />
			<input
				type="text"
				bind:value={filterText}
				placeholder="Filter components..."
				aria-label="Filter components"
				class="w-full h-8 ps-8 pe-7 rounded-small bg-default-100 hover:bg-default-200/70 focus:bg-content1 border border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 text-tiny text-foreground placeholder:text-default-400 outline-none transition-all"
			/>
			{#if filterText}
				<button
					type="button"
					aria-label="Clear filter"
					onclick={() => (filterText = '')}
					class="absolute end-2 text-default-400 hover:text-foreground cursor-pointer"
				>
					<Icon name="close" class="size-3" />
				</button>
			{/if}
		</div>
	</div>

	<nav aria-label="Documentation menu" class="flex-1 overflow-y-auto px-3 py-3 space-y-5 scrollbar-hide">
		<!-- Getting Started -->
		<div>
			<div class="px-2 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-default-400">
				Getting Started
			</div>
			<ul class="space-y-0.5">
				<li>
					<a
						href="/"
						onclick={onNavigate}
						class={cn(
							'flex items-center justify-between px-2.5 py-1.5 rounded-small text-small transition-colors',
							currentPath === '/'
								? 'bg-primary/12 text-primary font-medium'
								: 'text-default-600 hover:text-foreground hover:bg-default-100/70'
						)}
					>
						<span>Overview & Tokens</span>
					</a>
				</li>
				<li>
					<a
						href="/dashboard"
						onclick={onNavigate}
						class={cn(
							'flex items-center justify-between px-2.5 py-1.5 rounded-small text-small transition-colors',
							currentPath === '/dashboard'
								? 'bg-primary/12 text-primary font-medium'
								: 'text-default-600 hover:text-foreground hover:bg-default-100/70'
						)}
					>
						<span>Dashboard Demo</span>
						<Chip size="sm" variant="flat" color="success">New</Chip>
					</a>
				</li>
				<li>
					<a
						href="/docs/components/number-input"
						onclick={onNavigate}
						class={cn(
							'flex items-center justify-between px-2.5 py-1.5 rounded-small text-small transition-colors',
							currentPath === '/docs/components/number-input'
								? 'bg-primary/12 text-primary font-medium'
								: 'text-default-600 hover:text-foreground hover:bg-default-100/70'
						)}
					>
						<span>NumberInput</span>
						<Chip size="sm" variant="flat" color="primary">Featured</Chip>
					</a>
				</li>
			</ul>
		</div>

		<!-- Component Categories (Swagger/Scalar Collapsible Tree) -->
		{#each filteredByCategory as group (group.category)}
			{@const isCollapsed = !filterText && collapsed[group.category]}
			<div>
				<button
					type="button"
					onclick={() => toggleGroup(group.category)}
					aria-expanded={!isCollapsed}
					class="w-full flex items-center justify-between px-2 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-default-500 hover:text-foreground cursor-pointer transition-colors"
				>
					<span class="flex items-center gap-1.5">
						<Icon
							name="chevron-down"
							class={cn('size-3 transition-transform duration-150', isCollapsed && '-rotate-90')}
						/>
						{group.category}
					</span>
					<span class="text-[10px] font-mono text-default-400">{group.items.length}</span>
				</button>

				{#if !isCollapsed}
					<ul class="space-y-0.5 border-s border-divider/60 ms-3 ps-2">
						{#each group.items as item (item.slug)}
							{@const href = `/docs/components/${item.slug}`}
							{@const active = currentPath === href}
							<li>
								<a
									{href}
									onclick={onNavigate}
									class={cn(
										'group flex items-center justify-between px-2.5 py-1.5 rounded-small text-small transition-colors relative',
										active
											? 'bg-primary/12 text-primary font-medium before:content-[""] before:absolute before:-left-[9px] before:top-1.5 before:bottom-1.5 before:w-0.5 before:bg-primary before:rounded-full'
											: 'text-default-600 hover:text-foreground hover:bg-default-100/70'
									)}
								>
									<span class="truncate">{item.name}</span>
									{#if item.tag}
										<Chip
											size="sm"
											variant="flat"
											color={item.tag === 'Updated' ? 'secondary' : 'success'}
											class="shrink-0"
										>
											{item.tag}
										</Chip>
									{/if}
								</a>
							</li>
						{/each}
					</ul>
				{/if}
			</div>
		{/each}
	</nav>
</aside>
