import type { AvelixUIColor } from '../../types/shared.js';

export type ChartColor = AvelixUIColor;

export interface ChartSeries {
	name: string;
	data: number[];
	color?: ChartColor;
}

export interface ChartDatum {
	label: string;
	value: number;
	color?: ChartColor;
}

export interface FunnelStage {
	label: string;
	value: number;
	color?: ChartColor;
}

export interface ScatterPoint {
	x: number;
	y: number;
	label?: string;
	size?: number;
	color?: ChartColor;
}

export interface HeatmapCell {
	row: string;
	column: string;
	value: number;
}

export interface RadarSeries extends ChartSeries {
	color?: ChartColor;
}
