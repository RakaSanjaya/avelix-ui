#!/usr/bin/env node
import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
	COMPONENTS,
	ACTIONS_AND_ICONS,
	THEME_TOKENS,
	resolveComponent
} from './catalog.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const COMPONENTS_DIR = path.join(PROJECT_ROOT, 'src', 'lib', 'components');

const server = new McpServer({
	name: 'avelix-ui-mcp',
	version: '0.1.0'
});

function jsonText(data) {
	return {
		content: [{ type: 'text', text: JSON.stringify(data, null, 2) }]
	};
}

// 1. list_components
server.registerTool(
	'list_components',
	{
		title: 'List AvelixUI Svelte Components',
		description:
			'List all available AvelixUI Svelte components, optionally filtered by category or keyword. Use this first to discover available UI elements.',
		inputSchema: {
			category: z
				.string()
				.optional()
				.describe(
					'Optional category filter: Forms & Inputs, Actions & Feedback, Data Display, AI & Chat, Navigation, Overlays & Collections, Date & Time, Theme & Layout'
				),
			query: z.string().optional().describe('Optional search keyword (e.g. date, modal, table, otp)')
		}
	},
	async ({ category, query }) => {
		const catNorm = category?.trim().toLowerCase();
		const qNorm = query?.trim().toLowerCase();

		const items = COMPONENTS.filter((c) => {
			if (catNorm && !c.category.toLowerCase().includes(catNorm)) return false;
			if (!qNorm) return true;
			return (
				c.name.toLowerCase().includes(qNorm) ||
				c.slug.toLowerCase().includes(qNorm) ||
				c.whenToUse.toLowerCase().includes(qNorm) ||
				c.keywords.some((k) => k.includes(qNorm))
			);
		}).map((c) => ({
			slug: c.slug,
			name: c.name,
			exports: c.exports,
			category: c.category,
			whenToUse: c.whenToUse
		}));

		return jsonText({ total: items.length, components: items });
	}
);

// 2. recommend_component
server.registerTool(
	'recommend_component',
	{
		title: 'Recommend Best AvelixUI Component for Use Case',
		description:
			'Given a UI requirement or user-flow description, recommends the best AvelixUI Svelte component(s), explains why vs alternatives, and provides exact imports & starter Svelte 5 code.',
		inputSchema: {
			use_case: z
				.string()
				.describe(
					'Describe what UI element you need (e.g. "confirm destructive delete", "price input with stepper", "searchable country dropdown", "multi-row sortable table")'
				),
			limit: z.number().int().min(1).max(6).optional().describe('Max recommendations to return (default 3)')
		}
	},
	async ({ use_case, limit = 3 }) => {
		const tokens = use_case
			.toLowerCase()
			.split(/[^a-z0-9]+/)
			.filter((t) => t.length > 1);

		const scored = COMPONENTS.map((comp) => {
			let score = 0;
			const haystack = [
				comp.slug,
				comp.name,
				comp.category,
				comp.whenToUse,
				comp.vsAlternatives ?? '',
				...comp.keywords
			]
				.join(' ')
				.toLowerCase();

			for (const tok of tokens) {
				if (comp.slug.includes(tok) || comp.name.toLowerCase().includes(tok)) score += 6;
				if (comp.keywords.some((k) => k.includes(tok))) score += 4;
				if (haystack.includes(tok)) score += 1;
			}
			return { comp, score };
		})
			.filter((x) => x.score > 0)
			.sort((a, b) => b.score - a.score)
			.slice(0, limit);

		const recommendations = (scored.length ? scored : [{ comp: COMPONENTS[0], score: 0 }]).map(
			({ comp, score }) => ({
				slug: comp.slug,
				name: comp.name,
				score,
				category: comp.category,
				importStatement: `import { ${comp.exports.join(', ')} } from 'avelix-ui';`,
				whenToUse: comp.whenToUse,
				vsAlternatives: comp.vsAlternatives,
				example: comp.example
			})
		);

		return jsonText({ use_case, recommendations });
	}
);

// 3. get_component_docs
server.registerTool(
	'get_component_docs',
	{
		title: 'Get AvelixUI Component Documentation & Props',
		description:
			'Retrieve complete element-by-element documentation for a AvelixUI Svelte component: exports, anatomy/classNames slots, variants, bindables, snippets, props, and Svelte 5 usage example.',
		inputSchema: {
			name_or_slug: z
				.string()
				.describe('Component name, slug, or alias (e.g. "NumberInput", "number-input", "NumberField", "Modal", "Table")')
		}
	},
	async ({ name_or_slug }) => {
		const comp = resolveComponent(name_or_slug);
		if (!comp) {
			return jsonText({
				error: `Component "${name_or_slug}" not found. Call list_components to view all available components.`
			});
		}
		return jsonText({
			...comp,
			importStatement: `import { ${comp.exports.join(', ')} } from 'avelix-ui';`
		});
	}
);

