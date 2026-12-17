export interface CommandItem {
	id: string;
	label: string;
	description?: string;
	group?: string;
	keywords?: string[];
	shortcut?: string[];
	isDisabled?: boolean;
	onSelect?: () => void;
}

export { default as CommandPalette } from './CommandPalette.svelte';
export {
	commandPaletteVariants,
	type CommandPaletteVariantProps,
	type CommandPaletteSlots
} from './command-palette.variants.js';
