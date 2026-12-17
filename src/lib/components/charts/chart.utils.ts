import type { AvelixUIColor } from '../../types/shared.js';
import type { ChartColor, ChartSeries } from './chart.types.js';

const COLOR_VARS: Record<AvelixUIColor, string> = {
	default: 'var(--avelix-default-400)',
	primary: 'var(--avelix-primary)',
	secondary: 'var(--avelix-secondary)',
	success: 'var(--avelix-success)',
	warning: 'var(--avelix-warning)',
	danger: 'var(--avelix-danger)'
};

export const CHART_PALETTE: AvelixUIColor[] = [
	'primary',
	'secondary',
	'success',
	'warning',
	'danger',
	'default'
];

export interface ChartPoint {
	x: number;
	y: number;
}

export interface PopupPosition {
	left: string;
	top: string;
}

export function popupPosition(
	event: PointerEvent,
	root: HTMLElement | null | undefined,
	marginX = 82,
	marginY = 58
): PopupPosition {
	if (!root) return { left: '50%', top: '50%' };
	const rect = root.getBoundingClientRect();
	const x = event.clientX - rect.left;
	const y = event.clientY - rect.top;
	const left =
		rect.width <= marginX * 2
			? `${rect.width / 2}px`
			: `${clamp(x, marginX, rect.width - marginX)}px`;
	const top = `${clamp(y, marginY, Math.max(marginY, rect.height - 8))}px`;
	return { left, top };
}

export interface TickScale {
	min: number;
	max: number;
	ticks: number[];
}

export function chartColor(color: ChartColor = 'primary'): string {
	return COLOR_VARS[color] ?? COLOR_VARS.primary;
}

export function chartColorSoft(color: ChartColor = 'primary', opacity = 0.16): string {
	return `color-mix(in srgb, ${chartColor(color)} ${Math.round(opacity * 100)}%, transparent)`;
}

export function seriesColor(series: ChartSeries, index: number): AvelixUIColor {
	return series.color ?? CHART_PALETTE[index % CHART_PALETTE.length];
}

export function clamp(value: number, min: number, max: number): number {
	return Math.min(max, Math.max(min, value));
}

function niceNumber(value: number, round: boolean): number {
	const exponent = Math.floor(Math.log10(Math.max(value, 1e-9)));
	const fraction = value / 10 ** exponent;
	let niceFraction: number;
	if (round) {
		niceFraction = fraction < 1.5 ? 1 : fraction < 3 ? 2 : fraction < 7 ? 5 : 10;
	} else {
		niceFraction = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
	}
	return niceFraction * 10 ** exponent;
}

export function niceTicks(min: number, max: number, count = 4): TickScale {
	if (!Number.isFinite(min) || !Number.isFinite(max)) {
		return { min: 0, max: 1, ticks: [0, 0.5, 1] };
	}
	if (min === max) {
		const delta = Math.abs(min) || 1;
		min -= delta * 0.5;
		max += delta * 0.5;
	}
	const span = max - min;
	const step = niceNumber(span / Math.max(1, count - 1), true);
	const niceMin = Math.floor(min / step) * step;
	const niceMax = Math.ceil(max / step) * step;
	const ticks: number[] = [];
	for (let value = niceMin; value <= niceMax + step * 0.5; value += step) {
		ticks.push(Number(value.toFixed(6)));
	}
	return { min: niceMin, max: niceMax, ticks };
}

export function formatCompact(value: number): string {
	const abs = Math.abs(value);
	if (abs >= 1_000_000) return `${trimNumber(value / 1_000_000)}M`;
	if (abs >= 1_000) return `${trimNumber(value / 1_000)}k`;
	if (abs > 0 && abs < 1) return trimNumber(value, 2);
	return new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(value);
}

function trimNumber(value: number, digits = 1): string {
	return new Intl.NumberFormat(undefined, { maximumFractionDigits: digits }).format(value);
}

export function linePath(points: ChartPoint[], smooth = true): string {
	if (points.length === 0) return '';
	if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
	if (!smooth || points.length === 2) {
		return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
	}
	let path = `M ${points[0].x} ${points[0].y}`;
	for (let i = 0; i < points.length - 1; i += 1) {
		const p0 = points[i - 1] ?? points[i];
		const p1 = points[i];
		const p2 = points[i + 1];
		const p3 = points[i + 2] ?? p2;
		const cp1x = p1.x + (p2.x - p0.x) / 6;
		const cp1y = p1.y + (p2.y - p0.y) / 6;
		const cp2x = p2.x - (p3.x - p1.x) / 6;
		const cp2y = p2.y - (p3.y - p1.y) / 6;
		path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
	}
	return path;
}

export function areaPath(points: ChartPoint[], baseY: number, smooth = true): string {
	if (points.length === 0) return '';
	const line = linePath(points, smooth);
	return `${line} L ${points[points.length - 1].x} ${baseY} L ${points[0].x} ${baseY} Z`;
}

export function polarPoint(cx: number, cy: number, radius: number, angle: number): ChartPoint {
	const radians = (angle * Math.PI) / 180;
	return {
		x: cx + radius * Math.cos(radians),
		y: cy + radius * Math.sin(radians)
	};
}

export function arcPath(
	cx: number,
	cy: number,
	radius: number,
	startAngle: number,
	endAngle: number
): string {
	const start = polarPoint(cx, cy, radius, startAngle);
	const end = polarPoint(cx, cy, radius, endAngle);
	const sweep = (endAngle - startAngle + 360) % 360;
	const largeArc = sweep > 180 ? 1 : 0;
	return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

export function chartSeriesTotal(data: number[]): number {
	return data.reduce((total, value) => total + value, 0);
}
