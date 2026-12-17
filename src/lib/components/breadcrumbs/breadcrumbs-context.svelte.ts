import { getContext, setContext } from 'svelte';
import type { AvelixUIColor, AvelixUISize } from '../../types/shared.js';

export interface BreadcrumbsContextValue {
	readonly size: AvelixUISize;
	readonly color: AvelixUIColor | 'foreground';
	readonly underline: 'none' | 'active' | 'hover' | 'always' | 'focus';
	readonly isDisabled: boolean;
	readonly separator: string;
}

const BREADCRUMBS_CTX = Symbol('avelix-breadcrumbs');

export function setBreadcrumbsContext(value: BreadcrumbsContextValue) {
	setContext(BREADCRUMBS_CTX, value);
}

export function getBreadcrumbsContext(): BreadcrumbsContextValue | undefined {
	return getContext<BreadcrumbsContextValue | undefined>(BREADCRUMBS_CTX);
}
