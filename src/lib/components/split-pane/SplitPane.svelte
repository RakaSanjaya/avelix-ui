<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '../../utils/cn.js';
	import type { AvelixUIRadius } from '../../types/shared.js';

	let {
		size = $bindable(50),
		direction = 'horizontal',
		minSize = 20,
		maxSize = 80,
		radius = 'lg',
		start,
		end,
		class: className = ''
	}: {
		size?: number;
		direction?: 'horizontal' | 'vertical';
		minSize?: number;
		maxSize?: number;
		radius?: AvelixUIRadius;
		start?: Snippet;
		end?: Snippet;
		class?: string;
	} = $props();

	const radiusClass: Record<AvelixUIRadius, string> = {
		none: 'rounded-none',
		sm: 'rounded-small',
		md: 'rounded-medium',
		lg: 'rounded-large',
		full: 'rounded-full'
	};

	let containerEl: HTMLDivElement | undefined = $state();
	let isDragging = $state(false);

	function clamp(val: number): number {
		return Math.min(maxSize, Math.max(minSize, val));
	}

	function handlePointerDown(e: PointerEvent) {
		e.preventDefault();
		isDragging = true;

		function onMove(ev: PointerEvent) {
			if (!containerEl) return;
			const rect = containerEl.getBoundingClientRect();
			const pct =
				direction === 'horizontal'
					? ((ev.clientX - rect.left) / rect.width) * 100
					: ((ev.clientY - rect.top) / rect.height) * 100;
			size = Math.round(clamp(pct) * 10) / 10;
		}

		function onUp() {
			isDragging = false;
			window.removeEventListener('pointermove', onMove);
			window.removeEventListener('pointerup', onUp);
		}

		window.addEventListener('pointermove', onMove);
		window.addEventListener('pointerup', onUp);
	}

	function handleKeydown(e: KeyboardEvent) {
		const step = e.shiftKey ? 10 : 2;
		if (
			(direction === 'horizontal' && e.key === 'ArrowLeft') ||
			(direction === 'vertical' && e.key === 'ArrowUp')
		) {
			e.preventDefault();
			size = clamp(size - step);
		} else if (
			(direction === 'horizontal' && e.key === 'ArrowRight') ||
			(direction === 'vertical' && e.key === 'ArrowDown')
		) {
			e.preventDefault();
			size = clamp(size + step);
		}
	}
</script>

<div
	bind:this={containerEl}
	class={cn(
		'flex w-full h-full overflow-hidden rounded-large border border-divider/60 bg-content1',
		radiusClass[radius],
		direction === 'vertical' ? 'flex-col' : 'flex-row',
		isDragging && 'select-none',
		className
	)}
>
	<div
		class="overflow-auto min-w-0 min-h-0"
		style={direction === 'horizontal' ? `width: ${size}%` : `height: ${size}%`}
	>
		{@render start?.()}
	</div>

	<button
		type="button"
		role="slider"
		aria-orientation={direction === 'horizontal' ? 'vertical' : 'horizontal'}
		aria-valuenow={Math.round(size)}
		aria-valuemin={minSize}
		aria-valuemax={maxSize}
		aria-label="Resize panel"
		onpointerdown={handlePointerDown}
		onkeydown={handleKeydown}
		class={cn(
			'relative shrink-0 bg-divider/60 hover:bg-primary focus-visible:bg-primary outline-none transition-colors flex items-center justify-center p-0 border-0',
			direction === 'horizontal' ? 'w-1 cursor-col-resize' : 'h-1 cursor-row-resize',
			isDragging && 'bg-primary'
		)}
	>
		<span
			aria-hidden="true"
			class={cn(
				'rounded-full bg-default-400/70',
				direction === 'horizontal' ? 'w-0.5 h-6' : 'h-0.5 w-6'
			)}
		></span>
	</button>

	<div class="flex-1 overflow-auto min-w-0 min-h-0">
		{@render end?.()}
	</div>
</div>
