import { getContext, setContext } from 'svelte';

export interface TabItemMeta {
	key: string;
	title: string | import('svelte').Snippet;
	disabled?: boolean;
}

export interface TabsContextValue {
	readonly activeKey: string;
	readonly variant: 'solid' | 'bordered' | 'light' | 'underlined';
	readonly fullWidth: boolean;
	readonly isVertical: boolean;
	readonly slots: ReturnType<typeof import('./tabs.variants.js').tabsVariants>;
	readonly classNames?: Partial<Record<'base' | 'tabList' | 'tab' | 'tabContent' | 'cursor' | 'panel', string>>;
	readonly destroyInactiveTabPanel: boolean;
}

const TABS_CTX = Symbol('avelix-tabs');

export function setTabsContext(value: TabsContextValue) {
	setContext(TABS_CTX, value);
}

export function getTabsContext(): TabsContextValue | undefined {
	return getContext<TabsContextValue | undefined>(TABS_CTX);
}
