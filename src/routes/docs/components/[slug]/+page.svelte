<script lang="ts">
	import { page } from '$app/state';
	import {
		Breadcrumbs,
		Chip,
		Code,
		Divider,
		Snippet,
		Surface,
		Switch,
		cn,
		type AvelixUIColor,
		type AvelixUIRadius,
		type AvelixUISize
	} from '#lib';
	import { COMPONENT_DOCS, getDocBySlug } from '#lib/docs/registry.js';
	import PreviewBlock from '../../../PreviewBlock.svelte';
	import ComponentDemo from './ComponentDemo.svelte';

	const docIndex = $derived(COMPONENT_DOCS.findIndex((c) => c.slug === page.params.slug));
	const doc = $derived(getDocBySlug(page.params.slug ?? ''));
	const prevDoc = $derived(docIndex > 0 ? COMPONENT_DOCS[docIndex - 1] : undefined);
	const nextDoc = $derived(
		docIndex >= 0 && docIndex < COMPONENT_DOCS.length - 1 ? COMPONENT_DOCS[docIndex + 1] : undefined
	);

	let variant = $state('flat');
	let color = $state<AvelixUIColor>('primary');
	let size = $state<AvelixUISize>('md');
	let radius = $state<AvelixUIRadius>('md');
	let isDisabled = $state(false);
	let isLoading = $state(false);
	let isInvalid = $state(false);
	let isClearable = $state(true);
	let isRequired = $state(false);

	$effect(() => {
		const defaults = doc?.playground?.variants?.[0];
		variant = defaults ?? 'flat';
		color = 'primary';
		size = 'md';
		radius = 'md';
		isDisabled = false;
		isLoading = false;
		isInvalid = false;
		isClearable = true;
		isRequired = false;
	});

	const liveCode = $derived.by(() => {
		if (!doc) return '';
		const props: string[] = [];
		if (doc.playground?.variants) props.push(`variant="${variant}"`);
		if (doc.playground?.colors) props.push(`color="${color}"`);
		if (doc.playground?.sizes) props.push(`size="${size}"`);
		if (doc.playground?.radii) props.push(`radius="${radius}"`);
		if (isDisabled) props.push('isDisabled');
		if (isLoading) props.push('isLoading');
		if (isInvalid) props.push('isInvalid');
		if (doc.playground?.states?.includes('isRequired') && isRequired) props.push('isRequired');
		const propLine = props.length ? `\n  ${props.join('\n  ')}\n` : ' ';
		return `import { ${doc.name.split(' ')[0]} } from "avelix-ui";\n\n<${doc.name.split(' ')[0]}${propLine}/>`;
	});
</script>

