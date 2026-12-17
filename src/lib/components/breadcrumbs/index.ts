import BreadcrumbsRoot from './Breadcrumbs.svelte';
import BreadcrumbItem from './BreadcrumbItem.svelte';

export const Breadcrumbs = Object.assign(BreadcrumbsRoot, {
	Item: BreadcrumbItem
});

export { BreadcrumbItem };