// 4. get_component_source
server.registerTool(
	'get_component_source',
	{
		title: 'Read Live Component Source Files',
		description:
			'Reads the actual Svelte 5 source files and Tailwind v4 variants for a component from src/lib/components/<slug>/ so you have 100% ground-truth prop and slot details.',
		inputSchema: {
			name_or_slug: z.string().describe('Component name or slug'),
			max_files: z.number().int().min(1).max(10).optional().describe('Maximum files to read (default 4)')
		}
	},
	async ({ name_or_slug, max_files = 4 }) => {
		const comp = resolveComponent(name_or_slug);
		const folder = comp ? comp.slug : name_or_slug.toLowerCase();
		const dir = path.join(COMPONENTS_DIR, folder);

		try {
			const entries = await fs.readdir(dir);
			const files = entries
				.filter((f) => f.endsWith('.svelte') || f.endsWith('.ts'))
				.slice(0, max_files);

			const contents = {};
			for (const file of files) {
				contents[file] = await fs.readFile(path.join(dir, file), 'utf8');
			}
			return jsonText({ slug: folder, directory: `src/lib/components/${folder}`, files: contents });
		} catch {
			return jsonText({ error: `Could not read component directory for "${name_or_slug}".` });
		}
	}
);

// 5. get_theme_tokens
server.registerTool(
	'get_theme_tokens',
	{
		title: 'Get AvelixUI Light/Dark Theme Tokens & Font Presets',
		description:
			'Returns the exact AvelixUI Light and Dark CSS variables, Tailwind v4 color utility classes (bg-content1, text-default-500, border-divider, etc.), radii, shadows, and Font presets (Inter default).',
		inputSchema: {
			section: z
				.enum(['all', 'surfaces', 'colors', 'layout', 'css'])
				.optional()
				.describe('Which token group to return (default all)')
		}
	},
	async ({ section = 'all' }) => {
		if (section === 'css') {
			const lightCss = await fs.readFile(
				path.join(PROJECT_ROOT, 'src', 'lib', 'styles', 'themes', 'light.css'),
				'utf8'
			);
			const darkCss = await fs.readFile(
				path.join(PROJECT_ROOT, 'src', 'lib', 'styles', 'themes', 'dark.css'),
				'utf8'
			);
			return jsonText({ lightCss, darkCss });
		}
		if (section === 'surfaces') return jsonText(THEME_TOKENS.surfaces);
		if (section === 'colors') return jsonText(THEME_TOKENS.semanticColors);
		if (section === 'layout') return jsonText(THEME_TOKENS.layout);
		return jsonText(THEME_TOKENS);
	}
);

// 6. generate_component_snippet
server.registerTool(
	'generate_component_snippet',
	{
		title: 'Generate Svelte 5 Component Snippet',
		description:
			'Generates a clean, ready-to-paste Svelte 5 Runes snippet for a AvelixUI Svelte component with chosen variant, color, size, radius, and optional label/bindable state.',
		inputSchema: {
			component: z.string().describe('Component name or slug'),
			variant: z.string().optional().describe('Variant prop (e.g. bordered, flat, shadow, solid)'),
			color: z
				.enum(['default', 'primary', 'secondary', 'success', 'warning', 'danger'])
				.optional()
				.describe('Semantic color'),
			size: z.enum(['sm', 'md', 'lg']).optional().describe('Component size'),
			radius: z.enum(['none', 'sm', 'md', 'lg', 'full']).optional().describe('Border radius'),
			label: z.string().optional().describe('Optional label for form controls')
		}
	},
	async ({ component, variant, color, size, radius, label }) => {
		const comp = resolveComponent(component);
		if (!comp) {
			return jsonText({ error: `Unknown component "${component}".` });
		}
		const primaryExport = comp.exports[0];
		const propsList = [];
		if (label) propsList.push(`label="${label}"`);
		if (variant) propsList.push(`variant="${variant}"`);
		if (color) propsList.push(`color="${color}"`);
		if (size && comp.slug !== 'split-pane') propsList.push(`size="${size}"`);
		if (radius) propsList.push(`radius="${radius}"`);

		let stateLine = '';
		let extraImport = '';
		if (comp.slug === 'date-picker' || comp.slug === 'date-input' || comp.slug === 'calendar') {
			extraImport = `\n  import { today, getLocalTimeZone, type DateValue } from '@internationalized/date';`;
			stateLine = `\n  let value = $state<DateValue | undefined>(today(getLocalTimeZone()));`;
			propsList.push('bind:value');
		} else if (comp.slug === 'date-range-picker' || comp.slug === 'range-calendar') {
			stateLine = `\n  let value = $state<DateRangeValue>({ start: undefined, end: undefined });`;
			extraImport = `\n  import type { DateRangeValue } from 'avelix-ui';`;
			propsList.push('bind:value');
		} else if (comp.slug === 'time-input') {
			extraImport = `\n  import { Time } from '@internationalized/date';`;
			stateLine = `\n  let value = $state<Time | undefined>(new Time(10, 30));`;
			propsList.push('bind:value');
		} else if (comp.bindables?.includes('value')) {
			const init = comp.slug === 'number-input' ? '<number | undefined>(undefined)' : "('')";
			stateLine = `\n  let value = $state${init};`;
			propsList.push('bind:value');
		} else if (comp.bindables?.includes('isSelected')) {
			stateLine = `\n  let isSelected = $state(false);`;
			propsList.push('bind:isSelected');
		} else if (comp.bindables?.includes('isOpen')) {
			stateLine = `\n  let isOpen = $state(false);`;
			propsList.push('bind:isOpen');
		} else if (comp.bindables?.includes('activeStep')) {
			stateLine = `\n  let activeStep = $state(0);`;
			propsList.push('bind:activeStep');
			propsList.push(`items={[{ title: 'Account' }, { title: 'Profile' }, { title: 'Launch' }]}`);
		} else if (comp.bindables?.includes('activeKey')) {
			stateLine = `\n  let activeKey = $state('overview');`;
			propsList.push('bind:activeKey');
		} else if (comp.bindables?.includes('files')) {
			stateLine = `\n  let files = $state<File[]>([]);`;
			propsList.push('bind:files');
		} else if (comp.slug === 'split-pane') {
			stateLine = `\n  let paneSize = $state(50);`;
			propsList.push('bind:size={paneSize}');
		} else if (comp.bindables?.includes('isExpanded')) {
			stateLine = `\n  let isExpanded = $state(true);`;
			propsList.push('bind:isExpanded');
		}

		const attrs = propsList.length ? ` ${propsList.join(' ')}` : '';
		const snippet = `<script lang="ts">
  import { ${comp.exports.join(', ')} } from 'avelix-ui';${extraImport}${stateLine}
</script>

<${primaryExport}${attrs} />`;

		return jsonText({ component: comp.name, snippet, baseExample: comp.example });
	}
);

