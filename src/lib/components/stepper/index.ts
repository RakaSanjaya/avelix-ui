export interface StepItem {
	id?: string;
	title: string;
	description?: string;
	status?: 'completed' | 'current' | 'upcoming' | 'error';
	isDisabled?: boolean;
}

export { default as Stepper } from './Stepper.svelte';
export {
	stepperVariants,
	type StepperVariantProps,
	type StepperSlots
} from './stepper.variants.js';
