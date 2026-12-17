<script lang="ts">
	import { Dropdown, FONT_PRESETS, useTheme, cn } from '#lib';
	import Icon from '#lib/icons/Icon.svelte';

	const theme = useTheme();
	const currentPreset = $derived(
		FONT_PRESETS.find((f) => f.id === theme.font) ?? FONT_PRESETS[0]
	);
</script>

<Dropdown placement="bottom-end">
	<Dropdown.Trigger>
		<button
			type="button"
			aria-label="Select font family"
			class="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-medium border border-divider/60 bg-content1/80 hover:bg-default-100 text-tiny font-medium text-foreground cursor-pointer transition-colors"
		>
			<span class="font-semibold text-primary">Aa</span>
			<span class="hidden md:inline">{currentPreset.label}</span>
			<Icon name="chevron-down" class="size-3 text-default-400" />
		</button>
	</Dropdown.Trigger>

	<Dropdown.Menu ariaLabel="Font family options" class="min-w-[230px]">
		<Dropdown.Section title="Clean UI Fonts">
			{#each FONT_PRESETS as preset (preset.id)}
				{@const active = theme.font === preset.id}
				<Dropdown.Item
					key={preset.id}
					description={preset.tagline}
					onclick={() => theme.setFont(preset.id)}
					class={cn(active && 'bg-primary/10 text-primary')}
				>
					{#snippet startContent()}
						<span
							class="w-6 h-6 rounded-small bg-default-100 flex items-center justify-center text-tiny font-semibold text-foreground"
							style={`font-family: ${preset.stack};`}
						>
							Aa
						</span>
					{/snippet}
					<span style={`font-family: ${preset.stack};`} class="font-medium">
						{preset.label}
					</span>
					{#snippet endContent()}
						{#if active}
							<Icon name="check" class="size-3.5 text-primary" />
						{/if}
					{/snippet}
				</Dropdown.Item>
			{/each}
		</Dropdown.Section>
	</Dropdown.Menu>
</Dropdown>
