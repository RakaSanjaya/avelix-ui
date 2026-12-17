<script lang="ts">
	import {
		Button,
		Chip,
		Code,
		Snippet,
		Surface,
		Divider,
		NumberInput,
		useTheme
	} from '#lib';
	import { COMPONENT_DOCS } from '#lib/docs/registry.js';
	import PreviewBlock from './PreviewBlock.svelte';

	const theme = useTheme();
	let sampleWidth = $state<number | undefined>(1024);

	const tokenSwatches = [
		{ name: 'background', cls: 'bg-background border border-divider', text: 'text-foreground' },
		{ name: 'content1', cls: 'bg-content1 border border-divider', text: 'text-foreground' },
		{ name: 'content2', cls: 'bg-content2', text: 'text-foreground' },
		{ name: 'content3', cls: 'bg-content3', text: 'text-foreground' },
		{ name: 'primary', cls: 'bg-primary', text: 'text-primary-foreground' },
		{ name: 'secondary', cls: 'bg-secondary', text: 'text-secondary-foreground' },
		{ name: 'success', cls: 'bg-success', text: 'text-success-foreground' },
		{ name: 'warning', cls: 'bg-warning', text: 'text-warning-foreground' },
		{ name: 'danger', cls: 'bg-danger', text: 'text-danger-foreground' }
	];

	const featuredSlugs = ['number-input', 'chat', 'button', 'input', 'select', 'modal', 'table', 'profile-card', 'stat-card', 'area-chart', 'donut-chart', 'date-picker', 'tabs'];
	const featured = COMPONENT_DOCS.filter((c) => featuredSlugs.includes(c.slug));
</script>

<div class="flex">
	<main class="flex-1 min-w-0 px-6 sm:px-10 py-8 max-w-4xl space-y-10">
		<!-- Hero -->
		<section id="overview" class="space-y-4">
			<div class="flex flex-wrap items-center gap-2">
				<Chip size="sm" variant="flat" color="primary">Svelte 5 Runes</Chip>
				<Chip size="sm" variant="flat" color="secondary">Tailwind CSS v4</Chip>
				<Chip size="sm" variant="dot" color="success">Light & Dark Theme 100% AvelixUI</Chip>
			</div>

			<h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
				AvelixUI Components for Svelte
			</h1>
			<p class="text-medium text-default-500 leading-relaxed max-w-2xl">
				Beautiful, accessible, element-complete Svelte 5 components powered by Bits UI and Tailwind CSS v4 CSS-first design tokens. Browse every element from the left sidebar or test props live like Scalar/AvelixUI Docs.
			</p>

			<div class="flex flex-wrap items-center gap-3 pt-1">
				<Button href="/docs/components/number-input" color="primary" variant="shadow">
					Explore NumberInput
				</Button>
				<Button href="/dashboard" variant="bordered">
					Open Dashboard Demo
				</Button>
				<Button
					variant="bordered"
					onclick={() => theme.toggle()}
				>
					Switch to {theme.resolved === 'dark' ? 'Light' : 'Dark'} Theme
				</Button>
			</div>
		</section>

		<Divider />

		<!-- Quick Installation -->
		<section id="installation" class="space-y-4">
			<h2 class="text-xl font-semibold text-foreground">Installation</h2>
			<p class="text-small text-default-500">
				Install the library and import the CSS-first AvelixUI theme stylesheet in your global CSS.
			</p>
			<div class="space-y-3">
				<Snippet symbol="pnpm" variant="bordered" fullWidth>add avelix-ui</Snippet>
				<div class="rounded-medium border border-divider/60 bg-default-50 dark:bg-[#0b0b0e] p-4">
					<pre class="text-tiny sm:text-small font-mono text-foreground overflow-x-auto"><code>@import 'tailwindcss';
@import 'avelix-ui/styles.css';</code></pre>
				</div>
			</div>
		</section>

		<!-- Featured Interactive Preview (AvelixUI NumberInput style) -->
		<section id="featured-preview" class="space-y-4">
			<div class="flex items-center justify-between">
				<h2 class="text-xl font-semibold text-foreground">Interactive Component Preview</h2>
				<a href="/docs/components/number-input" class="text-tiny text-primary hover:underline">
					Open full NumberInput docs →
				</a>
			</div>

			<PreviewBlock
				title="NumberInput — Bordered + Intl Stepper"
				code={`<NumberInput
  label="Width"
  bind:value={width}
  minValue={0}
  maxValue={4096}
  step={16}
  variant="bordered"
  color="primary"
/>`}
			>
				<div class="w-full max-w-xs">
					<NumberInput
						label="Width"
						bind:value={sampleWidth}
						minValue={0}
						maxValue={4096}
						step={16}
						variant="bordered"
						color="primary"
						description="Use arrow keys or stepper buttons."
					/>
				</div>
			</PreviewBlock>
		</section>

		<!-- Live Light & Dark Theme Tokens -->
		<section id="theme-tokens" class="space-y-4">
			<div class="flex items-center justify-between">
				<div>
					<h2 class="text-xl font-semibold text-foreground">AvelixUI Light & Dark Theme Tokens</h2>
					<p class="text-small text-default-500">
						Active mode: <Code color="primary">{theme.resolved}</Code> — inverted 50–900 scales & layered surfaces.
					</p>
				</div>
			</div>

			<div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
				{#each tokenSwatches as sw}
					<div class={`rounded-medium p-3.5 flex flex-col justify-between h-20 ${sw.cls} ${sw.text}`}>
						<span class="text-tiny font-mono font-semibold">{sw.name}</span>
						<span class="text-[11px] opacity-75">bg-{sw.name}</span>
					</div>
				{/each}
			</div>
		</section>

		<!-- Component Directory Cards -->
		<section id="components" class="space-y-4">
			<h2 class="text-xl font-semibold text-foreground">Popular Components ({COMPONENT_DOCS.length} Total)</h2>
			<div class="grid sm:grid-cols-2 gap-3">
				{#each featured as comp}
					<a href={`/docs/components/${comp.slug}`} class="no-underline group">
						<Surface class="p-4 h-full border border-divider/50 hover:border-primary/60 transition-colors">
							<div class="flex items-center justify-between mb-1.5">
								<span class="font-semibold text-small text-foreground group-hover:text-primary transition-colors">
									{comp.name}
								</span>
								<Chip size="sm" variant="flat" color="default">
									{comp.category}
								</Chip>
							</div>
							<p class="text-tiny text-default-500 line-clamp-2">{comp.description}</p>
						</Surface>
					</a>
				{/each}
			</div>
		</section>
	</main>

	<!-- Right TOC Rail ("On This Page") -->
	<aside class="hidden xl:block w-52 shrink-0 py-8 pe-6">
		<div class="sticky top-22 space-y-2.5 text-tiny">
			<div class="font-semibold text-foreground">On this page</div>
			<ul class="space-y-1.5 border-s border-divider/60 ps-3 text-default-500">
				<li><a href="#overview" class="hover:text-foreground transition-colors">Overview</a></li>
				<li><a href="#installation" class="hover:text-foreground transition-colors">Installation</a></li>
				<li><a href="#featured-preview" class="hover:text-foreground transition-colors">Interactive Preview</a></li>
				<li><a href="#theme-tokens" class="hover:text-foreground transition-colors">Light & Dark Tokens</a></li>
				<li><a href="#components" class="hover:text-foreground transition-colors">Popular Components</a></li>
			</ul>
		</div>
	</aside>
</div>
