<script lang="ts">
	import { goto } from '$app/navigation';
	import { CommandPalette, Chip, type CommandItem } from '#lib';
	import { COMPONENT_DOCS } from '#lib/docs/registry.js';

	let {
		isOpen = $bindable(false)
	}: {
		isOpen?: boolean;
	} = $props();

	const items: CommandItem[] = [
		{
			id: 'dashboard-demo',
			label: 'Dashboard Demo',
			description: 'Full SaaS analytics dashboard with charts, tables, and profile card.',
			group: 'Demo',
			keywords: ['dashboard', 'analytics', 'charts', 'reports']
		},
		...COMPONENT_DOCS.map((c) => ({
			id: c.slug,
			label: c.name,
			description: c.description,
			group: c.category,
			keywords: [c.slug, c.category]
		}))
	];
</script>

<CommandPalette
	bind:isOpen
	{items}
	placeholder="Search components, props, categories..."
	emptyMessage="No components match your query."
	onSelect={(item) => {
		if (item.id === 'dashboard-demo') {
			goto('/dashboard');
			return;
		}
		goto(`/docs/components/${item.id}`);
	}}
>
	{#snippet itemContent(item)}
		<div class="min-w-0 flex-1">
			<div class="text-small font-medium text-foreground truncate">{item.label}</div>
			{#if item.description}
				<div class="text-tiny text-default-400 truncate">{item.description}</div>
			{/if}
		</div>
		{#if item.group}
			<Chip size="sm" variant="flat" color="default" class="shrink-0">
				{item.group}
			</Chip>
		{/if}
	{/snippet}
</CommandPalette>
