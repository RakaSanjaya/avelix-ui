// Utilities & Types
export { cn, twMerge } from './utils/cn.js';
export { tv, type VariantProps } from './utils/tv.js';
export { resolveSlotClasses } from './utils/slot-props.js';
export type {
	AvelixUIColor,
	AvelixUISize,
	AvelixUIRadius,
	AvelixUIVariant,
	AvelixUILabelPlacement,
	AvelixUIInputVariant,
	AvelixUIShadow,
	AvelixUIOrientation,
	AvelixUIPlacement,
	SlotsToClasses
} from './types/shared.js';

// Actions
export { ripple, type RippleOptions } from './actions/ripple.svelte.js';
export { autoResize, type AutoResizeOptions } from './actions/auto-resize.js';
export { clickOutside } from './actions/click-outside.js';

// Theme & Layout
export * from './components/theme-provider/index.js';
export * from './components/surface/index.js';
export * from './components/divider/index.js';
export * from './components/spacer/index.js';
export * from './components/scroll-shadow/index.js';
export * from './components/split-pane/index.js';

// Actions & Feedback
export * from './components/spinner/index.js';
export * from './components/button/index.js';
export * from './components/toggle-button/index.js';
export * from './components/progress/index.js';
export * from './components/circular-progress/index.js';
export * from './components/skeleton/index.js';
export * from './components/badge/index.js';
export * from './components/chip/index.js';
export * from './components/tag-group/index.js';
export * from './components/code/index.js';
export * from './components/snippet/index.js';
export * from './components/kbd/index.js';
export * from './components/alert/index.js';
export * from './components/link/index.js';

// Data Display & Navigation
export * from './components/avatar/index.js';
export * from './components/user/index.js';
export * from './components/profile-card/index.js';
export * from './components/card/index.js';
export * from './components/chat/index.js';
export * from './components/chat-message/index.js';
export * from './components/chat-input/index.js';
export * from './components/chat-typing/index.js';
export * from './components/chat-tool-call/index.js';
export * from './components/chat-prompt-suggestions/index.js';
export * from './components/chat-attachment/index.js';
export * from './components/stat-card/index.js';
export * from './components/charts/index.js';
export * from './components/empty-state/index.js';
export * from './components/timeline/index.js';
export * from './components/image/index.js';
export * from './components/breadcrumbs/index.js';
export * from './components/pagination/index.js';
export * from './components/tabs/index.js';
export * from './components/accordion/index.js';
export * from './components/navbar/index.js';
export * from './components/sidebar/index.js';
export * from './components/stepper/index.js';
export * from './components/toolbar/index.js';

// Forms & Inputs
export * from './components/form/index.js';
export * from './components/input/index.js';
export * from './components/search-field/index.js';
export * from './components/textarea/index.js';
export * from './components/number-input/index.js';
export * from './components/input-otp/index.js';
export * from './components/checkbox/index.js';
export * from './components/radio/index.js';
export * from './components/switch/index.js';
export * from './components/slider/index.js';
export * from './components/dropzone/index.js';

// Overlays & Collections
export * from './components/modal/index.js';
export * from './components/command-palette/index.js';
export * from './components/alert-dialog/index.js';
export * from './components/drawer/index.js';
export * from './components/popover/index.js';
export * from './components/tooltip/index.js';
export * from './components/toast/index.js';
export * from './components/listbox/index.js';
export * from './components/dropdown/index.js';
export * from './components/context-menu/index.js';
export * from './components/select/index.js';
export * from './components/autocomplete/index.js';
export * from './components/table/index.js';

// Date & Time
export * from './components/calendar/index.js';
export * from './components/range-calendar/index.js';
export * from './components/date-input/index.js';
export * from './components/time-input/index.js';
export * from './components/date-picker/index.js';
export * from './components/date-range-picker/index.js';
