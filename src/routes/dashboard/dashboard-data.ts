import type {
	ChartDatum,
	ChartSeries,
	FunnelStage,
	ScatterPoint,
	StatCardVariant
} from '#lib';
import type { AvelixUIColor } from '#lib';

export type MetricIconName =
	| 'revenue'
	| 'users'
	| 'conversion'
	| 'churn'
	| 'uptime'
	| 'latency'
	| 'nps'
	| 'tickets';

export interface KpiCard {
	label: string;
	value: string;
	changeLabel: string;
	trend: 'up' | 'down' | 'neutral';
	subtitle: string;
	tooltip: string;
	sparkline: number[];
	variant: StatCardVariant;
	icon: MetricIconName;
	progress?: number;
	progressLabel?: string;
	progressColor?: AvelixUIColor;
}

export const kpiCards: KpiCard[] = [
	{
		label: 'Monthly recurring revenue',
		value: '$128.4k',
		changeLabel: '+12.8%',
		trend: 'up',
		subtitle: 'vs last month',
		tooltip:
			'Net recurring revenue from active subscriptions after discounts, refunds, and credits.',
		sparkline: [42, 48, 46, 58, 61, 60, 72, 78, 84, 92, 96, 108],
		variant: 'default',
		icon: 'revenue',
		progressColor: 'primary'
	},
	{
		label: 'Active users',
		value: '24,892',
		changeLabel: '+8.2%',
		trend: 'up',
		subtitle: '1,284 new this month',
		tooltip: 'Users with at least one authenticated session in the selected period.',
		sparkline: [18, 20, 19, 23, 24, 25, 24, 27, 29, 31, 30, 34],
		variant: 'icon',
		icon: 'users',
		progressColor: 'secondary'
	},
	{
		label: 'Trial conversion',
		value: '4.86%',
		changeLabel: '+0.4%',
		trend: 'up',
		subtitle: '64% of quarterly target',
		tooltip: 'Percentage of trial accounts that upgrade to a paid plan within 14 days.',
		sparkline: [3.4, 3.9, 3.7, 4.1, 4.0, 4.3, 4.2, 4.6, 4.5, 4.7, 4.8, 4.86],
		variant: 'progress',
		icon: 'conversion',
		progress: 64,
		progressLabel: 'Quarter target',
		progressColor: 'success'
	},
	{
		label: 'Churn rate',
		value: '1.2%',
		changeLabel: '-0.3%',
		trend: 'down',
		subtitle: 'Below the 1.5% target',
		tooltip: 'Revenue churn from cancellations and downgrades in the selected period.',
		sparkline: [2.4, 2.2, 2.3, 2.0, 1.9, 1.8, 1.7, 1.6, 1.5, 1.4, 1.3, 1.2],
		variant: 'ring',
		icon: 'churn',
		progress: 24,
		progressLabel: 'Health score',
		progressColor: 'danger'
	}
];

export const microStats: Array<{
	label: string;
	value: string;
	icon: MetricIconName;
	changeLabel?: string;
	trend?: 'up' | 'down' | 'neutral';
	tooltip: string;
}> = [
	{
		label: 'API uptime',
		value: '99.98%',
		icon: 'uptime',
		changeLabel: '+0.02%',
		trend: 'up',
		tooltip: 'Percentage of successful requests across all edge regions in the selected period.'
	},
	{
		label: 'p95 response',
		value: '142ms',
		icon: 'latency',
		changeLabel: '−18ms',
		trend: 'neutral',
		tooltip: '95th percentile API response time across all regions.'
	},
	{
		label: 'NPS score',
		value: '68',
		icon: 'nps',
		changeLabel: '+6 pts',
		trend: 'up',
		tooltip: 'Net Promoter Score from the latest customer survey wave.'
	},
	{
		label: 'Open tickets',
		value: '14',
		icon: 'tickets',
		changeLabel: '−8',
		trend: 'neutral',
		tooltip: 'Support tickets that are currently open and not yet resolved.'
	}
];

export const revenueCategories = [
	'Jan',
	'Feb',
	'Mar',
	'Apr',
	'May',
	'Jun',
	'Jul',
	'Aug',
	'Sep',
	'Oct',
	'Nov',
	'Dec'
];

