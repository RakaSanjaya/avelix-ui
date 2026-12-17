<script lang="ts">
	import { useTheme } from '#lib';
	import Icon from '#lib/icons/Icon.svelte';

	const theme = useTheme();
</script>

<button
	type="button"
	aria-label="Toggle Light/Dark theme"
	onclick={() => theme.toggle()}
	class="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-medium border border-divider/60 bg-content1/80 hover:bg-default-100 text-tiny font-medium text-foreground cursor-pointer transition-colors"
>
	<Icon name={theme.resolved === 'dark' ? 'moon' : 'sun'} class="size-3.5 text-primary" />
	<span class="hidden sm:inline capitalize">{theme.resolved}</span>
</button>
