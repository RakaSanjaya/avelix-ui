import { getContext, setContext } from 'svelte';
import type { AvelixUIColor, AvelixUISize } from '../../types/shared.js';

export interface RadioGroupContextValue {
	readonly color?: AvelixUIColor;
	readonly size?: AvelixUISize;
	readonly isDisabled?: boolean;
	readonly isInvalid?: boolean;
}

const RADIO_GROUP_CTX = Symbol('avelix-radio-group');

export function setRadioGroupContext(value: RadioGroupContextValue) {
	setContext(RADIO_GROUP_CTX, value);
}

export function getRadioGroupContext(): RadioGroupContextValue | undefined {
	return getContext<RadioGroupContextValue | undefined>(RADIO_GROUP_CTX);
}