export const revenueSeries: ChartSeries[] = [
	{
		name: 'This year',
		color: 'primary',
		data: [48, 52, 49, 61, 68, 64, 76, 82, 78, 92, 101, 108]
	},
	{
		name: 'Last year',
		color: 'secondary',
		data: [38, 41, 43, 46, 45, 52, 55, 57, 61, 64, 68, 72]
	}
];

export const usersSeries: ChartSeries[] = [
	{ name: 'New users', color: 'primary', data: [820, 940, 1010, 1180, 1240, 1320, 1484] },
	{ name: 'Returning', color: 'secondary', data: [1620, 1710, 1680, 1840, 1920, 2040, 2140] }
];

export const usersCategories = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'];

export const churnSeries: ChartSeries[] = [
	{
		name: 'Churn rate',
		color: 'danger',
		data: [2.4, 2.2, 2.3, 2.0, 1.9, 1.8, 1.7, 1.6, 1.5, 1.4, 1.3, 1.2]
	}
];

export const planMix: ChartDatum[] = [
	{ label: 'Enterprise', value: 52, color: 'primary' },
	{ label: 'Pro', value: 28, color: 'secondary' },
	{ label: 'Starter', value: 14, color: 'success' },
	{ label: 'Custom', value: 6, color: 'warning' }
];

export const revenueByChannel: ChartSeries[] = [
	{ name: 'Direct', color: 'primary', data: [32, 42, 48, 52, 58, 66] },
	{ name: 'Partner', color: 'secondary', data: [18, 22, 24, 31, 34, 39] },
	{ name: 'Marketplace', color: 'success', data: [12, 14, 18, 17, 22, 26] }
];

export const channelCategories = ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6'];

export const funnelStages: FunnelStage[] = [
	{ label: 'Visitors', value: 48200, color: 'primary' },
	{ label: 'Signups', value: 12400, color: 'secondary' },
	{ label: 'Activated', value: 6840, color: 'success' },
	{ label: 'Trials', value: 4200, color: 'warning' },
	{ label: 'Paid', value: 2910, color: 'danger' }
];

export const activityRows = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const activityColumns = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10'];
export const activityValues = [
	[1, 2, 1, 3, 2, 4, 3, 5, 4, 3],
	[2, 3, 2, 4, 5, 3, 6, 4, 5, 6],
	[1, 2, 4, 3, 5, 6, 4, 7, 6, 5],
	[3, 4, 3, 5, 6, 7, 5, 8, 7, 6],
	[2, 3, 5, 4, 6, 7, 8, 6, 7, 8],
	[0, 1, 1, 2, 2, 3, 2, 3, 4, 3],
	[0, 0, 1, 1, 1, 2, 1, 2, 2, 3]
];

export const radarAxes = ['Product', 'Design', 'Engineering', 'Support', 'Marketing', 'Sales'];
export const radarSeries: ChartSeries[] = [
	{ name: 'This quarter', color: 'primary', data: [82, 74, 91, 68, 72, 78] },
	{ name: 'Last quarter', color: 'secondary', data: [70, 66, 84, 62, 64, 70] }
];

export const scatterPoints: ScatterPoint[] = [
	{ x: 18, y: 92, size: 10, label: 'Acme', color: 'primary' },
	{ x: 24, y: 88, size: 8, label: 'Northstar', color: 'primary' },
	{ x: 32, y: 84, size: 12, label: 'Lumina', color: 'secondary' },
	{ x: 38, y: 72, size: 9, label: 'Vertex', color: 'secondary' },
	{ x: 46, y: 78, size: 14, label: 'Atlas', color: 'success' },
	{ x: 54, y: 66, size: 8, label: 'Nova', color: 'success' },
	{ x: 61, y: 58, size: 11, label: 'Orbit', color: 'warning' },
	{ x: 68, y: 64, size: 9, label: 'Pulse', color: 'warning' },
	{ x: 74, y: 48, size: 13, label: 'Beacon', color: 'danger' },
	{ x: 82, y: 52, size: 8, label: 'Horizon', color: 'danger' }
];

export const goals: Array<{
	label: string;
	value: number;
	target: string;
	color: AvelixUIColor;
}> = [
	{ label: 'Quarterly revenue', value: 76, target: '$170k / $224k', color: 'primary' },
	{ label: 'New onboarding', value: 64, target: '640 / 1,000 accounts', color: 'secondary' },
	{ label: 'Support SLA', value: 92, target: '92% within 4 hours', color: 'success' },
	{ label: 'NPS response rate', value: 58, target: '58% of active accounts', color: 'warning' }
];

