import { getContext, setContext } from 'svelte';

export interface NavbarContextValue {
	readonly isMenuOpen: boolean;
	readonly toggleMenu: () => void;
	readonly setMenuOpen: (open: boolean) => void;
	readonly height: string;
}

const NAVBAR_CTX = Symbol('avelix-navbar');

export function setNavbarContext(value: NavbarContextValue) {
	setContext(NAVBAR_CTX, value);
}

export function getNavbarContext(): NavbarContextValue | undefined {
	return getContext<NavbarContextValue | undefined>(NAVBAR_CTX);
}
