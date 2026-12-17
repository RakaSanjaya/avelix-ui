<script lang="ts">
	import { getLocalTimeZone, today } from '@internationalized/date';
	import {
		Alert,
		AreaChart,
		BarChart,
		Button,
		Chip,
		DateRangePicker,
		DonutChart,
		Dropdown,
		FunnelChart,
		GaugeChart,
		Heatmap,
		LineChart,
		Pagination,
		ProfileCard,
		Progress,
		RadarChart,
		ScatterChart,
		SearchField,
		Select,
		Skeleton,
		StatCard,
		Table,
		Tabs,
		Timeline,
		Toolbar,
		User,
		addToast,
		type DateRangeValue,
		type AvelixUIColor,
		type SortDescriptor
	} from '#lib';
	import Icon from '#lib/icons/Icon.svelte';
	import WidgetCard from './WidgetCard.svelte';
	import ReportModal from './ReportModal.svelte';
	import KpiIcon from './KpiIcon.svelte';
	import {
		activityColumns,
		activityEntries,
		activityRows,
		activityValues,
		channelCategories,
		churnSeries,
		funnelStages,
		goals,
		kpiCards,
		microStats,
		planMix,
		radarAxes,
		radarSeries,
		revenueByChannel,
		revenueCategories,
		revenueSeries,
		scatterPoints,
		transactions,
		usersCategories,
		usersSeries,
		type Transaction
	} from './dashboard-data.js';

	const rowLimitOptions = [
		{ value: '10', label: '10 rows' },
		{ value: '50', label: '50 rows' },
		{ value: '100', label: '100 rows' }
	];
	let rowsPerPageValue = $state('10');
	const pageSize = $derived(Number(rowsPerPageValue) || 10);
	const chartTabItems = [
		{ key: 'revenue', title: 'Revenue' },
		{ key: 'users', title: 'Users' },
		{ key: 'churn', title: 'Churn' }
	];
	const statusOptions = [
		{ value: 'all', label: 'All statuses' },
		{ value: 'paid', label: 'Paid' },
		{ value: 'pending', label: 'Pending' },
		{ value: 'failed', label: 'Failed' }
	];
	const statusColor: Record<Transaction['status'], AvelixUIColor> = {
		paid: 'success',
		pending: 'warning',
		failed: 'danger'
	};

	let chartTab = $state('revenue');
	let dateRange = $state<DateRangeValue>({
		start: today(getLocalTimeZone()).subtract({ days: 29 }),
		end: today(getLocalTimeZone())
	});
	let isRefreshing = $state(false);
	let anomalyVisible = $state(true);
	let reportOpen = $state(false);

	let tableSearch = $state('');
	let statusFilter = $state('all');
	let selectedKeys = $state<string[]>([]);
	let page = $state(1);
	let sortDescriptor = $state<SortDescriptor | undefined>({
		column: 'date',
		direction: 'descending'
	});

	const filteredTransactions = $derived.by(() => {
		const query = tableSearch.trim().toLowerCase();
		let rows = transactions.filter((transaction) => {
			const matchesQuery =
				!query ||
				[transaction.id, transaction.customer, transaction.email, transaction.plan]
					.join(' ')
					.toLowerCase()
					.includes(query);
			const matchesStatus = statusFilter === 'all' || transaction.status === statusFilter;
			return matchesQuery && matchesStatus;
		});

		if (sortDescriptor) {
			const descriptor = sortDescriptor;
			const direction = descriptor.direction === 'ascending' ? 1 : -1;
			rows = [...rows].sort((a, b) => {
				let left: string | number = '';
				let right: string | number = '';
				if (descriptor.column === 'amount') {
					left = Number(a.amount.replace(/[^0-9.-]+/g, ''));
					right = Number(b.amount.replace(/[^0-9.-]+/g, ''));
				} else if (descriptor.column === 'date') {
					left = Date.parse(a.date);
					right = Date.parse(b.date);
				} else if (descriptor.column === 'status') {
					left = a.status;
					right = b.status;
				} else if (descriptor.column === 'plan') {
					left = a.plan;
					right = b.plan;
				} else {
					left = a.customer;
					right = b.customer;
				}
				if (typeof left === 'number' && typeof right === 'number') {
					return (left - right) * direction;
				}
				return String(left).localeCompare(String(right)) * direction;
			});
		}
		return rows;
	});

	const totalPages = $derived(Math.max(1, Math.ceil(filteredTransactions.length / pageSize)));
	const pageRows = $derived(
		filteredTransactions.slice(
			(Math.min(page, totalPages) - 1) * pageSize,
			Math.min(page, totalPages) * pageSize
		)
	);

	$effect(() => {
		if (page > totalPages) page = totalPages;
	});

	function refresh() {
		if (isRefreshing) return;
		isRefreshing = true;
		setTimeout(() => {
			isRefreshing = false;
			addToast({
				title: 'Dashboard refreshed',
				description: 'All metrics were synced with the latest workspace data.',
				color: 'success',
				timeout: 2400
			});
		}, 900);
	}

	function exportData(label = 'Dashboard') {
		addToast({
			title: 'Export started',
			description: `${label} export will be available in your downloads shortly.`,
			color: 'primary',
			timeout: 2400
		});
	}

	function handleRowAction(action: string, transaction: Transaction) {
		const messages: Record<string, string> = {
			view: `Opening ${transaction.id} details`,
			invoice: `Preparing invoice for ${transaction.customer}`,
			refund: `Refund flow started for ${transaction.id}`
		};
		addToast({
			title: messages[action] ?? 'Action selected',
			color: action === 'refund' ? 'danger' : 'primary',
			timeout: 2200
		});
	}

	function handleBulk(action: string) {
		addToast({
			title: action === 'delete' ? 'Bulk delete queued' : 'Bulk export queued',
			description: `${selectedKeys.length} transaction(s) selected.`,
			color: action === 'delete' ? 'danger' : 'primary',
			timeout: 2400
		});
		selectedKeys = [];
	}

	function resetTable() {
		tableSearch = '';
		statusFilter = 'all';
		selectedKeys = [];
		page = 1;
	}
