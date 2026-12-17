import { getContext, setContext } from 'svelte';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export type FontPresetId =
	| 'inter'
	| 'geist'
	| 'plus-jakarta-sans'
	| 'dm-sans'
	| 'manrope';

export interface FontPreset {
	id: FontPresetId;
	label: string;
	tagline: string;
	stack: string;
}

export const FONT_PRESETS: FontPreset[] = [
	{
		id: 'inter',
		label: 'Inter',
		tagline: 'Default · Crisp geometric UI',
		stack: "'Inter', ui-sans-serif, system-ui, sans-serif"
	},
	{
		id: 'geist',
		label: 'Geist',
		tagline: 'Minimal · Developer precision',
		stack: "'Geist', ui-sans-serif, system-ui, sans-serif"
	},
	{
		id: 'plus-jakarta-sans',
		label: 'Plus Jakarta Sans',
		tagline: 'Modern · Friendly geometric',
		stack: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif"
	},
	{
		id: 'dm-sans',
		label: 'DM Sans',
		tagline: 'Clean · Editorial clarity',
		stack: "'DM Sans', ui-sans-serif, system-ui, sans-serif"
	},
	{
		id: 'manrope',
		label: 'Manrope',
		tagline: 'Sharp · Contemporary SaaS',
		stack: "'Manrope', ui-sans-serif, system-ui, sans-serif"
	}
];

export interface ThemeOptions {
	defaultTheme?: ThemeMode;
	defaultFont?: FontPresetId;
	storageKey?: string;
	fontStorageKey?: string;
	attribute?: 'class' | 'data-theme';
	disableTransitionOnChange?: boolean;
}

const THEME_CTX = Symbol('avelix-theme');

export function getThemeInitScript(
	storageKey = 'avelix-theme',
	defaultTheme: ThemeMode = 'system'
): string {
	return `(function(){try{var k=${JSON.stringify(storageKey)};var d=${JSON.stringify(defaultTheme)};var s=localStorage.getItem(k)||d;var r=s==='system'?(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):s;var el=document.documentElement;el.classList.remove('light','dark');el.classList.add(r);el.setAttribute('data-theme',r);el.style.colorScheme=r;}catch(e){}})();`;
}

export class ThemeController {
	mode = $state<ThemeMode>('system');
	resolved = $state<ResolvedTheme>('light');
	font = $state<FontPresetId>('inter');
	#storageKey: string;
	#fontStorageKey: string;
	#attribute: 'class' | 'data-theme';
	#disableTransitionOnChange: boolean;

	constructor(options: ThemeOptions = {}) {
		this.#storageKey = options.storageKey ?? 'avelix-theme';
		this.#fontStorageKey = options.fontStorageKey ?? 'avelix-font';
		this.#attribute = options.attribute ?? 'class';
		this.#disableTransitionOnChange = options.disableTransitionOnChange ?? true;
		this.mode = options.defaultTheme ?? 'system';
		this.font = options.defaultFont ?? 'inter';

		if (typeof window !== 'undefined') {
			const saved = window.localStorage.getItem(this.#storageKey) as ThemeMode | null;
			if (saved === 'light' || saved === 'dark' || saved === 'system') {
				this.mode = saved;
			}
			const savedFont = window.localStorage.getItem(this.#fontStorageKey) as FontPresetId | null;
			if (savedFont && FONT_PRESETS.some((p) => p.id === savedFont)) {
				this.font = savedFont;
			}
			this.#syncResolved();
			this.#applyFontToDocument(this.font);
		}
	}

	#getSystemTheme(): ResolvedTheme {
		if (typeof window === 'undefined') return 'light';
		return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
	}

	#syncResolved(): void {
		const next: ResolvedTheme = this.mode === 'system' ? this.#getSystemTheme() : this.mode;
		this.resolved = next;
		this.#applyToDocument(next);
	}

	#applyToDocument(theme: ResolvedTheme): void {
		if (typeof document === 'undefined') return;
		const root = document.documentElement;
		let cleanupStyle: HTMLStyleElement | undefined;

		if (this.#disableTransitionOnChange) {
			cleanupStyle = document.createElement('style');
			cleanupStyle.appendChild(
				document.createTextNode(
					'*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}'
				)
			);
			document.head.appendChild(cleanupStyle);
		}

		root.classList.remove('light', 'dark');
		if (this.#attribute === 'class') {
			root.classList.add(theme);
		}
		root.setAttribute('data-theme', theme);
		root.style.colorScheme = theme;

		if (cleanupStyle) {
			void window.getComputedStyle(cleanupStyle).opacity;
			requestAnimationFrame(() => cleanupStyle?.remove());
		}
	}

	#applyFontToDocument(presetId: FontPresetId): void {
		if (typeof document === 'undefined') return;
		const preset = FONT_PRESETS.find((p) => p.id === presetId) ?? FONT_PRESETS[0];
		document.documentElement.style.setProperty('--avelix-font-sans', preset.stack);
		document.documentElement.setAttribute('data-font', preset.id);
	}

	setTheme(next: ThemeMode): void {
		this.mode = next;
		if (typeof window !== 'undefined') {
			window.localStorage.setItem(this.#storageKey, next);
		}
		this.#syncResolved();
	}

	setFont(next: FontPresetId): void {
		this.font = next;
		if (typeof window !== 'undefined') {
			window.localStorage.setItem(this.#fontStorageKey, next);
		}
		this.#applyFontToDocument(next);
	}

	toggle(): void {
		this.setTheme(this.resolved === 'dark' ? 'light' : 'dark');
	}

	bindSystemListener(): () => void {
		if (typeof window === 'undefined') return () => {};
		const mq = window.matchMedia('(prefers-color-scheme: dark)');
		const onChange = () => {
			if (this.mode === 'system') this.#syncResolved();
		};
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	}
}

export function createThemeContext(options?: ThemeOptions): ThemeController {
	const controller = new ThemeController(options);
	setContext(THEME_CTX, controller);
	return controller;
}

let fallbackController: ThemeController | undefined;

export function useTheme(): ThemeController {
	const ctx = getContext<ThemeController | undefined>(THEME_CTX);
	if (!ctx) {
		fallbackController ??= new ThemeController();
		return fallbackController;
	}
	return ctx;
}
