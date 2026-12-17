import { describe, expect, it, beforeEach } from 'vitest';
import { cn } from '../utils/cn.js';
import { addToast, closeToast, closeAllToasts, toastQueue } from '../components/toast/toast.svelte.js';

describe('AvelixUI cn() tailwind-merge configuration', () => {
	it('preserves AvelixUI custom size/color combinations without false conflicts', () => {
		expect(cn('text-small text-white')).toBe('text-small text-white');
		expect(cn('text-small text-large')).toBe('text-large');
		expect(cn('rounded-small rounded-large')).toBe('rounded-large');
		expect(cn('shadow-small shadow-medium')).toBe('shadow-medium');
		expect(cn('bg-content1 bg-content2')).toBe('bg-content2');
	});
});

describe('ToastQueue store', () => {
	beforeEach(() => {
		closeAllToasts();
	});

	it('adds and closes toasts cleanly', () => {
		const id = addToast({ title: 'Saved', color: 'success', timeout: 0 });
		expect(toastQueue.toasts).toHaveLength(1);
		expect(toastQueue.toasts[0].id).toBe(id);

		closeToast(id);
		expect(toastQueue.toasts).toHaveLength(0);
	});
});
