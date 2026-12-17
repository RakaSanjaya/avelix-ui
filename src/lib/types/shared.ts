export type AvelixUIColor =
	| 'default'
	| 'primary'
	| 'secondary'
	| 'success'
	| 'warning'
	| 'danger';

export type AvelixUISize = 'sm' | 'md' | 'lg';

export type AvelixUIRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';

export type AvelixUIVariant =
	| 'solid'
	| 'bordered'
	| 'light'
	| 'flat'
	| 'faded'
	| 'shadow'
	| 'ghost';

export type AvelixUILabelPlacement = 'inside' | 'outside' | 'outside-left';

export type AvelixUIInputVariant = 'flat' | 'bordered' | 'faded' | 'underlined';

export type AvelixUIShadow = 'none' | 'sm' | 'md' | 'lg';

export type AvelixUIOrientation = 'horizontal' | 'vertical';

export type AvelixUIPlacement =
	| 'top'
	| 'bottom'
	| 'right'
	| 'left'
	| 'top-start'
	| 'top-end'
	| 'bottom-start'
	| 'bottom-end'
	| 'left-start'
	| 'left-end'
	| 'right-start'
	| 'right-end';

export type SlotsToClasses<S extends string> = Partial<Record<S, string>>;