{#if !doc}
	<div class="p-10 text-center space-y-3">
		<h1 class="text-2xl font-bold">Component Not Found</h1>
		<a href="/" class="text-primary hover:underline text-small">Back to Overview</a>
	</div>
{:else}
	<div class="flex">
		<main class="flex-1 min-w-0 px-6 sm:px-10 py-8 max-w-4xl space-y-10">
			<!-- Header & Breadcrumb -->
			<section id="overview" class="space-y-4">
				<Breadcrumbs size="sm">
					<Breadcrumbs.Item href="/">Docs</Breadcrumbs.Item>
					<Breadcrumbs.Item>{doc.category}</Breadcrumbs.Item>
					<Breadcrumbs.Item isCurrent>{doc.name}</Breadcrumbs.Item>
				</Breadcrumbs>

				<div class="flex flex-wrap items-center gap-3">
					<h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
						{doc.name}
					</h1>
					<Chip size="sm" variant="flat" color="primary">{doc.category}</Chip>
				</div>

				<p class="text-medium text-default-500 leading-relaxed max-w-2xl">
					{doc.description}
				</p>

				<Snippet symbol="import" variant="flat" size="sm" class="max-w-full overflow-x-auto">
					{`{ ${doc.name.split(' ')[0]} } from "avelix-ui";`}
				</Snippet>
			</section>

			<!-- Usage Preview/Code -->
			<section id="usage" class="space-y-4">
				<h2 class="text-xl font-semibold text-foreground">Usage</h2>
				<PreviewBlock title={doc.name} code={doc.usageCode}>
					<ComponentDemo slug={doc.slug} />
				</PreviewBlock>
			</section>

			<!-- Scalar-style Interactive Props Playground -->
			{#if doc.playground}
				<section id="playground" class="space-y-4">
					<div class="flex items-center justify-between">
						<div>
							<h2 class="text-xl font-semibold text-foreground">Interactive Playground</h2>
							<p class="text-small text-default-500">
								Configure props live like Scalar API reference and copy the generated Svelte 5 code.
							</p>
						</div>
					</div>

					<div class="grid lg:grid-cols-[1fr_280px] gap-4 items-start">
						<PreviewBlock title="Live Output" code={liveCode}>
							<ComponentDemo
								slug={doc.slug}
								{variant}
								{color}
								{size}
								{radius}
								{isDisabled}
								{isLoading}
								{isInvalid}
								{isClearable}
								{isRequired}
							/>
						</PreviewBlock>

						<Surface class="p-4 border border-divider/60 space-y-4">
							<div class="text-tiny font-semibold uppercase tracking-wider text-default-400">
								Controls
							</div>

							{#if doc.playground.variants}
								<div class="space-y-1.5">
									<span class="text-tiny font-medium text-default-600 block">variant</span>
									<div class="flex flex-wrap gap-1.5">
										{#each doc.playground.variants as v}
											<button
												type="button"
												onclick={() => (variant = v)}
												class={cn(
													'px-2 py-1 rounded-small text-tiny cursor-pointer transition-colors border',
													variant === v
														? 'bg-primary text-primary-foreground border-primary'
														: 'bg-default-100 text-default-600 border-transparent hover:bg-default-200'
												)}
											>
												{v}
											</button>
										{/each}
									</div>
								</div>
							{/if}

							{#if doc.playground.colors}
								<div class="space-y-1.5">
									<span class="text-tiny font-medium text-default-600 block">color</span>
									<div class="flex flex-wrap gap-1.5">
										{#each ['default', 'primary', 'secondary', 'success', 'warning', 'danger'] as c}
											<button
												type="button"
												onclick={() => (color = c as AvelixUIColor)}
												class={cn(
													'px-2 py-1 rounded-small text-tiny cursor-pointer transition-colors border',
													color === c
														? 'bg-primary text-primary-foreground border-primary'
														: 'bg-default-100 text-default-600 border-transparent hover:bg-default-200'
												)}
											>
												{c}
											</button>
										{/each}
									</div>
								</div>
							{/if}

							{#if doc.playground.sizes}
								<div class="space-y-1.5">
									<span class="text-tiny font-medium text-default-600 block">size</span>
									<div class="flex gap-1.5">
										{#each ['sm', 'md', 'lg'] as s}
											<button
												type="button"
												onclick={() => (size = s as AvelixUISize)}
												class={cn(
													'px-2.5 py-1 rounded-small text-tiny cursor-pointer transition-colors',
													size === s
														? 'bg-primary text-primary-foreground'
														: 'bg-default-100 text-default-600 hover:bg-default-200'
												)}
											>
												{s}
											</button>
										{/each}
									</div>
								</div>
							{/if}

							{#if doc.playground.radii}
								<div class="space-y-1.5">
									<span class="text-tiny font-medium text-default-600 block">radius</span>
									<div class="flex flex-wrap gap-1.5">
										{#each doc.playground.radii as r}
											<button
												type="button"
												onclick={() => (radius = r as AvelixUIRadius)}
												class={cn(
													'px-2 py-1 rounded-small text-tiny cursor-pointer transition-colors',
													radius === r
														? 'bg-primary text-primary-foreground'
														: 'bg-default-100 text-default-600 hover:bg-default-200'
												)}
											>
												{r}
											</button>
										{/each}
									</div>
								</div>
							{/if}

							{#if doc.playground.states}
								<Divider />
								<div class="space-y-2.5">
									{#if doc.playground.states.includes('isDisabled')}
										<Switch size="sm" bind:isSelected={isDisabled}>isDisabled</Switch>
									{/if}
									{#if doc.playground.states.includes('isLoading')}
										<Switch size="sm" bind:isSelected={isLoading}>isLoading</Switch>
									{/if}
									{#if doc.playground.states.includes('isInvalid')}
										<Switch size="sm" color="danger" bind:isSelected={isInvalid}>isInvalid</Switch>
									{/if}
									{#if doc.playground.states.includes('isClearable')}
										<Switch size="sm" bind:isSelected={isClearable}>isClearable</Switch>
									{/if}
									{#if doc.playground.states.includes('isRequired')}
										<Switch size="sm" bind:isSelected={isRequired}>isRequired</Switch>
									{/if}
								</div>
							{/if}
						</Surface>
					</div>
				</section>
			{/if}

			<!-- Anatomy & Slots -->
			<section id="anatomy" class="space-y-4">
				<h2 class="text-xl font-semibold text-foreground">Anatomy & Slots</h2>
				<div class="grid sm:grid-cols-2 gap-4">
					<Surface class="p-4 border border-divider/60 space-y-2">
						<div class="text-tiny font-semibold uppercase tracking-wider text-default-400">
							Element Structure
						</div>
						<ul class="space-y-1 text-small font-mono text-default-600">
							{#each doc.anatomy as part}
								<li class="flex items-center gap-2">
									<span class="size-1.5 rounded-full bg-primary"></span>
									<span>{part}</span>
								</li>
							{/each}
						</ul>
					</Surface>

					<Surface class="p-4 border border-divider/60 space-y-2">
						<div class="text-tiny font-semibold uppercase tracking-wider text-default-400">
							classNames Slots
						</div>
						{#if doc.slots.length === 0}
							<p class="text-tiny text-default-400">Single root slot (<Code>class</Code>).</p>
						{:else}
							<div class="flex flex-wrap gap-1.5">
								{#each doc.slots as slotName}
									<Code color="secondary">{slotName}</Code>
								{/each}
							</div>
						{/if}
					</Surface>
				</div>
			</section>

			<!-- API / Props Reference Table (Consistent AvelixUI + Scalar Table) -->
			<section id="api" class="space-y-4">
				<h2 class="text-xl font-semibold text-foreground">API Reference</h2>
				<div class="rounded-large border border-divider/60 overflow-x-auto bg-content1">
					<table class="w-full text-start border-collapse">
						<thead class="bg-content2/70 border-b border-divider/60">
							<tr>
								<th class="py-2.5 px-4 text-start text-[11px] font-semibold uppercase tracking-wider text-default-500">Prop</th>
								<th class="py-2.5 px-4 text-start text-[11px] font-semibold uppercase tracking-wider text-default-500">Type</th>
								<th class="py-2.5 px-4 text-start text-[11px] font-semibold uppercase tracking-wider text-default-500">Default</th>
								<th class="py-2.5 px-4 text-start text-[11px] font-semibold uppercase tracking-wider text-default-500">Description</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-divider/50 text-small">
							{#each doc.props as prop}
								<tr class="hover:bg-default-50/80 dark:hover:bg-content2/40 transition-colors">
									<td class="py-3 px-4 align-middle whitespace-nowrap">
										<Code color="primary" size="sm">{prop.name}</Code>
									</td>
									<td class="py-3 px-4 align-middle font-mono text-tiny text-secondary">
										{prop.type}
									</td>
									<td class="py-3 px-4 align-middle whitespace-nowrap">
										<Code color="default" size="sm">{prop.default ?? '-'}</Code>
									</td>
									<td class="py-3 px-4 align-middle text-tiny text-default-600 leading-relaxed">
										{prop.description}
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</section>

			<Divider />

			<!-- Prev / Next Navigation -->
			<nav class="flex items-center justify-between gap-4 pt-2">
				{#if prevDoc}
					<a
						href={`/docs/components/${prevDoc.slug}`}
						class="px-4 py-3 rounded-medium border border-divider/60 hover:border-primary/60 bg-content1 no-underline transition-colors"
					>
						<div class="text-[11px] text-default-400">← Previous</div>
						<div class="text-small font-semibold text-foreground">{prevDoc.name}</div>
					</a>
				{:else}
					<div></div>
				{/if}

				{#if nextDoc}
					<a
						href={`/docs/components/${nextDoc.slug}`}
						class="px-4 py-3 rounded-medium border border-divider/60 hover:border-primary/60 bg-content1 text-end no-underline transition-colors"
					>
						<div class="text-[11px] text-default-400">Next →</div>
						<div class="text-small font-semibold text-foreground">{nextDoc.name}</div>
					</a>
				{/if}
			</nav>
		</main>

		<!-- Right TOC Rail ("On This Page") -->
		<aside class="hidden xl:block w-52 shrink-0 py-8 pe-6">
			<div class="sticky top-22 space-y-2.5 text-tiny">
				<div class="font-semibold text-foreground">On this page</div>
				<ul class="space-y-1.5 border-s border-divider/60 ps-3 text-default-500">
					<li><a href="#overview" class="hover:text-foreground transition-colors">Overview</a></li>
					<li><a href="#usage" class="hover:text-foreground transition-colors">Usage</a></li>
					{#if doc.playground}
						<li><a href="#playground" class="hover:text-foreground transition-colors">Interactive Playground</a></li>
					{/if}
					<li><a href="#anatomy" class="hover:text-foreground transition-colors">Anatomy & Slots</a></li>
					<li><a href="#api" class="hover:text-foreground transition-colors">API Reference</a></li>
				</ul>
			</div>
		</aside>
	</div>
{/if}
