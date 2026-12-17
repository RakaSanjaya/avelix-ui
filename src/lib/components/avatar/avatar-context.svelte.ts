import { getContext, setContext } from 'svelte';
import type { AvelixUIColor, AvelixUIRadius, AvelixUISize } from '../../types/shared.js';

export interface AvatarGroupContextValue {
	readonly size?: AvelixUISize;
	readonly color?: AvelixUIColor;
	readonly radius?: AvelixUIRadius;
	readonly isBordered?: boolean;
	readonly isDisabled?: boolean;
	readonly isGrid?: boolean;
}

const AVATAR_GROUP_CTX = Symbol('avelix-avatar-group');

export function setAvatarGroupContext(value: AvatarGroupContextValue) {
	setContext(AVATAR_GROUP_CTX, value);
}

export function getAvatarGroupContext(): AvatarGroupContextValue | undefined {
	return getContext<AvatarGroupContextValue | undefined>(AVATAR_GROUP_CTX);
}
