import { describe, expect, it } from 'vitest';
import {
	areaPath,
	arcPath,
	chartColor,
	chartColorSoft,
	formatCompact,
	linePath,
	niceTicks,
	type ChartPoint
} from '../components/charts/chart.utils.js';

describe('chart geometry and tokens', () => {
	it('produces nice ticks that cover the data range', () => {
		const scale = niceTicks(3, 97, 4);
		expect(scale.min).toBeLessThanOrEqual(3);
		expect(scale.max).toBeGreaterThanOrEqual(97);
		expect(scale.ticks.length).toBeGreaterThan(2);
		expect(scale.ticks[0]).toBe(scale.min);
	});

	it('builds line and closed area SVG paths', () => {
		const points: ChartPoint[] = [
			{ x: 0, y: 10 },
			{ x: 50, y: 4 },
			{ x: 100, y: 8 }
		];
		const line = linePath(points, true);
		expect(line.startsWith('M 0 10')).toBe(true);
		expect(line).toContain('C');
		const area = areaPath(points, 20, true);
		expect(area.endsWith('Z')).toBe(true);
		expect(area).toContain('L 100 20');
	});

	it('builds a valid arc path for gauges', () => {
		const path = arcPath(100, 100, 78, 135, 405);
		expect(path.startsWith('M ')).toBe(true);
		expect(path).toContain(' A 78 78');
	});

	it('maps semantic chart colors to AvelixUI CSS variables', () => {
		expect(chartColor('primary')).toContain('--avelix-primary');
		expect(chartColor('danger')).toContain('--avelix-danger');
		expect(chartColorSoft('success', 0.2)).toContain('color-mix');
	});

	it('formats compact values for axes', () => {
		expect(formatCompact(1200)).toBe('1.2k');
		expect(formatCompact(2_400_000)).toBe('2.4M');
	});
});
