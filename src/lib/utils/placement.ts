import type { AvelixUIPlacement } from '../types/shared.js';

export type FloatingSide = 'top' | 'bottom' | 'left' | 'right';
export type FloatingAlign = 'start' | 'center' | 'end';

export function mapPlacement(placement: AvelixUIPlacement = 'bottom'): {
	side: FloatingSide;
	align: FloatingAlign;
} {
	const [side, align] = placement.split('-') as [FloatingSide, FloatingAlign | undefined];
	return {
		side: side ?? 'bottom',
		align: align ?? 'center'
	};
}
