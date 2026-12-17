import { getContext, setContext } from 'svelte';
import type { AvelixUIColor, AvelixUIRadius } from '../../types/shared.js';

const SIDEBAR_CTX = Symbol('avelix-sidebar');

export interface SidebarContextValue {
	readonly isCollapsed: boolean;
	readonly activeKey: string;
	readonly color: AvelixUIColor;
	readonly radius: AvelixUIRadius;
	selectKey: (key: string) => void;
}

export function setSidebarContext(value: SidebarContextValue) {
	setContext(SIDEBAR_CTX, value);
}

export function getSidebarContext(): SidebarContextValue | undefined {
	return getContext<SidebarContextValue | undefined>(SIDEBAR_CTX);
}
