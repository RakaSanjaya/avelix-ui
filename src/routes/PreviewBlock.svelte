<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '#lib';
	import Icon from '#lib/icons/Icon.svelte';

	let {
		title,
		code,
		children,
		class: className = ''
	}: {
		title?: string;
		code: string;
		children?: Snippet;
		class?: string;
	} = $props();

	let activeTab = $state<'preview' | 'code'>('preview');
	let copied = $state(false);

	async function copyCode() {
		try {
			await navigator.clipboard.writeText(code);
			copied = true;
			setTimeout(() => (copied = false), 1800);
		} catch {
			// Ignore clipboard restriction
		}
	}
</script>

<div class={cn('rounded-large border border-divider/60 bg-content1', className)}>
	<div class="flex items-center justify-between px-3 py-2 border-b border-divider/50 bg-content2/40 rounded-t-large">
		<div class="flex items-center gap-1 p-0.5 rounded-medium bg-default-100/80">
			<button
				type="button"
				onclick={() => (activeTab = 'preview')}
				class={cn(
					'px-3 py-1 rounded-small text-tiny font-medium cursor-pointer transition-all',
					activeTab === 'preview'
						? 'bg-content1 text-foreground shadow-xs'
						: 'text-default-500 hover:text-foreground'
				)}
			>
				Preview
			</button>
			<button
				type="button"
				onclick={() => (activeTab = 'code')}
				class={cn(
					'px-3 py-1 rounded-small text-tiny font-medium cursor-pointer transition-all',
					activeTab === 'code'
						? 'bg-content1 text-foreground shadow-xs'
						: 'text-default-500 hover:text-foreground'
				)}
			>
				Code
			</button>
		</div>

		<div class="flex items-center gap-2">
			{#if title}
				<span class="hidden sm:inline text-tiny text-default-400">{title}</span>
			{/if}
			<button
				type="button"
				onclick={copyCode}
				aria-label="Copy code"
				class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-small text-tiny text-default-500 hover:text-foreground hover:bg-default-100 cursor-pointer transition-colors"
			>
				{#if copied}
					<Icon name="check" class="size-3.5 text-success" />
					<span class="text-success">Copied</span>
				{:else}
					<Icon name="copy" class="size-3.5" />
					<span>Copy</span>
				{/if}
			</button>
		</div>
	</div>

	{#if activeTab === 'preview'}
		<div
			class="relative min-h-[160px] p-6 sm:p-8 flex flex-wrap items-center justify-center gap-4 rounded-b-large bg-[radial-gradient(var(--avelix-divider)_1px,transparent_1px)] [background-size:16px_16px]"
		>
			{@render children?.()}
		</div>
	{:else}
		<div class="p-4 bg-default-50 dark:bg-[#0b0b0e] overflow-x-auto rounded-b-large">
			<pre class="text-tiny sm:text-small font-mono text-foreground leading-relaxed"><code>{code}</code></pre>
		</div>
	{/if}
</div>