</script>

<div class="space-y-5">
	<section id="overview" class="space-y-4">
		<div class="flex flex-wrap items-start justify-between gap-4">
			<div class="min-w-0">
				<div class="flex flex-wrap items-center gap-2">
					<Chip size="sm" variant="dot" color="success">Live workspace</Chip>
					<span class="text-tiny text-default-400">Updated less than 2 minutes ago</span>
				</div>
				<h1 class="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
					Good morning, Ayu
				</h1>
				<p class="mt-1 max-w-2xl text-small text-default-500">
					Here is a complete view of revenue, customer health, product adoption, and team performance.
				</p>
			</div>

			<div class="flex w-full flex-wrap items-end gap-2 sm:w-auto">
				<DateRangePicker
					label="Date range"
					size="sm"
					radius="md"
					bind:value={dateRange}
					class="w-full sm:w-60"
				/>
				<Button
					variant="bordered"
					size="sm"
					isIconOnly
					aria-label="Refresh dashboard"
					isLoading={isRefreshing}
					onclick={refresh}
				>
					<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="size-4">
						<path d="M21 12a9 9 0 1 1-3.2-6.9M21 3v6h-6" />
					</svg>
				</Button>
				<Button variant="bordered" size="sm" onclick={() => exportData()}>
					<Icon name="external" class="size-4" />
					Export
				</Button>
				<Button color="primary" size="sm" onclick={() => (reportOpen = true)}>
					<Icon name="plus" class="size-4" />
					New report
				</Button>
			</div>
		</div>

		{#if anomalyVisible}
			<Alert
				bind:isVisible={anomalyVisible}
				variant="flat"
				color="success"
				radius="lg"
				title="Revenue anomaly detected"
				description="APAC expansion revenue is 18% above forecast this period. Review the enterprise pipeline for follow-up."
				isClosable
			/>
		{/if}
	</section>

	<section aria-label="Primary metrics">
		{#if isRefreshing}
			<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
				{#each Array.from({ length: 4 }) as _}
					<Skeleton class="h-[142px]" radius="lg" />
				{/each}
			</div>
		{:else}
			<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
				{#each kpiCards as kpi (kpi.label)}
					<StatCard
						label={kpi.label}
						value={kpi.value}
						changeLabel={kpi.changeLabel}
						trend={kpi.trend}
						subtitle={kpi.subtitle}
						sparkline={kpi.sparkline}
						tooltip={kpi.tooltip}
						variant={kpi.variant}
						progress={kpi.progress}
						progressLabel={kpi.progressLabel}
						progressColor={kpi.progressColor}
						radius="lg"
					>
						{#snippet icon()}
							<KpiIcon name={kpi.icon} class="size-5" />
						{/snippet}
					</StatCard>
				{/each}
			</div>
		{/if}
	</section>

	<section aria-label="Supporting metrics" class="grid grid-cols-2 gap-3 xl:grid-cols-4">
		{#each microStats as stat (stat.label)}
			<StatCard
				variant="mini"
				label={stat.label}
				value={stat.value}
				changeLabel={stat.changeLabel}
				trend={stat.trend}
				tooltip={stat.tooltip}
				radius="lg"
			>
				{#snippet icon()}
					<KpiIcon name={stat.icon} class="size-4" />
				{/snippet}
			</StatCard>
		{/each}
	</section>

	<section id="analytics" class="space-y-4">
		<div class="grid items-start gap-4 xl:grid-cols-3">
			<WidgetCard
				title="Revenue performance"
				description="Recurring revenue and expansion across the selected period"
				class="xl:col-span-2"
				bodyClass="space-y-3"
			>
				{#snippet actions()}
					<Tabs
						bind:selectedKey={chartTab}
						items={chartTabItems}
						size="sm"
						variant="solid"
						color="default"
						radius="md"
						classNames={{ panel: 'hidden' }}
					/>
				{/snippet}
				{#if chartTab === 'revenue'}
					<AreaChart
						series={revenueSeries}
						categories={revenueCategories}
						height={260}
						valueFormatter={(value) => `$${value}k`}
						ariaLabel="Revenue performance area chart"
					/>
				{:else if chartTab === 'users'}
					<LineChart
						series={usersSeries}
						categories={usersCategories}
						height={260}
						valueFormatter={(value) => Math.round(value).toLocaleString()}
						ariaLabel="Active users line chart"
					/>
				{:else}
					<LineChart
						series={churnSeries}
						categories={revenueCategories}
						height={260}
						valueFormatter={(value) => `${value}%`}
						ariaLabel="Churn rate line chart"
					/>
				{/if}
				{#snippet footer()}
					<div class="flex flex-wrap items-center gap-2">
						<Chip size="sm" variant="dot" color="success">+18.4% vs previous period</Chip>
						<span class="text-default-400">Best month: December · $108k</span>
					</div>
				{/snippet}
			</WidgetCard>

			<div class="space-y-4">
				<WidgetCard title="Revenue by plan" description="Share of monthly recurring revenue">
					{#snippet actions()}
						<Dropdown onAction={(key) => exportData(key === 'csv' ? 'Plan mix CSV' : 'Plan mix report')}>
							<Dropdown.Trigger
								class="inline-flex size-7 items-center justify-center rounded-small text-default-400 transition-colors hover:bg-default-100 hover:text-foreground"
								ariaLabel="Revenue by plan actions"
								interactive
							>
								<Icon name="ellipsis" class="size-4" />
							</Dropdown.Trigger>
							<Dropdown.Menu class="w-44">
								<Dropdown.Item key="csv">Export CSV</Dropdown.Item>
								<Dropdown.Item key="report">Export report</Dropdown.Item>
							</Dropdown.Menu>
						</Dropdown>
					{/snippet}
					<DonutChart
						data={planMix}
						size={190}
						thickness={26}
						centerLabel="MRR"
						valueFormatter={(value) => `$${value}k`}
						ariaLabel="Revenue by plan donut chart"
					/>
				</WidgetCard>
			</div>
		</div>

		<div class="grid items-start gap-4 xl:grid-cols-3">
			<WidgetCard
				title="Active users"
				description="New and returning users over the last 7 weeks"
				class="xl:col-span-2"
			>
				<LineChart
					series={usersSeries}
					categories={usersCategories}
					height={240}
					valueFormatter={(value) => Math.round(value).toLocaleString()}
					ariaLabel="Active users line chart"
				/>
			</WidgetCard>

			<WidgetCard title="Product health" description="Team scorecard compared with last quarter">
				<RadarChart axes={radarAxes} series={radarSeries} height={250} ariaLabel="Product health radar chart" />
			</WidgetCard>
		</div>

		<div class="grid items-start gap-4 lg:grid-cols-2 xl:grid-cols-3">
			<WidgetCard title="Revenue by channel" description="Direct, partner, and marketplace contribution">
				<BarChart
					series={revenueByChannel}
					categories={channelCategories}
					height={230}
					valueFormatter={(value) => `$${value}k`}
					ariaLabel="Revenue by channel bar chart"
				/>
			</WidgetCard>

			<WidgetCard title="Acquisition funnel" description="Visitor-to-paid conversion">
				<FunnelChart stages={funnelStages} valueFormatter={(value) => value.toLocaleString()} ariaLabel="Acquisition funnel chart" />
			</WidgetCard>

			<WidgetCard title="Workspace activity" description="Contribution intensity across the last 10 weeks">
				<Heatmap
					rows={activityRows}
					columns={activityColumns}
					values={activityValues}
					cellSize={16}
					ariaLabel="Workspace activity heatmap"
				/>
			</WidgetCard>
		</div>

		<div class="grid items-start gap-4 xl:grid-cols-3">
			<WidgetCard
				title="Cohort spend vs retention"
				description="Account spend compared with 90-day retention"
				class="xl:col-span-2"
			>
				<ScatterChart
					points={scatterPoints}
					xLabel="Monthly spend"
					yLabel="Retention %"
					height={260}
					valueFormatter={(value) => value.toLocaleString()}
					ariaLabel="Cohort spend and retention scatter chart"
				/>
			</WidgetCard>

			<div class="space-y-4">
				<ProfileCard
					name="Ayu Lestari"
					description="Product designer · Account owner"
					src="https://i.pravatar.cc/150?img=47"
					status="online"
					isVerified
					color="primary"
					radius="lg"
					stats={[
						{ label: 'Accounts', value: 42 },
						{ label: 'Deals', value: 18 },
						{ label: 'NPS', value: 68 }
					]}
				>
					{#snippet actions()}
						<Button size="sm" color="primary" class="flex-1">Message</Button>
						<Button size="sm" variant="bordered" class="flex-1">Profile</Button>
					{/snippet}
				</ProfileCard>
			</div>
		</div>
	</section>

	<section id="customers" class="space-y-4">
		<h2 class="sr-only">Customers and transactions</h2>
		<div class="grid items-start gap-4 xl:grid-cols-3">
			<WidgetCard
				title="Recent transactions"
				description="Latest payments, upgrades, and failed charges"
				class="xl:col-span-2"
				bodyClass="px-0 pb-0 sm:px-0 sm:pb-0"
			>
				{#snippet actions()}
					<Button size="sm" variant="light" onclick={() => exportData('Transactions')}>
						Export
					</Button>
				{/snippet}
				<Table
					ariaLabel="Recent transactions"
					selectionMode="multiple"
					bind:selectedKeys
					bind:sortDescriptor
					color="primary"
					isCompact
					removeWrapper
					classNames={{ tfoot: 'px-4 py-3 sm:px-5' }}
				>
					{#snippet topContent()}
						<div class="space-y-2 px-4 pt-2 sm:px-5">
							<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
								<SearchField bind:value={tableSearch} placeholder="Search transactions..." size="sm" class="w-full sm:max-w-xs" />
								<div class="flex items-center gap-2">
									<Select bind:value={statusFilter} items={statusOptions} size="sm" class="w-40" ariaLabel="Filter by status" />
									<Button size="sm" variant="bordered" onclick={resetTable}>Reset</Button>
								</div>
							</div>
							{#if selectedKeys.length > 0}
								<Toolbar class="w-full justify-between">
									<span class="px-2 text-tiny text-default-500">{selectedKeys.length} selected</span>
									<div class="flex items-center gap-1">
										<Button size="sm" variant="light" onclick={() => handleBulk('export')}>Export</Button>
										<Button size="sm" variant="flat" color="danger" onclick={() => handleBulk('delete')}>Delete</Button>
									</div>
								</Toolbar>
							{/if}
						</div>
					{/snippet}
					<Table.Header>
						<Table.Column key="customer" allowsSorting>CUSTOMER</Table.Column>
						<Table.Column key="plan" allowsSorting class="hidden md:table-cell">PLAN</Table.Column>
						<Table.Column key="amount" allowsSorting align="end">AMOUNT</Table.Column>
						<Table.Column key="status" allowsSorting>STATUS</Table.Column>
						<Table.Column key="date" allowsSorting class="hidden lg:table-cell">DATE</Table.Column>
						<Table.Column key="actions" align="end">ACTIONS</Table.Column>
					</Table.Header>
					<Table.Body isEmpty={filteredTransactions.length === 0} emptyContent="No transactions match your filters.">
						{#each pageRows as transaction (transaction.id)}
							<Table.Row key={transaction.id}>
								<Table.Cell>
									<User
										name={transaction.customer}
										description={transaction.email}
										avatarProps={{ size: 'sm', color: 'primary' }}
									/>
								</Table.Cell>
								<Table.Cell class="hidden md:table-cell">
									<Chip size="sm" variant="flat" color="default">{transaction.plan}</Chip>
								</Table.Cell>
								<Table.Cell align="end">
									<span class="text-small font-medium tabular-nums">{transaction.amount}</span>
								</Table.Cell>
								<Table.Cell>
									<Chip size="sm" variant="dot" color={statusColor[transaction.status]} class="capitalize">
										{transaction.status}
									</Chip>
								</Table.Cell>
								<Table.Cell class="hidden lg:table-cell">
									<span class="text-tiny text-default-400">{transaction.date}</span>
								</Table.Cell>
								<Table.Cell align="end">
									<Dropdown placement="bottom-end" onAction={(key) => handleRowAction(key, transaction)}>
										<Dropdown.Trigger
											class="inline-flex size-7 items-center justify-center rounded-small text-default-400 transition-colors hover:bg-default-100 hover:text-foreground"
											ariaLabel={`Actions for ${transaction.customer}`}
											interactive
										>
											<Icon name="ellipsis" class="size-4" />
										</Dropdown.Trigger>
										<Dropdown.Menu class="w-44">
											<Dropdown.Item key="view">View details</Dropdown.Item>
											<Dropdown.Item key="invoice">Download invoice</Dropdown.Item>
											<Dropdown.Item key="refund" color="danger">Refund</Dropdown.Item>
										</Dropdown.Menu>
									</Dropdown>
								</Table.Cell>
							</Table.Row>
						{/each}
					</Table.Body>
					{#snippet footer()}
						<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
							<div class="flex flex-wrap items-center gap-3">
								<span class="text-tiny text-default-400">
									Showing {pageRows.length} of {filteredTransactions.length} transactions
								</span>
								<Select
									bind:value={rowsPerPageValue}
									items={rowLimitOptions}
									size="sm"
									class="w-28"
									ariaLabel="Rows per page"
									onSelectionChange={() => (page = 1)}
								/>
							</div>
							<Pagination bind:page total={filteredTransactions.length} perPage={pageSize} size="sm" showControls />
						</div>
					{/snippet}
				</Table>
			</WidgetCard>

			<WidgetCard title="Recent activity" description="Workspace events and alerts" class="h-fit" id="reports">
				{#snippet actions()}
					<Button size="sm" variant="light" onclick={() => addToast({ title: 'Activity feed', description: 'Full activity history is available in Reports.', color: 'primary' })}>
						View all
					</Button>
				{/snippet}
				<Timeline>
					{#each activityEntries as entry (entry.title)}
						<Timeline.Item
							title={entry.title}
							description={entry.description}
							timestamp={entry.timestamp}
							color={entry.color}
						/>
					{/each}
				</Timeline>
			</WidgetCard>
		</div>
	</section>

	<section id="projects" class="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-4">
		<WidgetCard title="Top accounts" description="Highest spend and retention this period">
			<div class="space-y-3">
				{#each scatterPoints.slice(0, 4) as point}
					<div class="flex items-center justify-between gap-3">
						<div class="flex min-w-0 items-center gap-2.5">
							<div class="flex size-8 shrink-0 items-center justify-center rounded-medium bg-primary/12 text-tiny font-semibold text-primary">
								{(point.label ?? 'A').slice(0, 1)}
							</div>
							<div class="min-w-0">
								<p class="truncate text-small font-medium text-foreground">{point.label}</p>
								<p class="text-[11px] text-default-400">${point.x}k monthly spend</p>
							</div>
						</div>
						<Chip size="sm" variant="flat" color="success">{point.y}% retention</Chip>
					</div>
				{/each}
			</div>
		</WidgetCard>

		<WidgetCard title="Team workload" description="Active projects by owner">
			<div class="space-y-3">
				{#each ['Product', 'Engineering', 'Design', 'Support'] as team, index}
					<div class="flex items-center gap-3">
						<span class="w-20 shrink-0 truncate text-tiny text-default-500">{team}</span>
						<div class="h-2 flex-1 overflow-hidden rounded-full bg-default-100">
							<div
								class="h-full rounded-full"
								style:width={`${[82, 74, 61, 48][index]}%`}
								style:background={`var(--avelix-${['primary', 'secondary', 'success', 'warning'][index]})`}
							></div>
						</div>
						<span class="w-8 shrink-0 text-end text-[10px] tabular-nums text-default-400">{[82, 74, 61, 48][index]}%</span>
					</div>
				{/each}
			</div>
		</WidgetCard>

		<WidgetCard id="team" title="Workspace health" description="Composite score across product signals">
			<div class="flex items-center gap-5">
				<GaugeChart value={86} target={90} label="Health score" valueFormatter={(value) => `${value}%`} size={150} />
				<div class="space-y-2.5 text-tiny text-default-500">
					<p class="flex items-center gap-1.5"><span class="size-2 rounded-full bg-success"></span>Adoption above target</p>
					<p class="flex items-center gap-1.5"><span class="size-2 rounded-full bg-warning"></span>Support volume elevated</p>
					<p class="flex items-center gap-1.5"><span class="size-2 rounded-full bg-primary"></span>Revenue pacing healthy</p>
				</div>
			</div>
		</WidgetCard>

		<WidgetCard title="Quarterly goals" description="Progress against the current plan">
			<div class="space-y-4">
				{#each goals as goal (goal.label)}
					<div class="space-y-1.5">
						<div class="flex items-center justify-between gap-3 text-tiny">
							<span class="truncate font-medium text-default-600">{goal.label}</span>
							<span class="shrink-0 text-default-400">{goal.target}</span>
						</div>
						<Progress value={goal.value} color={goal.color} size="sm" radius="full" aria-label={goal.label} />
					</div>
				{/each}
			</div>
		</WidgetCard>
	</section>

	<section id="settings" aria-label="Workspace settings">
		<WidgetCard title="Workspace preferences" description="Demo shortcuts for common admin actions">
			<div class="flex flex-wrap items-center gap-2">
				<Button size="sm" variant="bordered" onclick={() => addToast({ title: 'Workspace settings', description: 'Workspace configuration is read-only in this demo.', color: 'primary' })}>
					Manage workspace
				</Button>
				<Button size="sm" variant="bordered" onclick={() => addToast({ title: 'Invite teammates', description: 'Invitation flow is disabled in this demo.', color: 'primary' })}>
					Invite teammates
				</Button>
				<Button size="sm" variant="bordered" onclick={() => addToast({ title: 'Billing overview', description: 'Invoices and plan changes are read-only in this demo.', color: 'primary' })}>
					Billing & invoices
				</Button>
				<Button size="sm" variant="light" color="danger" onclick={() => addToast({ title: 'Demo data reset', description: 'Mock data is static; reload the page to restore the initial state.', color: 'warning' })}>
					Reset demo data
				</Button>
			</div>
		</WidgetCard>
	</section>

	<ReportModal bind:isOpen={reportOpen} />
</div>
