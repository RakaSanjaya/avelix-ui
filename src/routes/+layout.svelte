<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import { ThemeProvider, ToastProvider, Drawer, Kbd, Chip, Navbar, cn } from '#lib';
	import DocsSidebar from './DocsSidebar.svelte';
	import CommandSearch from './CommandSearch.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import FontSelector from './FontSelector.svelte';
	import AvelixLogo from './AvelixLogo.svelte';
	import Icon from '#lib/icons/Icon.svelte';

	const { children } = $props();
	const isDashboard = $derived(page.url.pathname.startsWith('/dashboard'));

	let mobileMenuOpen = $state(false);
	let searchOpen = $state(false);
</script>

<ThemeProvider defaultTheme="system">
	<ToastProvider placement="bottom-right" />
	<CommandSearch bind:isOpen={searchOpen} />

	{#if isDashboard}
		{@render children()}
	{:else}
		<div class="min-h-screen flex flex-col bg-background text-foreground">
		<Navbar
			position="sticky"
			isBordered
			isBlurred
			maxWidth="full"
			height="3.5rem"
			class="z-40"
			classNames={{ wrapper: 'max-w-[1600px] mx-auto px-4 sm:px-6' }}
			aria-label="Docs top navigation"
		>
			<Navbar.Brand class="gap-3">
				<button
					type="button"
					aria-label="Open navigation sidebar"
					onclick={() => (mobileMenuOpen = true)}
					class="lg:hidden inline-flex size-8 items-center justify-center rounded-medium border border-divider/60 bg-content1/80 text-default-600 hover:bg-default-100 hover:text-foreground cursor-pointer transition-colors"
				>
					<svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
						<path d="M3 12h18M3 6h18M3 18h18" />
					</svg>
				</button>

				<a href="/" class="flex items-center gap-2.5 no-underline group">
					<AvelixLogo class="size-7 shrink-0 transition-transform group-hover:scale-105" />
					<span class="flex items-baseline gap-1.5">
						<span class="font-semibold tracking-tight text-foreground">AvelixUI</span>
						<span class="text-tiny text-default-400 font-normal">Svelte</span>
					</span>
				</a>

				<Chip size="sm" variant="flat" color="default" class="hidden sm:inline-flex font-mono text-[11px]">
					v0.1.0
				</Chip>
			</Navbar.Brand>

			<Navbar.Content justify="center" class="hidden md:flex">
				<nav aria-label="Workspace switcher" class="inline-flex items-center gap-0.5 rounded-medium border border-divider/60 bg-default-100/70 p-0.5">
					<a
						href="/"
						class={cn(
							'px-3 py-1 rounded-small text-tiny font-medium no-underline transition-all',
							!isDashboard
								? 'bg-content1 text-foreground shadow-xs'
								: 'text-default-500 hover:text-foreground'
						)}
					>
						Docs
					</a>
					<a
						href="/dashboard"
						class={cn(
							'px-3 py-1 rounded-small text-tiny font-medium no-underline transition-all',
							isDashboard
								? 'bg-content1 text-foreground shadow-xs'
								: 'text-default-500 hover:text-foreground'
						)}
					>
						Dashboard
					</a>
				</nav>
			</Navbar.Content>

			<Navbar.Content justify="end" class="grow-0 basis-auto gap-1.5 sm:gap-2">
				<Navbar.Item class="hidden sm:block">
					<button
						type="button"
						onclick={() => (searchOpen = true)}
						class="flex items-center justify-between gap-3 h-8 w-44 md:w-56 lg:w-64 px-2.5 rounded-medium border border-divider/60 bg-default-100/60 hover:bg-default-100 hover:border-divider text-tiny text-default-500 cursor-pointer transition-all"
					>
						<span class="flex items-center gap-2">
							<Icon name="search" class="size-3.5 text-default-400" />
							<span>Search docs...</span>
						</span>
						<Kbd keys={['command']} class="text-[10px] py-0 px-1 shadow-none bg-background/90 border border-divider/50">K</Kbd>
					</button>
				</Navbar.Item>

				<Navbar.Item class="sm:hidden">
					<button
						type="button"
						aria-label="Search docs"
						onclick={() => (searchOpen = true)}
						class="inline-flex size-8 items-center justify-center rounded-medium border border-divider/60 bg-content1/80 text-default-500 hover:bg-default-100 hover:text-foreground cursor-pointer transition-colors"
					>
						<Icon name="search" class="size-4" />
					</button>
				</Navbar.Item>

				<Navbar.Item>
					<FontSelector />
				</Navbar.Item>
				<Navbar.Item>
					<ThemeToggle />
				</Navbar.Item>
			</Navbar.Content>
		</Navbar>

		<!-- 3-Pane Docs Workspace -->
		<div class="flex-1 max-w-[1600px] w-full mx-auto flex">
			<!-- Left Scalar/AvelixUI Sidebar -->
			<div class="hidden lg:block w-64 xl:w-68 shrink-0 border-e border-divider/60 sticky top-14 h-[calc(100vh-3.5rem)] bg-background">
				<DocsSidebar />
			</div>

			<!-- Center Page Slot -->
			<div class="flex-1 min-w-0">
				{@render children()}
			</div>
		</div>
	</div>

	<!-- Mobile Sidebar Drawer -->
	<Drawer bind:isOpen={mobileMenuOpen} placement="left" size="xs" backdrop="blur">
		<Drawer.Content class="p-0">
			<Drawer.Header class="py-3 px-4 text-small">AvelixUI Svelte Menu</Drawer.Header>
			<div class="flex-1 overflow-hidden">
				<DocsSidebar onNavigate={() => (mobileMenuOpen = false)} />
			</div>
		</Drawer.Content>
	</Drawer>
	{/if}
</ThemeProvider>