export interface Transaction {
	id: string;
	customer: string;
	email: string;
	plan: string;
	amount: string;
	status: 'paid' | 'pending' | 'failed';
	date: string;
}

export const transactions: Transaction[] = [
	{ id: 'TX-1048', customer: 'Tony Reichert', email: 'tony@acme.com', plan: 'Enterprise', amount: '$8,400.00', status: 'paid', date: 'Dec 08, 2026' },
	{ id: 'TX-1047', customer: 'Zoey Lang', email: 'zoey@northstar.io', plan: 'Pro', amount: '$1,240.00', status: 'paid', date: 'Dec 08, 2026' },
	{ id: 'TX-1046', customer: 'Jane Fisher', email: 'jane@lumina.dev', plan: 'Enterprise', amount: '$6,800.00', status: 'pending', date: 'Dec 07, 2026' },
	{ id: 'TX-1045', customer: 'William Howard', email: 'will@vertex.app', plan: 'Starter', amount: '$240.00', status: 'paid', date: 'Dec 07, 2026' },
	{ id: 'TX-1044', customer: 'Emily Chen', email: 'emily@atlas.co', plan: 'Pro', amount: '$1,240.00', status: 'failed', date: 'Dec 06, 2026' },
	{ id: 'TX-1043', customer: 'Michael Brown', email: 'michael@nova.ai', plan: 'Pro', amount: '$1,240.00', status: 'paid', date: 'Dec 06, 2026' },
	{ id: 'TX-1042', customer: 'Sarah Miller', email: 'sarah@orbit.team', plan: 'Enterprise', amount: '$9,600.00', status: 'pending', date: 'Dec 05, 2026' },
	{ id: 'TX-1041', customer: 'David Park', email: 'david@pulse.health', plan: 'Starter', amount: '$240.00', status: 'paid', date: 'Dec 05, 2026' },
	{ id: 'TX-1040', customer: 'Aisha Rahman', email: 'aisha@beacon.gov', plan: 'Enterprise', amount: '$12,000.00', status: 'paid', date: 'Dec 04, 2026' },
	{ id: 'TX-1039', customer: 'Lucas Silva', email: 'lucas@horizon.travel', plan: 'Pro', amount: '$1,240.00', status: 'paid', date: 'Dec 04, 2026' }
];

export interface ActivityEntry {
	title: string;
	description: string;
	timestamp: string;
	color: AvelixUIColor;
}

export const activityEntries: ActivityEntry[] = [
	{
		title: 'Enterprise plan upgraded',
		description: 'Acme expanded from Pro to Enterprise with 120 seats.',
		timestamp: '12 min ago',
		color: 'success'
	},
	{
		title: 'New integration shipped',
		description: 'Linear sync is now available for all Pro workspaces.',
		timestamp: '48 min ago',
		color: 'primary'
	},
	{
		title: 'Payment needs review',
		description: 'Invoice TX-1046 is awaiting manual approval.',
		timestamp: '2h ago',
		color: 'warning'
	},
	{
		title: 'Churn risk detected',
		description: 'Orbit usage dropped 32% week over week.',
		timestamp: '4h ago',
		color: 'danger'
	},
	{
		title: 'Support SLA met',
		description: '92% of tickets resolved within the 4-hour target.',
		timestamp: 'Yesterday',
		color: 'secondary'
	}
];

export interface NotificationItem {
	id: string;
	title: string;
	description: string;
	time: string;
	unread?: boolean;
	color: AvelixUIColor;
}

export const notifications: NotificationItem[] = [
	{
		id: 'n1',
		title: 'Revenue anomaly detected',
		description: 'APAC expansion revenue is 18% above forecast.',
		time: '5m',
		unread: true,
		color: 'success'
	},
	{
		id: 'n2',
		title: 'Invoice needs review',
		description: 'TX-1046 is waiting for manual approval.',
		time: '32m',
		unread: true,
		color: 'warning'
	},
	{
		id: 'n3',
		title: 'New enterprise signup',
		description: 'Beacon created a 60-seat trial workspace.',
		time: '2h',
		unread: true,
		color: 'primary'
	},
	{
		id: 'n4',
		title: 'Weekly report ready',
		description: 'Your Monday performance digest is available.',
		time: '1d',
		color: 'secondary'
	}
];

export const reportOwners = ['Ayu Lestari', 'Tony Reichert', 'Zoey Lang', 'Jane Fisher'];
