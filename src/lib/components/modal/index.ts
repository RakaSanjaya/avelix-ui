import ModalRoot from './Modal.svelte';
import ModalContent from './ModalContent.svelte';
import ModalHeader from './ModalHeader.svelte';
import ModalBody from './ModalBody.svelte';
import ModalFooter from './ModalFooter.svelte';

export const Modal = Object.assign(ModalRoot, {
	Content: ModalContent,
	Header: ModalHeader,
	Body: ModalBody,
	Footer: ModalFooter
});

export { ModalContent, ModalHeader, ModalBody, ModalFooter };
export { modalVariants, type ModalVariantProps, type ModalSlots } from './modal.variants.js';
