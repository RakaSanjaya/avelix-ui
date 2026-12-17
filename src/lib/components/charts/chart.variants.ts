import type { SlotsToClasses } from '../../types/shared.js';

export const chartAxisClass = 'text-[10px] leading-none tabular-nums text-default-400';

export const chartGridClass = 'stroke-divider/55';

export const chartFrameClass = 'relative w-full text-foreground';

export const chartTooltipClass =
	'pointer-events-none absolute z-30 min-w-[156px] rounded-medium border border-divider/60 bg-content1/95 px-3 py-2 text-tiny shadow-large backdrop-blur-xl backdrop-saturate-150 transition-all duration-150';

export type ChartSlots =
	| 'base'
	| 'header'
	| 'legend'
	| 'plot'
	| 'axis'
	| 'tooltip'
	| 'footer';
export type ChartClassNames = SlotsToClasses<ChartSlots>;