// 7. list_icons_and_actions
server.registerTool(
	'list_icons_and_actions',
	{
		title: 'List Built-in Icons and Svelte Actions',
		description: 'Lists available internal Icon names and Svelte actions (ripple, autoResize, clickOutside).',
		inputSchema: {}
	},
	async () => jsonText(ACTIONS_AND_ICONS)
);

// Resources
server.registerResource(
	'avelix-catalog',
	'avelix://catalog',
	{
		title: 'AvelixUI Svelte Component Catalog',
		description: 'Complete list of AvelixUI Svelte components, categories, props, and decision guides.',
		mimeType: 'application/json'
	},
	async (uri) => ({
		contents: [{ uri: uri.href, text: JSON.stringify(COMPONENTS, null, 2) }]
	})
);

server.registerResource(
	'avelix-tokens',
	'avelix://tokens',
	{
		title: 'AvelixUI Light & Dark Theme Tokens',
		description: 'Complete CSS variables, surfaces, colors, radii, shadows, and typography presets.',
		mimeType: 'application/json'
	},
	async (uri) => ({
		contents: [{ uri: uri.href, text: JSON.stringify(THEME_TOKENS, null, 2) }]
	})
);

server.registerResource(
	'avelix-component',
	new ResourceTemplate('avelix://component/{slug}', {
		list: async () => ({
			resources: COMPONENTS.map((c) => ({
				uri: `avelix://component/${c.slug}`,
				name: c.name,
				description: c.whenToUse
			}))
		})
	}),
	{
		title: 'AvelixUI Component Spec',
		description: 'Detailed docs for a specific AvelixUI Svelte component.',
		mimeType: 'application/json'
	},
	async (uri, { slug }) => {
		const comp = resolveComponent(Array.isArray(slug) ? slug[0] : slug);
		return {
			contents: [
				{
					uri: uri.href,
					text: JSON.stringify(comp ?? { error: 'Not found' }, null, 2)
				}
			]
		};
	}
);

// Prompts
server.registerPrompt(
	'build-ui-with-avelix-ui',
	{
		title: 'Build UI Screen with AvelixUI Svelte',
		description: 'Guides the AI agent to select the exact AvelixUI Svelte components and Light/Dark theme tokens for a screen.',
		argsSchema: {
			feature: z.string().describe('Screen or feature to build (e.g. "User management table with edit modal")')
		}
	},
	({ feature }) => ({
		messages: [
			{
				role: 'user',
				content: {
					type: 'text',
					text: `Build "${feature}" using avelix-ui (Svelte 5 Runes + Tailwind CSS v4). First call recommend_component and get_component_docs via avelix-ui-mcp to verify exact component exports, variants, and bindable props. Use semantic Light/Dark classes (bg-background, bg-content1, text-foreground, text-default-500, border-divider/60) and never hardcode hex colors.`
				}
			}
		]
	})
);

async function main() {
	const transport = new StdioServerTransport();
	await server.connect(transport);
}

main().catch((err) => {
	console.error('avelix-ui-mcp fatal error:', err);
	process.exit(1);
});
