<script lang="ts">
	import type { Snippet } from 'svelte';
	import {
		Avatar,
		Badge,
		Button,
		Chip,
		Dropdown,
		Drawer,
		Kbd,
		Navbar,
		Sidebar,
		User,
		addToast
	} from '#lib';
	import Icon from '#lib/icons/Icon.svelte';
	import ThemeToggle from '../ThemeToggle.svelte';
	import FontSelector from '../FontSelector.svelte';
	import AvelixLogo from '../AvelixLogo.svelte';
	import CommandSearch from '../CommandSearch.svelte';
	import MenuIcon from './MenuIcon.svelte';
	import { notifications } from './dashboard-data.js';

	let { children }: { children: Snippet } = $props();

	let sidebarCollapsed = $state(false);
	let mobileMenuOpen = $state(false);
	let commandOpen = $state(false);
	let activeKey = $state('overview');
	let readIds = $state<string[]>([]);

	const unreadCount = $derived(
		notifications.filter((item) => item.unread && !readIds.includes(item.id)).length
	);

	function markAllRead() {
		readIds = notifications.filter((item) => item.unread).map((item) => item.id);
	}

	function handleNotification(key: string) {
		readIds = readIds.includes(key) ? readIds : [...readIds, key];
		const item = notifications.find((notification) => notification.id === key);
		if (item) {
			addToast({ title: item.title, description: item.description, color: item.color, timeout: 2600 });
		}
	}

	function handleProfileAction(key: string) {
		const labels: Record<string, string> = {
			profile: 'Opening your profile',
			settings: 'Opening workspace settings',
			billing: 'Opening billing overview',
			logout: 'Sign out is disabled in this demo'
		};
		addToast({
			title: labels[key] ?? 'Action selected',
			color: key === 'logout' ? 'warning' : 'primary',
			timeout: 2200
		});
	}
</script>

