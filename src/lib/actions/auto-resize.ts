import type { Action } from 'svelte/action';

export interface AutoResizeOptions {
	disabled?: boolean;
	minRows?: number;
	maxRows?: number;
}

export const autoResize: Action<HTMLTextAreaElement, AutoResizeOptions | undefined> = (
	node,
	initialOptions
) => {
	let opts = initialOptions ?? {};

	function resize() {
		if (opts.disabled) return;
		const style = window.getComputedStyle(node);
		const lineHeight = parseFloat(style.lineHeight) || 20;
		const paddingTop = parseFloat(style.paddingTop) || 0;
		const paddingBottom = parseFloat(style.paddingBottom) || 0;
		const borderTop = parseFloat(style.borderTopWidth) || 0;
		const borderBottom = parseFloat(style.borderBottomWidth) || 0;
		const verticalExtra = paddingTop + paddingBottom + borderTop + borderBottom;

		const minHeight = (opts.minRows ?? 3) * lineHeight + verticalExtra;
		const maxHeight = (opts.maxRows ?? 8) * lineHeight + verticalExtra;

		node.style.height = 'auto';
		const nextHeight = Math.min(Math.max(node.scrollHeight, minHeight), maxHeight);
		node.style.height = `${nextHeight}px`;
		node.style.overflowY = node.scrollHeight > maxHeight ? 'auto' : 'hidden';
	}

	resize();
	node.addEventListener('input', resize);

	return {
		update(newOpts) {
			opts = newOpts ?? {};
			resize();
		},
		destroy() {
			node.removeEventListener('input', resize);
		}
	};
};
