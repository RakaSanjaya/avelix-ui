<script lang="ts">
	import type { Snippet } from 'svelte';
	import { chatVariants, type ChatVariantProps } from '../chat/chat.variants.js';
	import { autoResize } from '../../actions/auto-resize.js';
	import { cn } from '../../utils/cn.js';
	import { Kbd } from '../kbd/index.js';

	let {
		value = $bindable(''),
		placeholder = 'Ask anything or write a message...',
		radius = 'lg',
		isLoading = false,
		isDisabled = false,
		onSend,
		onStop,
		startToolbar,
		class: className = ''
	}: {
		value?: string;
		placeholder?: string;
		isLoading?: boolean;
		isDisabled?: boolean;
		radius?: ChatVariantProps['radius'];
		onSend?: (message: string) => void;
		onStop?: () => void;
		startToolbar?: Snippet;
		class?: string;
	} = $props();

	const slots = $derived(chatVariants({ radius }));
	const canSend = $derived(Boolean(value.trim()) && !isDisabled && !isLoading);

	function submit() {
		const trimmed = value.trim();
		if (!trimmed || isDisabled || isLoading) return;
		onSend?.(trimmed);
		value = '';
	}
</script>

<div class={cn(slots.composer(), isDisabled && 'opacity-disabled pointer-events-none', className)}>
	<textarea
		rows={1}
		bind:value
		{placeholder}
		disabled={isDisabled}
		use:autoResize={{ minRows: 1, maxRows: 6 }}
		onkeydown={(e) => {
			if (e.key === 'Enter' && !e.shiftKey) {
				e.preventDefault();
				submit();
			}
		}}
		class={slots.textarea()}
	></textarea>

	<div class={slots.composerToolbar()}>
		<div class="flex items-center gap-1.5 min-w-0">
			{@render startToolbar?.()}
			<span class="hidden sm:inline-flex items-center gap-1 text-[11px] text-default-400 ps-1">
				<Kbd keys={['enter']} class="text-[10px] py-0 px-1 shadow-none" />
				<span>to send</span>
			</span>
		</div>

		<div class="flex items-center gap-1.5 shrink-0">
			{#if isLoading && onStop}
				<button
					type="button"
					aria-label="Stop generating"
					onclick={onStop}
					class="h-8 px-3 rounded-medium bg-danger/15 border border-danger/30 text-danger text-tiny font-medium inline-flex items-center gap-1.5 cursor-pointer hover:bg-danger/25 transition-colors"
				>
					<span class="size-2 rounded-[2px] bg-danger"></span>
					<span>Stop</span>
				</button>
			{:else}
				<button
					type="button"
					aria-label="Send message"
					disabled={!canSend}
					onclick={submit}
					class={cn(
						'h-8 w-8 rounded-medium inline-flex items-center justify-center transition-all cursor-pointer',
						canSend
							? 'bg-primary text-primary-foreground shadow-sm shadow-primary/40 hover:opacity-90 active:scale-95'
							: 'bg-default-200 text-default-400 cursor-not-allowed'
					)}
				>
					<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="size-4">
						<path d="m5 12 7-7 7 7" /><path d="M12 19V5" />
					</svg>
				</button>
			{/if}
		</div>
	</div>
</div>
