import { getContext, setContext } from 'svelte';
import type { AvelixUIColor, AvelixUIRadius, AvelixUISize, AvelixUIVariant } from '../../types/shared.js';

export interface ButtonGroupContextValue {
	readonly size?: AvelixUISize;
	readonly color?: AvelixUIColor;
	readonly variant?: AvelixUIVariant;
	readonly radius?: AvelixUIRadius;
	readonly isDisabled?: boolean;
	readonly fullWidth?: boolean;
	readonly disableAnimation?: boolean;
	readonly disableRipple?: boolean;
}

const BUTTON_GROUP_CTX = Symbol('avelix-button-group');

export function setButtonGroupContext(value: ButtonGroupContextValue) {
	setContext(BUTTON_GROUP_CTX, value);
}

export function getButtonGroupContext(): ButtonGroupContextValue | undefined {
	return getContext<ButtonGroupContextValue | undefined>(BUTTON_GROUP_CTX);
}
