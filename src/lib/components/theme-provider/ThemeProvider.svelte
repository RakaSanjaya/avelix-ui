<script lang="ts">
	import type { Snippet } from 'svelte';
	import { createThemeContext, type ThemeMode } from '../../utils/theme.svelte.js';

	let {
		defaultTheme = 'system',
		storageKey = 'avelix-theme',
		attribute = 'class',
		disableTransitionOnChange = true,
		children
	}: {
		defaultTheme?: ThemeMode;
		storageKey?: string;
		attribute?: 'class' | 'data-theme';
		disableTransitionOnChange?: boolean;
		children?: Snippet;
	} = $props();

	const controller = createThemeContext({
		get defaultTheme() {
			return defaultTheme;
		},
		get storageKey() {
			return storageKey;
		},
		get attribute() {
			return attribute;
		},
		get disableTransitionOnChange() {
			return disableTransitionOnChange;
		}
	});

	$effect(() => {
		return controller.bindSystemListener();
	});
</script>

{@render children?.()}
