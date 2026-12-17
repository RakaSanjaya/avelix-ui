import { getContext, setContext } from 'svelte';

export interface FormContextValue {
	readonly validationErrors?: Record<string, string | string[]>;
}

const FORM_CTX = Symbol('avelix-form');

export function setFormContext(value: FormContextValue) {
	setContext(FORM_CTX, value);
}

export function getFormContext(): FormContextValue | undefined {
	return getContext<FormContextValue | undefined>(FORM_CTX);
}
