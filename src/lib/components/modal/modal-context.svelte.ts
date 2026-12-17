import { getContext, setContext } from 'svelte';
import type { SlotsToClasses } from '../../types/shared.js';
import type { ModalSlots } from './modal.variants.js';

export interface ModalContextValue {
	readonly slots: ReturnType<typeof import('./modal.variants.js').modalVariants>;
	readonly classNames?: SlotsToClasses<ModalSlots>;
	readonly isDismissable: boolean;
	readonly isKeyboardDismissDisabled: boolean;
	readonly hideCloseButton: boolean;
	readonly close: () => void;
}

const MODAL_CTX = Symbol('avelix-modal');

export function setModalContext(value: ModalContextValue) {
	setContext(MODAL_CTX, value);
}

export function getModalContext(): ModalContextValue | undefined {
	return getContext<ModalContextValue | undefined>(MODAL_CTX);
}