<div class="min-h-screen bg-background text-foreground">
	<Navbar
		position="sticky"
		isBordered
		isBlurred
		maxWidth="full"
		height="3.5rem"
		class="z-40"
		classNames={{ wrapper: 'px-4 sm:px-6' }}
		aria-label="Dashboard top navigation"
	>
		<Navbar.Brand class="gap-3">
			<button
				type="button"
				aria-label="Open dashboard navigation"
				onclick={() => (mobileMenuOpen = true)}
				class="lg:hidden inline-flex size-8 items-center justify-center rounded-medium border border-divider/60 bg-content1/80 text-default-600 hover:bg-default-100 hover:text-foreground cursor-pointer transition-colors"
			>
				<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="size-4">
					<path d="M3 12h18M3 6h18M3 18h18" />
				</svg>
			</button>

			<a href="/dashboard" class="flex items-center gap-2.5 no-underline group">
				<AvelixLogo class="size-7 shrink-0 transition-transform group-hover:scale-105" />
				<span class="hidden sm:flex items-baseline gap-1.5">
					<span class="font-semibold tracking-tight text-foreground">AvelixUI</span>
					<span class="text-tiny text-default-400 font-normal">Console</span>
				</span>
			</a>

			<Chip size="sm" variant="flat" color="success" class="hidden sm:inline-flex font-mono text-[11px]">
				<span class="inline-flex items-center gap-1.5">
					<span class="size-1.5 rounded-full bg-success animate-pulse" aria-hidden="true"></span>
					Live
				</span>
			</Chip>
		</Navbar.Brand>

		<Navbar.Content justify="center" class="hidden md:flex">
			<nav aria-label="Workspace switcher" class="inline-flex items-center gap-0.5 rounded-medium border border-divider/60 bg-default-100/70 p-0.5">
				<a
					href="/"
					class="px-3 py-1 rounded-small text-tiny font-medium text-default-500 hover:text-foreground no-underline transition-all"
				>
					Docs
				</a>
				<a
					href="/dashboard"
					aria-current="page"
					class="px-3 py-1 rounded-small text-tiny font-medium bg-content1 text-foreground shadow-xs no-underline transition-all"
				>
					Dashboard
				</a>
			</nav>
		</Navbar.Content>

		<Navbar.Content justify="end" class="grow-0 basis-auto gap-1.5 sm:gap-2">
			<Navbar.Item class="hidden sm:block">
				<button
					type="button"
					onclick={() => (commandOpen = true)}
					class="flex h-8 w-44 md:w-52 lg:w-60 items-center justify-between gap-3 rounded-medium border border-divider/60 bg-default-100/60 px-2.5 text-tiny text-default-500 cursor-pointer transition-all hover:bg-default-100 hover:border-divider"
				>
					<span class="flex items-center gap-2">
						<Icon name="search" class="size-3.5 text-default-400" />
						<span>Search workspace...</span>
					</span>
					<Kbd keys={['command']} class="bg-background/90 border border-divider/50 px-1 py-0 text-[10px] shadow-none">K</Kbd>
				</button>
			</Navbar.Item>

			<Navbar.Item class="sm:hidden">
				<button
					type="button"
					aria-label="Open workspace search"
					onclick={() => (commandOpen = true)}
					class="inline-flex size-8 items-center justify-center rounded-medium border border-divider/60 bg-content1/80 text-default-500 cursor-pointer transition-colors hover:bg-default-100 hover:text-foreground"
				>
					<Icon name="search" class="size-4" />
				</button>
			</Navbar.Item>

			<Navbar.Item class="hidden sm:block">
				<FontSelector />
			</Navbar.Item>

			<Navbar.Item>
				<ThemeToggle />
			</Navbar.Item>

			<Navbar.Item>
				<Dropdown placement="bottom-end" onAction={handleNotification}>
					<Dropdown.Trigger
						class="relative inline-flex size-8 items-center justify-center rounded-medium border border-divider/60 bg-content1/80 text-default-500 cursor-pointer transition-colors hover:bg-default-100 hover:text-foreground"
						ariaLabel={`Notifications, ${unreadCount} unread`}
						interactive
					>
						<Badge content={unreadCount} color="danger" size="sm" isInvisible={unreadCount === 0}>
							<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="size-4">
								<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
								<path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
							</svg>
						</Badge>
					</Dropdown.Trigger>
					<Dropdown.Menu ariaLabel="Notifications" class="w-80 max-w-[calc(100vw-2rem)]">
						<div class="mb-1 flex items-center justify-between px-2.5 py-1">
							<span class="text-tiny font-semibold text-foreground">Notifications</span>
							{#if unreadCount > 0}
								<button
									type="button"
									onclick={markAllRead}
									class="text-[11px] font-medium text-primary hover:underline"
								>
									Mark all read
								</button>
							{/if}
						</div>
						{#each notifications as notification}
							<Dropdown.Item key={notification.id} description={notification.description}>
								{#snippet startContent()}
									<span
										class="size-2 rounded-full"
										style:background={`var(--avelix-${notification.color})`}
										aria-hidden="true"
									></span>
								{/snippet}
								<span class={readIds.includes(notification.id) || !notification.unread ? 'text-default-500' : 'font-medium text-foreground'}>
									{notification.title}
								</span>
							</Dropdown.Item>
						{/each}
					</Dropdown.Menu>
				</Dropdown>
			</Navbar.Item>

			<span class="mx-0.5 hidden h-5 w-px bg-divider/60 sm:block" aria-hidden="true"></span>

			<Navbar.Item>
				<Dropdown placement="bottom-end" onAction={handleProfileAction}>
					<Dropdown.Trigger
						class="inline-flex h-8 items-center gap-2 rounded-full border border-divider/60 bg-content1/80 p-0.5 pe-1.5 xl:pe-2.5 cursor-pointer outline-none transition-colors hover:bg-default-100 focus-visible:avelix-focus-ring"
						ariaLabel="Open profile menu"
						interactive
					>
						<Avatar
							src="https://i.pravatar.cc/100?img=47"
							name="Ayu Lestari"
							size="sm"
							color="primary"
							class="size-6.5 text-[10px]"
							aria-hidden="true"
						/>
						<span class="hidden text-tiny font-medium text-foreground xl:inline">Ayu</span>
						<Icon name="chevron-down" class="size-3 text-default-400" />
					</Dropdown.Trigger>
					<Dropdown.Menu ariaLabel="Profile menu" class="w-56">
						<Dropdown.Section title="Ayu Lestari" showDivider>
							<Dropdown.Item key="profile" description="Product designer">Profile</Dropdown.Item>
							<Dropdown.Item key="settings" description="Team and workspace">Settings</Dropdown.Item>
							<Dropdown.Item key="billing" description="Plan and invoices">Billing</Dropdown.Item>
						</Dropdown.Section>
						<Dropdown.Item key="logout" color="danger">Sign out</Dropdown.Item>
					</Dropdown.Menu>
				</Dropdown>
			</Navbar.Item>
		</Navbar.Content>
	</Navbar>

	<div class="flex">
		<aside class="sticky top-14 hidden h-[calc(100vh-3.5rem)] shrink-0 lg:block">
			<Sidebar bind:isCollapsed={sidebarCollapsed} bind:activeKey={activeKey} variant="bordered" color="primary">
				{#snippet header()}
					<div class="flex w-full items-center justify-between gap-2">
						{#if !sidebarCollapsed}
							<div class="min-w-0">
								<p class="truncate text-small font-semibold text-foreground">Acme Inc.</p>
								<p class="truncate text-[11px] text-default-400">Growth workspace</p>
							</div>
						{/if}
						<Button
							size="sm"
							variant="light"
							isIconOnly
							aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
							onclick={() => (sidebarCollapsed = !sidebarCollapsed)}
						>
							<Icon name={sidebarCollapsed ? 'chevron-right' : 'chevron-left'} class="size-4" />
						</Button>
					</div>
				{/snippet}

				<Sidebar.Group title="Overview">
					<Sidebar.Item itemKey="overview" href="#overview">
						{#snippet icon()}<MenuIcon name="overview" />{/snippet}
						Overview
					</Sidebar.Item>
					<Sidebar.Item itemKey="analytics" href="#analytics">
						{#snippet icon()}<MenuIcon name="analytics" />{/snippet}
						Analytics
					</Sidebar.Item>
					<Sidebar.Item itemKey="customers" href="#customers" badge="12">
						{#snippet icon()}<MenuIcon name="customers" />{/snippet}
						Customers
					</Sidebar.Item>
				</Sidebar.Group>

				<Sidebar.Group title="Workspace">
					<Sidebar.Item itemKey="projects" href="#projects">
						{#snippet icon()}<MenuIcon name="projects" />{/snippet}
						Projects
					</Sidebar.Item>
					<Sidebar.Item itemKey="team" href="#team">
						{#snippet icon()}<MenuIcon name="team" />{/snippet}
						Team
					</Sidebar.Item>
					<Sidebar.Item itemKey="reports" href="#reports" badge="New">
						{#snippet icon()}<MenuIcon name="reports" />{/snippet}
						Reports
					</Sidebar.Item>
				</Sidebar.Group>

				<Sidebar.Group title="System">
					<Sidebar.Item itemKey="settings" href="#settings">
						{#snippet icon()}<MenuIcon name="settings" />{/snippet}
						Settings
					</Sidebar.Item>
				</Sidebar.Group>

				{#snippet footer()}
					<User name="Ayu Lestari" description="Admin · Acme Inc." avatarProps={{ size: 'sm', color: 'primary' }} />
				{/snippet}
			</Sidebar>
		</aside>

		<main class="min-w-0 flex-1">
			<div class="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
				{@render children()}
			</div>
		</main>
	</div>

	<Drawer bind:isOpen={mobileMenuOpen} placement="left" size="xs" backdrop="blur">
		<Drawer.Content class="h-full p-0">
			<Sidebar
				isCollapsed={false}
				bind:activeKey={activeKey}
				variant="bordered"
				color="primary"
				onSelect={() => (mobileMenuOpen = false)}
			>
				{#snippet header()}
					<div class="flex items-center gap-2.5">
						<AvelixLogo class="size-8 shrink-0" />
						<div class="min-w-0">
							<p class="truncate text-small font-semibold">Acme Inc.</p>
							<p class="truncate text-[11px] text-default-400">Growth workspace</p>
						</div>
					</div>
				{/snippet}
				<Sidebar.Group title="Overview">
					<Sidebar.Item itemKey="overview" href="#overview">
						{#snippet icon()}<MenuIcon name="overview" />{/snippet}
						Overview
					</Sidebar.Item>
					<Sidebar.Item itemKey="analytics" href="#analytics">
						{#snippet icon()}<MenuIcon name="analytics" />{/snippet}
						Analytics
					</Sidebar.Item>
					<Sidebar.Item itemKey="customers" href="#customers" badge="12">
						{#snippet icon()}<MenuIcon name="customers" />{/snippet}
						Customers
					</Sidebar.Item>
				</Sidebar.Group>
				<Sidebar.Group title="Workspace">
					<Sidebar.Item itemKey="projects" href="#projects">
						{#snippet icon()}<MenuIcon name="projects" />{/snippet}
						Projects
					</Sidebar.Item>
					<Sidebar.Item itemKey="team" href="#team">
						{#snippet icon()}<MenuIcon name="team" />{/snippet}
						Team
					</Sidebar.Item>
					<Sidebar.Item itemKey="reports" href="#reports" badge="New">
						{#snippet icon()}<MenuIcon name="reports" />{/snippet}
						Reports
					</Sidebar.Item>
				</Sidebar.Group>
				<Sidebar.Group title="System">
					<Sidebar.Item itemKey="settings" href="#settings">
						{#snippet icon()}<MenuIcon name="settings" />{/snippet}
						Settings
					</Sidebar.Item>
				</Sidebar.Group>
				{#snippet footer()}
					<User name="Ayu Lestari" description="Admin · Acme Inc." avatarProps={{ size: 'sm', color: 'primary' }} />
				{/snippet}
			</Sidebar>
		</Drawer.Content>
	</Drawer>

	<CommandSearch bind:isOpen={commandOpen} />
</div>
