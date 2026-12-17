import TabsRoot from './Tabs.svelte';
import Tab from './Tab.svelte';
import TabList from './TabList.svelte';
import TabPanel from './TabPanel.svelte';

export const Tabs = Object.assign(TabsRoot, {
	List: TabList,
	Tab,
	Panel: TabPanel
});

export { Tab, TabList, TabPanel };
export type { TabDefinition } from './Tabs.svelte';
export { tabsVariants, type TabsVariantProps, type TabsSlots } from './tabs.variants.js';
