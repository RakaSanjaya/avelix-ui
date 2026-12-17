import type { AvelixUIColor, AvelixUIRadius } from '../../types/shared.js';

export type ToastPlacement =
	| 'top-left'
	| 'top-center'
	| 'top-right'
	| 'bottom-left'
	| 'bottom-center'
	| 'bottom-right';

export type ToastVariant = 'solid' | 'flat' | 'bordered';

export interface ToastOptions {
	id?: string;
	title?: string;
	description?: string;
	color?: AvelixUIColor;
	variant?: ToastVariant;
	radius?: AvelixUIRadius;
	timeout?: number;
	shouldShowTimeoutProgress?: boolean;
	hideIcon?: boolean;
	hideCloseButton?: boolean;
	actionLabel?: string;
	onAction?: () => void;
	onClose?: () => void;
}

export interface ToastRecord extends Required<Pick<ToastOptions, 'id' | 'color' | 'variant' | 'radius' | 'timeout' | 'shouldShowTimeoutProgress' | 'hideIcon' | 'hideCloseButton'>> {
	title?: string;
	description?: string;
	actionLabel?: string;
	onAction?: () => void;
	createdAt: number;
	onClose?: () => void;
}

class ToastStore {
	toasts = $state<ToastRecord[]>([]);
	#counter = 0;
	#timers = new Map<string, ReturnType<typeof setTimeout>>();

	add(options: ToastOptions): string {
		const id = options.id ?? `avelix-toast-${++this.#counter}`;
		const record: ToastRecord = {
			id,
			title: options.title,
			description: options.description,
			color: options.color ?? 'default',
			variant: options.variant ?? 'flat',
			radius: options.radius ?? 'lg',
			timeout: options.timeout ?? 6000,
			shouldShowTimeoutProgress: options.shouldShowTimeoutProgress ?? false,
			hideIcon: options.hideIcon ?? false,
			hideCloseButton: options.hideCloseButton ?? false,
			actionLabel: options.actionLabel,
			onAction: options.onAction,
			createdAt: Date.now(),
			onClose: options.onClose
		};

		this.toasts = [record, ...this.toasts];

		if (record.timeout > 0 && typeof window !== 'undefined') {
			const timer = setTimeout(() => this.close(id), record.timeout);
			this.#timers.set(id, timer);
		}
		return id;
	}

	close(id: string): void {
		const timer = this.#timers.get(id);
		if (timer) {
			clearTimeout(timer);
			this.#timers.delete(id);
		}
		const target = this.toasts.find((t) => t.id === id);
		this.toasts = this.toasts.filter((t) => t.id !== id);
		target?.onClose?.();
	}

	closeAll(): void {
		for (const timer of this.#timers.values()) clearTimeout(timer);
		this.#timers.clear();
		this.toasts = [];
	}

	async promise<T>(
		promise: Promise<T>,
		msgs: {
			loading: string;
			success: string | ((data: T) => string);
			error: string | ((err: unknown) => string);
		}
	): Promise<T> {
		const id = this.add({
			title: msgs.loading,
			color: 'default',
			timeout: 0
		});
		try {
			const result = await promise;
			this.close(id);
			this.add({
				title: typeof msgs.success === 'function' ? msgs.success(result) : msgs.success,
				color: 'success'
			});
			return result;
		} catch (err) {
			this.close(id);
			this.add({
				title: typeof msgs.error === 'function' ? msgs.error(err) : msgs.error,
				color: 'danger'
			});
			throw err;
		}
	}
}

export const toastQueue = new ToastStore();

export function addToast(options: ToastOptions): string {
	return toastQueue.add(options);
}

export function closeToast(id: string): void {
	toastQueue.close(id);
}

export function closeAllToasts(): void {
	toastQueue.closeAll();
}
