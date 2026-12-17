import type { Action } from 'svelte/action';

export const clickOutside: Action<HTMLElement, () => void> = (node, handler) => {
	let currentHandler = handler;

	function onPointerDown(event: PointerEvent) {
		if (event.target instanceof Node && !node.contains(event.target)) {
			currentHandler?.();
		}
	}

	document.addEventListener('pointerdown', onPointerDown, true);

	return {
		update(newHandler) {
			currentHandler = newHandler;
		},
		destroy() {
			document.removeEventListener('pointerdown', onPointerDown, true);
		}
	};
};
