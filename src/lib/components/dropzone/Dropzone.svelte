<script lang="ts">
	import type { Snippet } from 'svelte';
	import { dropzoneVariants, type DropzoneSlots, type DropzoneVariantProps } from './dropzone.variants.js';
	import { cn } from '../../utils/cn.js';
	import type { SlotsToClasses } from '../../types/shared.js';
	import Icon from '../../icons/Icon.svelte';

	let {
		files = $bindable<File[]>([]),
		label = 'Drag and drop files here, or click to browse',
		description = 'Supports any file type up to 10 MB',
		accept,
		multiple = true,
		maxSizeBytes,
		isDisabled = false,
		isInvalid = false,
		radius = 'lg',
		errorMessage,
		onFilesChange,
		onReject,
		icon: customIcon,
		class: className = '',
		classNames
	}: {
		files?: File[];
		label?: string;
		description?: string;
		accept?: string;
		multiple?: boolean;
		maxSizeBytes?: number;
		isDisabled?: boolean;
		isInvalid?: boolean;
		radius?: DropzoneVariantProps['radius'];
		errorMessage?: string;
		onFilesChange?: (files: File[]) => void;
		onReject?: (rejected: Array<{ file: File; reason: string }>) => void;
		icon?: Snippet;
		class?: string;
		classNames?: SlotsToClasses<DropzoneSlots>;
	} = $props();

	let inputEl: HTMLInputElement | undefined = $state();
	let isDragging = $state(false);
	const slots = $derived(dropzoneVariants({ isDragging, isInvalid, isDisabled, radius }));

	function formatBytes(bytes: number): string {
		if (bytes < 1024) return `${bytes} B`;
		if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
		return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
	}

	function matchesAccept(file: File, acceptRule?: string): boolean {
		if (!acceptRule) return true;
		const rules = acceptRule.split(',').map((r) => r.trim().toLowerCase()).filter(Boolean);
		if (!rules.length) return true;
		return rules.some((rule) => {
			if (rule.startsWith('.')) return file.name.toLowerCase().endsWith(rule);
			if (rule.endsWith('/*')) return file.type.startsWith(rule.slice(0, -1));
			return file.type.toLowerCase() === rule;
		});
	}

	function ingestFiles(list: FileList | null) {
		if (!list || isDisabled) return;
		const accepted: File[] = [];
		const rejected: Array<{ file: File; reason: string }> = [];

		for (const file of Array.from(list)) {
			if (!matchesAccept(file, accept)) {
				rejected.push({ file, reason: `Unsupported type (${file.type || 'unknown'})` });
				continue;
			}
			if (maxSizeBytes && file.size > maxSizeBytes) {
				rejected.push({ file, reason: `Exceeds max size (${formatBytes(maxSizeBytes)})` });
				continue;
			}
			accepted.push(file);
		}

		if (rejected.length) onReject?.(rejected);
		if (accepted.length) {
			files = multiple ? [...files, ...accepted] : [accepted[0]];
			onFilesChange?.(files);
		}
	}

	function removeFile(idx: number) {
		files = files.filter((_, i) => i !== idx);
		onFilesChange?.(files);
	}
</script>

<div class={cn(slots.base(), classNames?.base, className)}>
	<input
		bind:this={inputEl}
		type="file"
		{accept}
		{multiple}
		disabled={isDisabled}
		class="sr-only"
		onchange={(e) => {
			ingestFiles(e.currentTarget.files);
			e.currentTarget.value = '';
		}}
	/>

	<div
		role="button"
		tabindex={isDisabled ? -1 : 0}
		aria-disabled={isDisabled}
		onclick={() => !isDisabled && inputEl?.click()}
		onkeydown={(e) => {
			if ((e.key === 'Enter' || e.key === ' ') && !isDisabled) {
				e.preventDefault();
				inputEl?.click();
			}
		}}
		ondragover={(e) => {
			e.preventDefault();
			if (!isDisabled) isDragging = true;
		}}
		ondragleave={() => (isDragging = false)}
		ondrop={(e) => {
			e.preventDefault();
			isDragging = false;
			ingestFiles(e.dataTransfer?.files ?? null);
		}}
		class={cn(slots.dropArea(), classNames?.dropArea)}
	>
		<div class={cn(slots.iconBadge(), classNames?.iconBadge)}>
			{#if customIcon}
				{@render customIcon()}
			{:else}
				<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="size-5">
					<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
					<polyline points="17 8 12 3 7 8" />
					<line x1="12" x2="12" y1="3" y2="15" />
				</svg>
			{/if}
		</div>

		<div class="space-y-0.5">
			<p class="text-small font-medium text-foreground">{label}</p>
			<p class="text-tiny text-default-400">{description}</p>
		</div>
	</div>

	{#if isInvalid && errorMessage}
		<p class="text-tiny text-danger px-1">{errorMessage}</p>
	{/if}

	{#if files.length > 0}
		<ul class={cn(slots.fileList(), classNames?.fileList)}>
			{#each files as file, idx (`${file.name}-${idx}`)}
				<li class={cn(slots.fileRow(), classNames?.fileRow)}>
					<div class="min-w-0 flex-1">
						<p class="text-small font-medium text-foreground truncate">{file.name}</p>
						<p class="text-tiny text-default-400">{formatBytes(file.size)}</p>
					</div>
					<button
						type="button"
						aria-label="Remove {file.name}"
						onclick={() => removeFile(idx)}
						class="size-6 rounded-full inline-flex items-center justify-center text-default-400 hover:text-danger hover:bg-danger/10 cursor-pointer transition-colors"
					>
						<Icon name="close" class="size-3.5" />
					</button>
				</li>
			{/each}
		</ul>
	{/if}
</div>
