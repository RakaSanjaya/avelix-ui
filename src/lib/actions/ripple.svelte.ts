import type { Action } from 'svelte/action';

export interface RippleOptions {
	disabled?: boolean;
	color?: string;
}

/**
 * Svelte action replicating AvelixUI's crisp pointer-origin ripple animation using pure CSS keyframes.
 */
export const ripple: Action<HTMLElement, RippleOptions | undefined> = (node, initialOptions) => {
	let options = initialOptions ?? {};

	const computed = typeof window !== 'undefined' ? window.getComputedStyle(node) : null;
	if (computed && computed.position === 'static') {
		node.style.position = 'relative';
	}
	node.style.overflow = 'hidden';

	function spawnRipple(clientX?: number, clientY?: number) {
		if (options.disabled) return;
		if (
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			return;
		}

		const rect = node.getBoundingClientRect();
		const size = Math.max(rect.width, rect.height) * 2;
		const x =
			clientX !== undefined ? clientX - rect.left - size / 2 : rect.width / 2 - size / 2;
		const y =
			clientY !== undefined ? clientY - rect.top - size / 2 : rect.height / 2 - size / 2;

		const span = document.createElement('span');
		span.setAttribute('aria-hidden', 'true');
		span.className = 'avelix-ripple-wave';
		span.style.cssText = [
			'position:absolute',
			'border-radius:9999px',
			'pointer-events:none',
			`width:${size}px`,
			`height:${size}px`,
			`left:${x}px`,
			`top:${y}px`,
			`background-color:${options.color ?? 'currentColor'}`,
			'transform:scale(0)',
			'opacity:0.35',
			'animation:avelix-ripple 600ms cubic-bezier(0.32, 0.72, 0, 1) forwards'
		].join(';');

		span.addEventListener('animationend', () => span.remove(), { once: true });
		node.appendChild(span);
	}

	function onPointerDown(event: PointerEvent) {
		if (event.button !== 0) return;
		spawnRipple(event.clientX, event.clientY);
	}

	function onKeyDown(event: KeyboardEvent) {
		if (event.key === ' ' || event.key === 'Enter') {
			if (event.repeat) return;
			spawnRipple();
		}
	}

	node.addEventListener('pointerdown', onPointerDown);
	node.addEventListener('keydown', onKeyDown);

	return {
		update(newOptions) {
			options = newOptions ?? {};
		},
		destroy() {
			node.removeEventListener('pointerdown', onPointerDown);
			node.removeEventListener('keydown', onKeyDown);
		}
	};
};
