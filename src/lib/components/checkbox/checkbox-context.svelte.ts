import { getContext, setContext } from 'svelte';
import type { AvelixUIColor, AvelixUIRadius, AvelixUISize } from '../../types/shared.js';

export interface CheckboxGroupContextValue {
	readonly color?: AvelixUIColor;
	readonly size?: AvelixUISize;
	readonly radius?: AvelixUIRadius;
	readonly isDisabled?: boolean;
	readonly isInvalid?: boolean;
	readonly lineThrough?: boolean;
}

const CHECKBOX_GROUP_CTX = Symbol('avelix-checkbox-group');

export function setCheckboxGroupContext(value: CheckboxGroupContextValue) {
	setContext(CHECKBOX_GROUP_CTX, value);
}

export function getCheckboxGroupContext(): CheckboxGroupContextValue | undefined {
	return getContext<CheckboxGroupContextValue | undefined>(CHECKBOX_GROUP_CTX);
}
