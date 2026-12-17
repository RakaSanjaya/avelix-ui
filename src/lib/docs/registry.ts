export interface PropDoc {
	name: string;
	type: string;
	default?: string;
	description: string;
}

export interface ComponentDocMeta {
	slug: string;
	name: string;
	category:
		| 'Theme & Layout'
		| 'Actions & Feedback'
		| 'Data Display'
		| 'AI & Chat'
		| 'Navigation'
		| 'Forms & Inputs'
		| 'Date & Time'
		| 'Overlays & Collections';
	tag?: 'New' | 'Updated' | 'Interactive';
	description: string;
	anatomy: string[];
	slots: string[];
	props: PropDoc[];
	usageCode: string;
	playground?: {
		variants?: string[];
		colors?: boolean;
		sizes?: boolean;
		radii?: string[];
		states?: Array<'isDisabled' | 'isLoading' | 'isInvalid' | 'isClearable' | 'isRequired'>;
	};
}

export const DOC_CATEGORIES: Array<ComponentDocMeta['category']> = [
	'Forms & Inputs',
	'Actions & Feedback',
	'Data Display',
	'AI & Chat',
	'Navigation',
	'Overlays & Collections',
	'Date & Time',
	'Theme & Layout'
];

export const COMPONENT_DOCS: ComponentDocMeta[] = [
	// === FORMS & INPUTS ===
	{
		slug: 'number-input',
		name: 'NumberInput',
		category: 'Forms & Inputs',
		tag: 'Updated',
		description:
			'A number input allows users to enter, increment, or decrement numeric values with Intl.NumberFormat formatting and keyboard stepper support.',
		anatomy: ['NumberInput', 'Label', 'InputWrapper', 'Input', 'StepperWrapper (Increment / Decrement)', 'Description / FieldError'],
		slots: ['base', 'label', 'mainWrapper', 'inputWrapper', 'innerWrapper', 'input', 'clearButton', 'helperWrapper', 'description', 'errorMessage'],
		playground: {
			variants: ['flat', 'bordered', 'faded', 'underlined'],
			colors: true,
			sizes: true,
			radii: ['none', 'sm', 'md', 'lg', 'full'],
			states: ['isDisabled', 'isInvalid', 'isClearable', 'isRequired']
		},
		props: [
			{ name: 'value', type: 'number | undefined', default: 'undefined', description: 'Bindable numeric value.' },
			{ name: 'minValue', type: 'number', default: '-Infinity', description: 'Minimum allowed value.' },
			{ name: 'maxValue', type: 'number', default: 'Infinity', description: 'Maximum allowed value.' },
			{ name: 'step', type: 'number', default: '1', description: 'Increment/decrement step amount.' },
			{ name: 'formatOptions', type: 'Intl.NumberFormatOptions', default: 'undefined', description: 'Intl formatting (currency, percent, decimal).' },
			{ name: 'variant', type: "'flat' | 'bordered' | 'faded' | 'underlined'", default: "'flat'", description: 'Visual input style.' },
			{ name: 'hideStepper', type: 'boolean', default: 'false', description: 'Hides the increment/decrement buttons.' }
		],
		usageCode: `<script lang="ts">
  import { NumberInput } from "avelix-ui";
  let width = $state<number | undefined>(1024);
</script>

<NumberInput
  label="Width"
  bind:value={width}
  minValue={0}
  maxValue={4096}
  step={16}
  variant="bordered"
/>`
	},
	{
		slug: 'input',
		name: 'Input',
		category: 'Forms & Inputs',
		description: 'Versatile text field supporting floating/outside labels, clear button, adornments, and validation states.',
		anatomy: ['Input', 'Label', 'InputWrapper', 'StartContent', 'NativeInput', 'ClearButton', 'EndContent', 'HelperWrapper'],
		slots: ['base', 'label', 'mainWrapper', 'inputWrapper', 'innerWrapper', 'input', 'clearButton', 'helperWrapper', 'description', 'errorMessage'],
		playground: {
			variants: ['flat', 'bordered', 'faded', 'underlined'],
			colors: true,
			sizes: true,
			radii: ['none', 'sm', 'md', 'lg', 'full'],
			states: ['isDisabled', 'isInvalid', 'isClearable', 'isRequired']
		},
		props: [
			{ name: 'value', type: 'string', default: "''", description: 'Bindable text value.' },
			{ name: 'label', type: 'string | Snippet', default: 'undefined', description: 'Field label.' },
			{ name: 'labelPlacement', type: "'inside' | 'outside' | 'outside-left'", default: "'inside'", description: 'Position of the label.' },
			{ name: 'variant', type: "'flat' | 'bordered' | 'faded' | 'underlined'", default: "'flat'", description: 'AvelixUI input surface style.' },
			{ name: 'isClearable', type: 'boolean', default: 'false', description: 'Shows a clear button when filled.' }
		],
		usageCode: `<script lang="ts">
  import { Input } from "avelix-ui";
  let email = $state("");
</script>

<Input
  label="Email"
  placeholder="you@example.com"
  variant="bordered"
  color="primary"
  isClearable
  bind:value={email}
/>`
	},
	{
		slug: 'search-field',
		name: 'SearchField',
		category: 'Forms & Inputs',
		description: 'Specialized search input with leading search icon, Escape-to-clear, and Enter submit callback.',
		anatomy: ['Input (type="search")', 'SearchIcon', 'ClearButton'],
		slots: ['base', 'label', 'inputWrapper', 'input', 'clearButton'],
		playground: {
			variants: ['flat', 'bordered', 'faded', 'underlined'],
			colors: true,
			sizes: true,
			states: ['isDisabled', 'isClearable']
		},
		props: [
			{ name: 'value', type: 'string', default: "''", description: 'Bindable search query.' },
			{ name: 'onSearch', type: '(value: string) => void', default: 'undefined', description: 'Triggered when pressing Enter.' }
		],
		usageCode: `<SearchField label="Search docs" placeholder="Type keywords..." variant="flat" />`
	},
	{
		slug: 'textarea',
		name: 'Textarea',
		category: 'Forms & Inputs',
		description: 'Multi-line text input with automatic row resizing powered by use:autoResize.',
		anatomy: ['Textarea', 'Label', 'InputWrapper', 'HelperWrapper'],
		slots: ['base', 'label', 'inputWrapper', 'innerWrapper', 'input', 'description', 'errorMessage'],
		playground: {
			variants: ['flat', 'bordered', 'faded', 'underlined'],
			colors: true,
			states: ['isDisabled', 'isInvalid']
		},
		props: [
			{ name: 'value', type: 'string', default: "''", description: 'Bindable multi-line value.' },
			{ name: 'minRows', type: 'number', default: '3', description: 'Minimum visible rows.' },
			{ name: 'maxRows', type: 'number', default: '8', description: 'Maximum rows before scrolling.' },
			{ name: 'disableAutosize', type: 'boolean', default: 'false', description: 'Disables height autosizing.' }
		],
		usageCode: `<Textarea label="Description" placeholder="Enter your project description..." variant="bordered" />`
	},
	{
		slug: 'input-otp',
		name: 'InputOtp',
		category: 'Forms & Inputs',
		description: 'Segmented one-time password input with blinking caret, paste support, and password masking.',
		anatomy: ['InputOtp', 'SegmentWrapper', 'Segment[]', 'Caret'],
		slots: ['base', 'segmentWrapper', 'segment', 'caret', 'passwordChar', 'helperWrapper'],
		playground: {
			variants: ['flat', 'bordered', 'faded', 'underlined'],
			colors: true,
			sizes: true,
			radii: ['none', 'sm', 'md', 'lg', 'full'],
			states: ['isDisabled', 'isInvalid']
		},
		props: [
			{ name: 'length', type: 'number', default: '4', description: 'Number of OTP character slots.' },
			{ name: 'value', type: 'string', default: "''", description: 'Bindable OTP string.' },
			{ name: 'type', type: "'text' | 'password'", default: "'text'", description: 'Masks characters when set to password.' },
			{ name: 'onComplete', type: '(code: string) => void', default: 'undefined', description: 'Called when all slots are filled.' }
		],
		usageCode: `<InputOtp length={6} variant="bordered" color="primary" />`
	},
	{
		slug: 'checkbox',
		name: 'Checkbox',
		category: 'Forms & Inputs',
		description: 'Accessible checkbox with animated SVG checkmark stroke, indeterminate state, and lineThrough label.',
		anatomy: ['Checkbox', 'Wrapper', 'CheckIcon', 'Label'],
		slots: ['base', 'wrapper', 'icon', 'label'],
		playground: { colors: true, sizes: true, radii: ['none', 'sm', 'md', 'lg', 'full'], states: ['isDisabled', 'isInvalid'] },
		props: [
			{ name: 'isSelected', type: 'boolean', default: 'false', description: 'Bindable checked state.' },
			{ name: 'isIndeterminate', type: 'boolean', default: 'false', description: 'Indeterminate dash state.' },
			{ name: 'lineThrough', type: 'boolean', default: 'false', description: 'Strikes through label when selected.' }
		],
		usageCode: `<Checkbox isSelected color="primary">Subscribe to updates</Checkbox>`
	},
	{
		slug: 'checkbox-group',
		name: 'CheckboxGroup',
		category: 'Forms & Inputs',
		description: 'Manages multi-select checkbox arrays with shared color, size, orientation, and validation messages.',
		anatomy: ['CheckboxGroup', 'GroupLabel', 'Wrapper', 'Checkbox[]'],
		slots: ['base', 'label', 'wrapper', 'description', 'errorMessage'],
		playground: { colors: true, sizes: true, states: ['isDisabled', 'isInvalid'] },
		props: [
			{ name: 'value', type: 'string[]', default: '[]', description: 'Bindable array of selected values.' },
			{ name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Layout axis.' }
		],
		usageCode: `<CheckboxGroup label="Select cities" orientation="horizontal">
  <Checkbox value="jkt">Jakarta</Checkbox>
  <Checkbox value="bdg">Bandung</Checkbox>
</CheckboxGroup>`
	},
	{
		slug: 'radio',
		name: 'Radio & RadioGroup',
		category: 'Forms & Inputs',
		description: 'Mutually exclusive radio options with animated inner dot and optional per-item descriptions.',
		anatomy: ['RadioGroup', 'Radio', 'Wrapper', 'Control', 'LabelWrapper', 'Description'],
		slots: ['base', 'wrapper', 'control', 'labelWrapper', 'label', 'description'],
		playground: { colors: true, sizes: true, states: ['isDisabled', 'isInvalid'] },
		props: [
			{ name: 'value', type: 'string', default: "''", description: 'Bindable selected radio value.' },
			{ name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Layout orientation.' }
		],
		usageCode: `<RadioGroup label="Select plan" value="pro">
  <Radio value="free" description="Free forever">Starter</Radio>
  <Radio value="pro" description="Unlimited seats">Pro</Radio>
</RadioGroup>`
	},
	{
		slug: 'switch',
		name: 'Switch',
		category: 'Forms & Inputs',
		description: 'AvelixUI signature toggle switch with spring thumb stretch on press and thumbIcon/track content slots.',
		anatomy: ['Switch', 'Wrapper', 'StartContent', 'Thumb', 'ThumbIcon', 'EndContent', 'Label'],
		slots: ['base', 'wrapper', 'thumb', 'startContent', 'endContent', 'thumbIcon', 'label'],
		playground: { colors: true, sizes: true, states: ['isDisabled'] },
		props: [
			{ name: 'isSelected', type: 'boolean', default: 'false', description: 'Bindable switch state.' },
			{ name: 'thumbIcon', type: 'Snippet<[{ isSelected: boolean }]>', default: 'undefined', description: 'Icon rendered inside thumb.' }
		],
		usageCode: `<Switch isSelected color="success">Automatic backups</Switch>`
	},
	{
		slug: 'slider',
		name: 'Slider',
		category: 'Forms & Inputs',
		description: 'Single or dual-thumb range slider with step ticks, marks, currency formatting, and drag tooltip.',
		anatomy: ['Slider', 'LabelWrapper', 'TrackWrapper', 'Track', 'Filler', 'Thumb[]', 'Marks'],
		slots: ['base', 'labelWrapper', 'label', 'value', 'trackWrapper', 'track', 'filler', 'thumb', 'step', 'mark'],
		playground: { colors: true, sizes: true, states: ['isDisabled'] },
		props: [
			{ name: 'value', type: 'number | number[]', default: '0', description: 'Single number or [min, max] range.' },
			{ name: 'step', type: 'number', default: '1', description: 'Snap increment.' },
			{ name: 'showSteps', type: 'boolean', default: 'false', description: 'Renders step tick dots along track.' },
			{ name: 'showTooltip', type: 'boolean', default: 'false', description: 'Shows live value badge while dragging.' }
		],
		usageCode: `<Slider label="Volume" value={60} showSteps step={10} color="primary" />`
	},
	{
		slug: 'select',
		name: 'Select',
		category: 'Forms & Inputs',
		tag: 'Updated',
		description: 'Single or multiple option dropdown selector with built-in searchable popover mode (isSearchable), ScrollShadow menu, and custom renderValue snippet.',
		anatomy: ['Select', 'Trigger', 'Value', 'SelectorIcon', 'PopoverContent', 'SearchInput?', 'SelectSection', 'SelectItem'],
		slots: ['base', 'label', 'trigger', 'value', 'selectorIcon', 'popoverContent', 'searchInput', 'emptyContent'],
		playground: {
			variants: ['flat', 'bordered', 'faded', 'underlined'],
			colors: true,
			sizes: true,
			radii: ['none', 'sm', 'md', 'lg', 'full'],
			states: ['isDisabled', 'isInvalid', 'isRequired']
		},
		props: [
			{ name: 'selectionMode', type: "'single' | 'multiple'", default: "'single'", description: 'Selection mode.' },
			{ name: 'value', type: 'string | string[]', default: "''", description: 'Bindable selected key(s).' },
			{ name: 'items', type: 'SelectOptionItem[]', default: 'undefined', description: 'Data-driven option items.' },
			{ name: 'isSearchable', type: 'boolean', default: 'false', description: 'Shows a live search box inside the popover content to filter options.' },
			{ name: 'searchValue', type: 'string', default: "''", description: 'Bindable filter query inside the popover.' },
			{ name: 'searchPlaceholder', type: 'string', default: "'Search options...'", description: 'Placeholder for popover search input.' },
			{ name: 'emptyContent', type: 'string', default: "'No results found.'", description: 'Text displayed when search matches nothing.' }
		],
		usageCode: `<Select
  label="Framework"
  variant="bordered"
  isSearchable
  searchPlaceholder="Filter frameworks..."
  bind:value
  items={[
    { value: "svelte", label: "Svelte 5" },
    { value: "kit", label: "SvelteKit" }
  ]}
/>`
	},
	{
		slug: 'autocomplete',
		name: 'Autocomplete',
		category: 'Forms & Inputs',
		description: 'Searchable combobox filtering options live as you type with clear button and empty state.',
		anatomy: ['Autocomplete', 'InputWrapper', 'Input', 'ClearButton', 'Trigger', 'PopoverContent'],
		slots: ['base', 'label', 'inputWrapper', 'input', 'clearButton'],
		playground: { variants: ['flat', 'bordered', 'faded', 'underlined'], colors: true, sizes: true, states: ['isDisabled'] },
		props: [
			{ name: 'value', type: 'string', default: "''", description: 'Selected item value.' },
			{ name: 'inputValue', type: 'string', default: "''", description: 'Live text filter query.' },
			{ name: 'items', type: 'AutocompleteOption[]', default: '[]', description: 'List of options to filter.' }
		],
		usageCode: `<Autocomplete label="Country" items={[{ value: "id", label: "Indonesia" }]} />`
	},
	{
		slug: 'form',
		name: 'Form & Field Primitives',
		category: 'Forms & Inputs',
		description: 'Form container distributing server/client validationErrors plus Fieldset, Label, Description, and FieldError.',
		anatomy: ['Form', 'Fieldset', 'Label', 'Description', 'FieldError'],
		slots: ['base'],
		props: [
			{ name: 'validationErrors', type: 'Record<string, string | string[]>', default: 'undefined', description: 'Maps field names to error messages.' },
			{ name: 'validationBehavior', type: "'native' | 'aria'", default: "'native'", description: 'Validation mode.' }
		],
		usageCode: `<Form validationErrors={{ email: "Invalid email" }}>
  <Input name="email" label="Email" />
</Form>`
	},
	{
		slug: 'dropzone',
		name: 'Dropzone',
		category: 'Forms & Inputs',
		tag: 'New',
		description: 'Drag-and-drop file upload zone with MIME/extension filtering, file size validation, and removable file queue.',
		anatomy: ['Dropzone', 'Input[type=file]', 'DropArea', 'FileList'],
		slots: ['base', 'dropArea', 'iconBadge', 'fileList', 'fileRow'],
		playground: { states: ['isDisabled', 'isInvalid'] },
		props: [
			{ name: 'files', type: 'File[]', default: '[]', description: 'Bindable array of accepted files.' },
			{ name: 'accept', type: 'string', default: 'undefined', description: 'Comma-separated extensions or MIME patterns (e.g. ".png,.jpg,image/*").' },
			{ name: 'multiple', type: 'boolean', default: 'true', description: 'Allow selecting multiple files.' },
			{ name: 'maxSizeBytes', type: 'number', default: 'undefined', description: 'Max file size per file in bytes.' },
			{ name: 'onReject', type: '(rejected) => void', default: 'undefined', description: 'Fires when files fail accept/size checks.' }
		],
		usageCode: `<Dropzone bind:files accept="image/*,.pdf" maxSizeBytes={5 * 1024 * 1024} />`
	},

	// === ACTIONS & FEEDBACK ===
	{
		slug: 'button',
		name: 'Button & ButtonGroup',
		category: 'Actions & Feedback',
		description: 'Interactive button with 7 AvelixUI variants, colored shadow glow, pointer-origin ripple, and loading spinner.',
		anatomy: ['Button', 'StartContent', 'Spinner', 'Children', 'EndContent', 'Ripple'],
		slots: ['base'],
		playground: {
			variants: ['solid', 'bordered', 'light', 'flat', 'faded', 'shadow', 'ghost'],
			colors: true,
			sizes: true,
			radii: ['none', 'sm', 'md', 'lg', 'full'],
			states: ['isDisabled', 'isLoading']
		},
		props: [
			{ name: 'variant', type: "'solid' | 'bordered' | 'light' | 'flat' | 'faded' | 'shadow' | 'ghost'", default: "'solid'", description: 'AvelixUI button style.' },
			{ name: 'color', type: "'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'", default: "'default'", description: 'Semantic color.' },
			{ name: 'isLoading', type: 'boolean', default: 'false', description: 'Shows Spinner and disables clicks.' },
			{ name: 'isIconOnly', type: 'boolean', default: 'false', description: 'Square aspect ratio for icon buttons.' }
		],
		usageCode: `<Button color="primary" variant="shadow">Get Started</Button>`
	},
	{
		slug: 'toggle-button',
		name: 'ToggleButton & Group',
		category: 'Actions & Feedback',
		description: 'Two-state pressable button and roving-focus ToggleButtonGroup for toolbars and view switchers.',
		anatomy: ['ToggleButtonGroup', 'ToggleButton'],
		slots: ['base'],
		playground: { colors: true, sizes: true, states: ['isDisabled'] },
		props: [
			{ name: 'isSelected', type: 'boolean', default: 'false', description: 'Bindable pressed state.' },
			{ name: 'type', type: "'single' | 'multiple'", default: "'single'", description: 'Group selection mode.' }
		],
		usageCode: `<ToggleButton color="secondary">Pinned</ToggleButton>`
	},
	{
		slug: 'spinner',
		name: 'Spinner',
		category: 'Actions & Feedback',
		description: '6 pure-CSS animated loading indicators: default, simple, gradient, wave, dots, and 12-bar spinner.',
		anatomy: ['Spinner', 'Wrapper', 'Indicator', 'Label'],
		slots: ['base', 'wrapper', 'circle1', 'circle2', 'dots', 'label'],
		playground: { variants: ['default', 'simple', 'gradient', 'wave', 'dots', 'spinner'], colors: true, sizes: true },
		props: [
			{ name: 'variant', type: "'default' | 'simple' | 'gradient' | 'wave' | 'dots' | 'spinner'", default: "'default'", description: 'Animation style.' },
			{ name: 'label', type: 'string', default: 'undefined', description: 'Optional status text.' }
		],
		usageCode: `<Spinner variant="gradient" color="primary" label="Loading..." />`
	},
	{
		slug: 'progress',
		name: 'Progress',
		category: 'Actions & Feedback',
		description: 'Accessible linear progress bar supporting determinate values, striped animation, and indeterminate state.',
		anatomy: ['Progress', 'LabelWrapper', 'Track', 'Indicator'],
		slots: ['base', 'labelWrapper', 'label', 'value', 'track', 'indicator'],
		playground: { colors: true, sizes: true, radii: ['none', 'sm', 'md', 'lg', 'full'] },
		props: [
			{ name: 'value', type: 'number', default: '0', description: 'Current progress value.' },
			{ name: 'isIndeterminate', type: 'boolean', default: 'false', description: 'Continuous indeterminate motion.' },
			{ name: 'isStriped', type: 'boolean', default: 'false', description: 'Diagonal striped indicator.' }
		],
		usageCode: `<Progress label="Downloading..." value={68} showValueLabel color="primary" />`
	},
	{
		slug: 'circular-progress',
		name: 'CircularProgress',
		category: 'Actions & Feedback',
		description: 'Radial SVG progress indicator with centered formatted percentage label.',
		anatomy: ['CircularProgress', 'SvgWrapper', 'Track', 'Indicator', 'Value', 'Label'],
		slots: ['base', 'svgWrapper', 'svg', 'track', 'indicator', 'value', 'label'],
		playground: { colors: true, sizes: true },
		props: [
			{ name: 'value', type: 'number | undefined', default: 'undefined', description: 'Determinate value (indeterminate if omitted).' },
			{ name: 'showValueLabel', type: 'boolean', default: 'false', description: 'Renders value inside the ring.' }
		],
		usageCode: `<CircularProgress value={75} showValueLabel color="success" size="lg" />`
	},
	{
		slug: 'skeleton',
		name: 'Skeleton',
		category: 'Actions & Feedback',
		description: 'Shimmering placeholder mask that smoothly reveals loaded content when isLoaded becomes true.',
		anatomy: ['Skeleton', 'Content'],
		slots: ['base', 'content'],
		props: [{ name: 'isLoaded', type: 'boolean', default: 'false', description: 'Reveals child content when true.' }],
		usageCode: `<Skeleton class="rounded-lg w-48 h-10"><div class="h-10">Content</div></Skeleton>`
	},
	{
		slug: 'alert',
		name: 'Alert',
		category: 'Actions & Feedback',
		description: 'Contextual banner for status messages with automatic semantic icon and dismiss button.',
		anatomy: ['Alert', 'IconWrapper', 'MainWrapper', 'Title', 'Description', 'CloseButton'],
		slots: ['base', 'mainWrapper', 'title', 'description', 'iconWrapper', 'alertIcon', 'closeButton'],
		playground: { variants: ['flat', 'solid', 'faded', 'bordered'], colors: true, radii: ['none', 'sm', 'md', 'lg', 'full'] },
		props: [
			{ name: 'title', type: 'string | Snippet', default: 'undefined', description: 'Alert heading.' },
			{ name: 'description', type: 'string | Snippet', default: 'undefined', description: 'Supporting details.' },
			{ name: 'isClosable', type: 'boolean', default: 'false', description: 'Displays close button.' }
		],
		usageCode: `<Alert color="success" variant="flat" title="Success" description="Deployment finished." isClosable />`
	},
	{
		slug: 'badge',
		name: 'Badge',
		category: 'Actions & Feedback',
		description: 'Notification count or dot marker positioned on any corner of an Avatar or Button.',
		anatomy: ['Badge', 'Children', 'BadgeMarker'],
		slots: ['base', 'badge'],
		playground: { variants: ['solid', 'flat', 'faded', 'shadow'], colors: true, sizes: true },
		props: [
			{ name: 'content', type: 'string | number | Snippet', default: 'undefined', description: 'Badge text or number.' },
			{ name: 'placement', type: "'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'", default: "'top-right'", description: 'Corner placement.' },
			{ name: 'isDot', type: 'boolean', default: 'false', description: 'Renders a compact status dot.' }
		],
		usageCode: `<Badge content={5} color="danger"><Avatar name="User" /></Badge>`
	},
	{
		slug: 'chip',
		name: 'Chip & TagGroup',
		category: 'Actions & Feedback',
		description: 'Compact pill element for tags, status dots, and removable filter collections.',
		anatomy: ['Chip', 'Avatar / Dot', 'Content', 'CloseButton'],
		slots: ['base', 'content', 'dot', 'avatar', 'closeButton'],
		playground: { variants: ['solid', 'bordered', 'light', 'flat', 'faded', 'shadow', 'dot'], colors: true, sizes: true, radii: ['none', 'sm', 'md', 'lg', 'full'] },
		props: [
			{ name: 'variant', type: "'solid' | 'bordered' | 'light' | 'flat' | 'faded' | 'shadow' | 'dot'", default: "'solid'", description: 'Chip style.' },
			{ name: 'onClose', type: '(e: MouseEvent) => void', default: 'undefined', description: 'Shows dismiss icon when provided.' }
		],
		usageCode: `<Chip color="primary" variant="flat">Svelte 5</Chip>`
	},

	// === DATA DISPLAY ===
	{
		slug: 'avatar',
		name: 'Avatar & AvatarGroup',
		category: 'Data Display',
		description: 'User profile picture with automatic initials fallback, bordered ring, and stacked AvatarGroup.',
		anatomy: ['Avatar', 'Img', 'Fallback', 'Name', 'AvatarGroupCount'],
		slots: ['base', 'img', 'fallback', 'name', 'icon'],
		playground: { colors: true, sizes: true, radii: ['none', 'sm', 'md', 'lg', 'full'] },
		props: [
			{ name: 'src', type: 'string', default: 'undefined', description: 'Image URL.' },
			{ name: 'name', type: 'string', default: 'undefined', description: 'Used to generate fallback initials.' },
			{ name: 'isBordered', type: 'boolean', default: 'false', description: 'Adds AvelixUI offset ring.' }
		],
		usageCode: `<Avatar name="Jane Doe" isBordered color="primary" />`
	},
	{
		slug: 'user',
		name: 'User',
		category: 'Data Display',
		description: 'Compact identity display pairing Avatar with primary name and secondary description.',
		anatomy: ['User', 'Avatar', 'Wrapper', 'Name', 'Description'],
		slots: ['base', 'wrapper', 'name', 'description'],
		props: [
			{ name: 'name', type: 'string | Snippet', default: 'required', description: 'Display name.' },
			{ name: 'description', type: 'string | Snippet', default: 'undefined', description: 'Subtitle or handle.' }
		],
		usageCode: `<User name="Zoey Lang" description="@zoeylang" avatarProps={{ color: "secondary" }} />`
	},
	{
		slug: 'profile-card',
		name: 'ProfileCard',
		category: 'Data Display',
		tag: 'New',
		description: 'Rich profile card with cover, avatar, presence dot, verification badge, compact stats, and action slot.',
		anatomy: ['ProfileCard', 'Cover', 'Avatar', 'PresenceDot', 'Name', 'VerifiedBadge', 'Stats', 'Actions'],
		slots: ['base', 'cover', 'avatar', 'body', 'name', 'description', 'stats', 'stat', 'actions'],
		playground: { colors: true, radii: ['none', 'sm', 'md', 'lg', 'full'] },
		props: [
			{ name: 'name', type: 'string', default: 'required', description: 'Profile display name.' },
			{ name: 'description', type: 'string', default: 'undefined', description: 'Role, handle, or short bio.' },
			{ name: 'src', type: 'string', default: 'undefined', description: 'Avatar image URL.' },
			{ name: 'coverSrc', type: 'string', default: 'undefined', description: 'Optional cover image; falls back to a semantic gradient.' },
			{ name: 'status', type: "'online' | 'offline' | 'away' | 'busy'", default: 'undefined', description: 'Presence dot shown on the avatar.' },
			{ name: 'isVerified', type: 'boolean', default: 'false', description: 'Shows a check badge next to the name.' },
			{ name: 'stats', type: 'ProfileStat[]', default: '[]', description: 'Compact metrics rendered as a divided row.' },
			{ name: 'actions', type: 'Snippet', default: 'undefined', description: 'Action buttons such as Follow or Message.' },
			{ name: 'radius', type: 'AvelixUIRadius', default: "'lg'", description: 'Card corner radius.' }
		],
		usageCode: `<ProfileCard
  name="Jane Doe"
  description="Senior Design Engineer"
  src="/avatar.jpg"
  status="online"
  isVerified
  stats={[
    { label: "Projects", value: 24 },
    { label: "Followers", value: "12.8k" },
    { label: "Rating", value: "4.9" }
  ]}
/>`
	},
	{
		slug: 'card',
		name: 'Card',
		category: 'Data Display',
		description: 'Elevated container with Header, Body, Footer, pressable ripple physics, and frosted glass blur options.',
		anatomy: ['Card', 'Card.Header', 'Card.Body', 'Card.Footer'],
		slots: ['base', 'header', 'body', 'footer'],
		playground: { radii: ['none', 'sm', 'md', 'lg'], states: ['isDisabled'] },
		props: [
			{ name: 'shadow', type: "'none' | 'sm' | 'md' | 'lg'", default: "'md'", description: 'Elevation shadow.' },
			{ name: 'isPressable', type: 'boolean', default: 'false', description: 'Turns Card into ripple button.' },
			{ name: 'isBlurred', type: 'boolean', default: 'false', description: 'Translucent backdrop-blur surface.' }
		],
		usageCode: `<Card class="max-w-sm">
  <Card.Header class="font-semibold">AvelixUI Card</Card.Header>
  <Card.Body>Build faster with Svelte 5 and Tailwind CSS v4.</Card.Body>
</Card>`
	},
	{
		slug: 'image',
		name: 'Image',
		category: 'Data Display',
		description: 'Enhanced image with ambient isBlurred backdrop shadow, hover zoom, skeleton shimmer, and fallback.',
		anatomy: ['Wrapper', 'ZoomedWrapper', 'Img', 'BlurredImg'],
		slots: ['wrapper', 'zoomedWrapper', 'img', 'blurredImg'],
		props: [
			{ name: 'isBlurred', type: 'boolean', default: 'false', description: 'Duplicates image as a glowing ambient blur behind.' },
			{ name: 'isZoomed', type: 'boolean', default: 'false', description: 'Zooms smoothly on hover.' }
		],
		usageCode: `<Image width={240} isBlurred isZoomed src="https://avelix.com/images/hero-card-complete.jpeg" alt="AvelixUI" />`
	},
	{
		slug: 'code',
		name: 'Code',
		category: 'Data Display',
		description: 'Inline monospace code pill tinted with AvelixUI semantic colors.',
		anatomy: ['Code'],
		slots: ['base'],
		playground: { colors: true, sizes: true },
		props: [{ name: 'color', type: 'AvelixUIColor', default: "'default'", description: 'Tint color.' }],
		usageCode: `<Code color="primary">pnpm add avelix-ui</Code>`
	},
	{
		slug: 'snippet',
		name: 'Snippet',
		category: 'Data Display',
		description: 'Copyable CLI/code snippet box with animated Copy-to-Check icon feedback.',
		anatomy: ['Snippet', 'Symbol', 'Pre', 'CopyButton'],
		slots: ['base', 'pre', 'symbol', 'copyButton', 'checkIcon', 'copyIcon'],
		playground: { variants: ['flat', 'solid', 'bordered', 'shadow'], colors: true, sizes: true },
		props: [
			{ name: 'symbol', type: 'string', default: "'$'", description: 'Leading prompt symbol.' },
			{ name: 'hideCopyButton', type: 'boolean', default: 'false', description: 'Hides clipboard button.' }
		],
		usageCode: `<Snippet symbol="$" variant="bordered" color="primary">pnpm add avelix-ui</Snippet>`
	},
	{
		slug: 'kbd',
		name: 'Kbd',
		category: 'Data Display',
		description: '3D keycap badge mapping modifier names like command, shift, ctrl, and enter to accessible symbols.',
		anatomy: ['Kbd', 'Abbr[]', 'Content'],
		slots: ['base', 'abbr', 'content'],
		props: [{ name: 'keys', type: 'KbdKey | KbdKey[]', default: 'undefined', description: 'Key symbols to render.' }],
		usageCode: `<Kbd keys={["command", "shift"]}>K</Kbd>`
	},
	{
		slug: 'stat-card',
		name: 'StatCard',
		category: 'Data Display',
		tag: 'New',
		description: 'Dashboard KPI metric card with eight presentation variants, trend chips, progress rings, sparklines, and informative tooltips.',
		anatomy: ['StatCard', 'Label', 'Value', 'TrendChip', 'Sparkline', 'Progress', 'Tooltip'],
		slots: ['base', 'header', 'label', 'icon', 'value', 'trend', 'progress', 'footer'],
		props: [
			{ name: 'label', type: 'string', default: 'required', description: 'Metric label.' },
			{ name: 'value', type: 'string | number', default: 'required', description: 'Formatted primary KPI figure.' },
			{ name: 'variant', type: "'default' | 'compact' | 'icon' | 'progress' | 'comparison' | 'gradient' | 'mini' | 'ring'", default: "'default'", description: 'Presentation preset for the metric card.' },
			{ name: 'trend', type: "'up' | 'down' | 'neutral'", default: "'neutral'", description: 'Controls trend chip & sparkline intent color.' },
			{ name: 'changeLabel', type: 'string', default: 'undefined', description: 'Delta badge text (e.g. "+14.2%").' },
			{ name: 'sparkline', type: 'number[]', default: 'undefined', description: 'Numeric series rendered as an inline SVG sparkline.' },
			{ name: 'progress', type: 'number', default: 'undefined', description: 'Progress value for progress and ring variants.' },
			{ name: 'previousValue', type: 'string | number', default: 'undefined', description: 'Previous-period value for comparison layouts.' },
			{ name: 'tooltip', type: 'string | Snippet', default: 'undefined', description: 'Informative tooltip content shown when the card is hovered or focused.' },
			{ name: 'tooltipPlacement', type: 'AvelixUIPlacement', default: "'top'", description: 'Placement of the informational tooltip.' }
		],
		usageCode: `<StatCard label="Monthly Revenue" value="$48,290" trend="up" changeLabel="+18.4%" sparkline={[12, 18, 15, 24, 30, 38]} tooltip="Net revenue expansion across subscriptions and usage-based billing." />`
	},
	{
		slug: 'sparkline',
		name: 'Sparkline',
		category: 'Data Display',
		tag: 'New',
		description: 'Compact SVG trend line with optional area fill, sized for KPI cards and table cells.',
		anatomy: ['Sparkline', 'Line', 'Area'],
		slots: ['base'],
		props: [
			{ name: 'data', type: 'number[]', default: '[]', description: 'Series values.' },
			{ name: 'color', type: 'AvelixUIColor', default: "'primary'", description: 'Semantic line color.' },
			{ name: 'height', type: 'number', default: '40', description: 'Rendered height in pixels.' },
			{ name: 'showArea', type: 'boolean', default: 'true', description: 'Adds a soft area fill.' }
		],
		usageCode: `<Sparkline data={[12, 18, 15, 24, 30, 38]} color="success" height={48} />`
	},
	{
		slug: 'line-chart',
		name: 'LineChart',
		category: 'Data Display',
		tag: 'New',
		description: 'Responsive multi-series line chart with grid, legend, and pointer tooltip.',
		anatomy: ['LineChart', 'Legend', 'Grid', 'AxisLabels', 'Tooltip'],
		slots: ['base'],
		props: [
			{ name: 'series', type: 'ChartSeries[]', default: '[]', description: 'Named data series with optional semantic color.' },
			{ name: 'categories', type: 'string[]', default: '[]', description: 'X-axis labels.' },
			{ name: 'height', type: 'number', default: '240', description: 'Plot height in pixels.' },
			{ name: 'valueFormatter', type: '(value: number) => string', default: 'formatCompact', description: 'Axis and tooltip value formatter.' }
		],
		usageCode: `<LineChart
  categories={["Jan", "Feb", "Mar", "Apr"]}
  series={[{ name: "Users", color: "primary", data: [120, 180, 160, 240] }]}
/>`
	},
	{
		slug: 'area-chart',
		name: 'AreaChart',
		category: 'Data Display',
		tag: 'New',
		description: 'Multi-series area chart with soft fills, grid, legend, and hover tooltip.',
		anatomy: ['AreaChart', 'Legend', 'Grid', 'AxisLabels', 'Tooltip'],
		slots: ['base'],
		props: [
			{ name: 'series', type: 'ChartSeries[]', default: '[]', description: 'Named data series.' },
			{ name: 'categories', type: 'string[]', default: '[]', description: 'X-axis labels.' },
			{ name: 'height', type: 'number', default: '240', description: 'Plot height in pixels.' }
		],
		usageCode: `<AreaChart
  categories={["Jan", "Feb", "Mar"]}
  series={[{ name: "Revenue", color: "primary", data: [48, 56, 64] }]}
/>`
	},
	{
		slug: 'bar-chart',
		name: 'BarChart',
		category: 'Data Display',
		tag: 'New',
		description: 'Grouped, stacked, vertical, and horizontal bar chart built on the shared chart frame.',
		anatomy: ['BarChart', 'Legend', 'Bars', 'AxisLabels', 'Tooltip'],
		slots: ['base'],
		props: [
			{ name: 'series', type: 'ChartSeries[]', default: '[]', description: 'Named data series.' },
			{ name: 'categories', type: 'string[]', default: '[]', description: 'Category labels.' },
			{ name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Bar direction.' },
			{ name: 'stacked', type: 'boolean', default: 'false', description: 'Stacks series within each category.' }
		],
		usageCode: `<BarChart
  categories={["Q1", "Q2", "Q3"]}
  series={[{ name: "Direct", color: "primary", data: [32, 42, 48] }]}
/>`
	},
	{
		slug: 'donut-chart',
		name: 'DonutChart',
		category: 'Data Display',
		tag: 'New',
		description: 'Donut or pie distribution with center label, legend, and per-segment values.',
		anatomy: ['DonutChart', 'Ring', 'CenterLabel', 'Legend'],
		slots: ['base'],
		props: [
			{ name: 'data', type: 'ChartDatum[]', default: '[]', description: 'Labeled values with optional color.' },
			{ name: 'size', type: 'number', default: '220', description: 'Chart diameter in pixels.' },
			{ name: 'thickness', type: 'number', default: '28', description: 'Ring stroke width.' },
			{ name: 'centerLabel', type: 'string', default: 'undefined', description: 'Caption below the center value.' }
		],
		usageCode: `<DonutChart data={[
  { label: "Enterprise", value: 52, color: "primary" },
  { label: "Pro", value: 28, color: "secondary" }
]} centerLabel="MRR" />`
	},
	{
		slug: 'gauge-chart',
		name: 'GaugeChart',
		category: 'Data Display',
		tag: 'New',
		description: 'Radial gauge for goals and health scores with target marker and min/max labels.',
		anatomy: ['GaugeChart', 'Track', 'Indicator', 'TargetMarker', 'ValueLabel'],
		slots: ['base'],
		props: [
			{ name: 'value', type: 'number', default: '0', description: 'Current value.' },
			{ name: 'minValue', type: 'number', default: '0', description: 'Minimum value.' },
			{ name: 'maxValue', type: 'number', default: '100', description: 'Maximum value.' },
			{ name: 'target', type: 'number', default: 'undefined', description: 'Optional target marker.' }
		],
		usageCode: `<GaugeChart value={76} target={85} label="Quarterly goal" valueFormatter={(v) => \`\${v}%\`} />`
	},
	{
		slug: 'heatmap',
		name: 'Heatmap',
		category: 'Data Display',
		tag: 'New',
		description: 'Contribution heatmap with row/column labels, intensity legend, and native cell titles.',
		anatomy: ['Heatmap', 'RowLabels', 'ColumnLabels', 'Cells', 'Legend'],
		slots: ['base'],
		props: [
			{ name: 'rows', type: 'string[]', default: '[]', description: 'Row labels.' },
			{ name: 'columns', type: 'string[]', default: '[]', description: 'Column labels.' },
			{ name: 'values', type: 'number[][]', default: '[]', description: 'Row-major value matrix.' },
			{ name: 'color', type: 'AvelixUIColor', default: "'primary'", description: 'Cell intensity color.' }
		],
		usageCode: `<Heatmap
  rows={["Mon", "Tue", "Wed"]}
  columns={["W1", "W2", "W3"]}
  values={[[1, 2, 3], [2, 4, 5], [1, 3, 4]]}
/>`
	},
	{
		slug: 'radar-chart',
		name: 'RadarChart',
		category: 'Data Display',
		tag: 'New',
		description: 'Multi-axis radar chart for comparing product or team scorecards.',
		anatomy: ['RadarChart', 'Axes', 'Rings', 'SeriesPolygons', 'Legend'],
		slots: ['base'],
		props: [
			{ name: 'axes', type: 'string[]', default: '[]', description: 'Axis labels.' },
			{ name: 'series', type: 'ChartSeries[]', default: '[]', description: 'Series values aligned with axes.' },
			{ name: 'height', type: 'number', default: '260', description: 'Chart height in pixels.' }
		],
		usageCode: `<RadarChart
  axes={["Product", "Design", "Engineering"]}
  series={[{ name: "This quarter", color: "primary", data: [82, 74, 91] }]}
/>`
	},
	{
		slug: 'funnel-chart',
		name: 'FunnelChart',
		category: 'Data Display',
		tag: 'New',
		description: 'Stage-by-stage conversion funnel with drop-off percentages and semantic stage colors.',
		anatomy: ['FunnelChart', 'Stage', 'ConversionLabel', 'Bar'],
		slots: ['base'],
		props: [
			{ name: 'stages', type: 'FunnelStage[]', default: '[]', description: 'Ordered funnel stages.' },
			{ name: 'showConversion', type: 'boolean', default: 'true', description: 'Shows stage-over-stage conversion.' }
		],
		usageCode: `<FunnelChart stages={[
  { label: "Visitors", value: 48200, color: "primary" },
  { label: "Paid", value: 2910, color: "success" }
]} />`
	},
	{
		slug: 'scatter-chart',
		name: 'ScatterChart',
		category: 'Data Display',
		tag: 'New',
		description: 'X/Y scatter plot with responsive grid, accessible point buttons, and tooltip.',
		anatomy: ['ScatterChart', 'Grid', 'Points', 'AxisLabels', 'Tooltip'],
		slots: ['base'],
		props: [
			{ name: 'points', type: 'ScatterPoint[]', default: '[]', description: 'X/Y points with optional label, size, and color.' },
			{ name: 'xLabel', type: 'string', default: 'undefined', description: 'X-axis caption.' },
			{ name: 'yLabel', type: 'string', default: 'undefined', description: 'Y-axis caption.' }
		],
		usageCode: `<ScatterChart
  points={[
    { x: 18, y: 92, label: "Acme", color: "primary" },
    { x: 46, y: 78, label: "Atlas", color: "success" }
  ]}
  xLabel="Spend"
  yLabel="Retention"
/>`
	},
	{
		slug: 'empty-state',
		name: 'EmptyState',
		category: 'Data Display',
		tag: 'New',
		description: 'Consistent empty, zero-results, or onboarding placeholder with icon, title, description, and CTA actions.',
		anatomy: ['EmptyState', 'IconBadge', 'Title', 'Description', 'Actions'],
		slots: ['base'],
		playground: { variants: ['bordered', 'flat'] },
		props: [
			{ name: 'title', type: 'string', default: 'required', description: 'Headline text.' },
			{ name: 'description', type: 'string', default: 'undefined', description: 'Helpful guidance text.' },
			{ name: 'variant', type: "'bordered' | 'flat'", default: "'bordered'", description: 'Container border/background style.' },
			{ name: 'actions', type: 'Snippet', default: 'undefined', description: 'Primary/secondary action buttons.' }
		],
		usageCode: `<EmptyState title="No messages yet" description="Start a conversation or clear active filters." />`
	},
	{
		slug: 'timeline',
		name: 'Timeline',
		category: 'Data Display',
		tag: 'New',
		description: 'Vertical chronological feed for deployment history, audit logs, and activity milestones.',
		anatomy: ['Timeline', 'Timeline.Item[] (Dot / Title / Timestamp / Description)'],
		slots: ['base'],
		props: [
			{ name: 'title', type: 'string', default: 'required', description: 'Item heading on Timeline.Item.' },
			{ name: 'timestamp', type: 'string', default: 'undefined', description: 'Formatted date/time string.' },
			{ name: 'color', type: 'AvelixUIColor', default: "'primary'", description: 'Dot accent color.' }
		],
		usageCode: `<Timeline>
  <Timeline.Item title="Deployed v1.2" timestamp="2m ago" color="success" />
</Timeline>`
	},

	// === AI & CHAT ===
	{
		slug: 'chat',
		name: 'Chat',
		category: 'AI & Chat',
		tag: 'New',
		description:
			'Full conversational workspace container with sticky header/footer slots, auto-scrolling message feed, empty state, and jump-to-latest floating control.',
		anatomy: ['Chat', 'Header', 'Body (ScrollShadow)', 'EmptyState', 'Footer'],
		slots: ['base', 'header', 'body', 'messages', 'emptyState', 'footer'],
		playground: {
			variants: ['bordered', 'flat', 'minimal'],
			radii: ['none', 'sm', 'md', 'lg']
		},
		props: [
			{ name: 'variant', type: "'bordered' | 'flat' | 'minimal'", default: "'bordered'", description: 'Visual container style.' },
			{ name: 'radius', type: "'none' | 'sm' | 'md' | 'lg'", default: "'lg'", description: 'Corner radius of the container.' },
			{ name: 'shadow', type: "'none' | 'sm' | 'md' | 'lg'", default: "'sm'", description: 'Elevation shadow of the chat surface.' },
			{ name: 'autoScrollKey', type: 'unknown', default: 'undefined', description: 'Reactive key (e.g. messages.length) triggering auto-scroll to latest message.' },
			{ name: 'isEmpty', type: 'boolean', default: 'false', description: 'Renders emptyState snippet when true.' },
			{ name: 'header', type: 'Snippet', default: 'undefined', description: 'Sticky top header slot (agent profile, status, actions).' },
			{ name: 'emptyState', type: 'Snippet', default: 'undefined', description: 'Centered welcome/suggestions view when conversation is empty.' },
			{ name: 'footer', type: 'Snippet', default: 'undefined', description: 'Sticky bottom area, typically containing ChatInput.' }
		],
		usageCode: `<script lang="ts">
  import { Chat, ChatMessage, ChatInput, ChatTypingIndicator, Avatar } from 'avelix-ui';

  let draft = $state('');
  let isStreaming = $state(false);
  let messages = $state([
    { id: '1', role: 'assistant' as const, author: 'HeroAI', timestamp: 'Just now', content: 'Hi! How can I help you build today?' }
  ]);

  function handleSend(text: string) {
    messages = [...messages, { id: crypto.randomUUID(), role: 'user', author: 'You', timestamp: 'Now', content: text }];
  }
</script>

<Chat autoScrollKey={messages.length} class="h-[460px]">
  {#each messages as msg (msg.id)}
    <ChatMessage role={msg.role} author={msg.author} timestamp={msg.timestamp} content={msg.content} />
  {/each}
  {#if isStreaming}
    <ChatTypingIndicator label="HeroAI is thinking..." />
  {/if}
  {#snippet footer()}
    <ChatInput bind:value={draft} isLoading={isStreaming} onSend={handleSend} />
  {/snippet}
</Chat>`
	},
	{
		slug: 'chat-message',
		name: 'ChatMessage',
		category: 'AI & Chat',
		tag: 'New',
		description:
			'Standalone conversational bubble supporting user, assistant, and centered system roles, avatar slot, streaming caret, error highlight, and copy/regenerate actions.',
		anatomy: ['MessageRow', 'Avatar', 'ContentWrap', 'Header (Author / Timestamp)', 'Bubble', 'Actions (Copy / Regenerate)'],
		slots: ['messageRow', 'messageContentWrap', 'messageHeader', 'messageBubble', 'messageActions'],
		playground: {
			states: ['isLoading']
		},
		props: [
			{ name: 'role', type: "'user' | 'assistant' | 'system'", default: "'assistant'", description: 'Controls bubble alignment and surface colors.' },
			{ name: 'author', type: 'string', default: 'undefined', description: 'Sender display name.' },
			{ name: 'timestamp', type: 'string', default: 'undefined', description: 'Message timestamp string.' },
			{ name: 'content', type: 'string', default: 'undefined', description: 'Message text (or pass rich markup via children).' },
			{ name: 'avatarSrc / avatarName / avatarColor', type: 'string | AvelixUIColor', default: 'undefined', description: 'Avatar customization props.' },
			{ name: 'isStreaming', type: 'boolean', default: 'false', description: 'Displays blinking caret and hides actions while streaming.' },
			{ name: 'isError', type: 'boolean', default: 'false', description: 'Renders assistant bubble with danger surface styling.' },
			{ name: 'showCopy', type: 'boolean', default: 'true', description: 'Enables one-click clipboard copy button.' },
			{ name: 'onCopy / onRegenerate', type: 'Callbacks', default: 'undefined', description: 'Callbacks triggered on copy or regenerate action.' }
		],
		usageCode: `<script lang="ts">
  import { ChatMessage } from 'avelix-ui';
</script>

<div class="space-y-4">
  <ChatMessage
    role="user"
    author="You"
    timestamp="10:24"
    content="Buatkan ringkasan komponen AvelixUI."
  />
  <ChatMessage
    role="assistant"
    author="HeroAI"
    timestamp="10:24"
    content="ChatMessage mendukung role user, assistant, system, serta status streaming dan error."
    onRegenerate={() => console.log('regenerate')}
  />
</div>`
	},
	{
		slug: 'chat-input',
		name: 'ChatInput',
		category: 'AI & Chat',
		tag: 'New',
		description:
			'Floating auto-resizing prompt composer with Enter-to-send / Shift+Enter newline handling, shortcut Kbd hint, toolbar slot, and loading Stop button.',
		anatomy: ['Composer', 'Textarea (autoResize)', 'Toolbar (StartToolbar / Kbd Hint / Send or Stop)'],
		slots: ['composer', 'textarea', 'composerToolbar'],
		playground: {
			states: ['isDisabled', 'isLoading']
		},
		props: [
			{ name: 'value', type: 'string', default: "''", description: 'Bindable composer text.' },
			{ name: 'placeholder', type: 'string', default: "'Ask anything or write a message...'", description: 'Textarea placeholder text.' },
			{ name: 'isLoading', type: 'boolean', default: 'false', description: 'Switches submit action to a Stop button when onStop is provided.' },
			{ name: 'isDisabled', type: 'boolean', default: 'false', description: 'Disables typing and submitting.' },
			{ name: 'onSend', type: '(message: string) => void', default: 'undefined', description: 'Fires with trimmed text on Enter or Send click.' },
			{ name: 'onStop', type: '() => void', default: 'undefined', description: 'Fires when Stop button is clicked during loading.' },
			{ name: 'startToolbar', type: 'Snippet', default: 'undefined', description: 'Left toolbar slot for model pickers, attachments, or quick prompts.' }
		],
		usageCode: `<script lang="ts">
  import { ChatInput, Button } from 'avelix-ui';

  let prompt = $state('');
  let loading = $state(false);
</script>

<ChatInput
  bind:value={prompt}
  isLoading={loading}
  onSend={(msg) => console.log('Sent:', msg)}
  onStop={() => (loading = false)}
>
  {#snippet startToolbar()}
    <Button size="sm" variant="flat">Attach</Button>
  {/snippet}
</ChatInput>`
	},
	{
		slug: 'chat-typing',
		name: 'ChatTypingIndicator',
		category: 'AI & Chat',
		tag: 'New',
		description:
			'Compact animated 3-dot indicator pill used to communicate active AI generation or peer typing status.',
		anatomy: ['Pill', 'Dots[3]', 'Label'],
		slots: ['base'],
		props: [
			{ name: 'label', type: 'string', default: 'undefined', description: 'Optional status text next to animated dots (e.g. "HeroAI is thinking...").' },
			{ name: 'class', type: 'string', default: "''", description: 'Additional Tailwind classes.' }
		],
		usageCode: `<ChatTypingIndicator label="HeroAI is thinking..." />`
	},
	{
		slug: 'chat-tool-call',
		name: 'ChatToolCall',
		category: 'AI & Chat',
		tag: 'New',
		description: 'Expandable AI thinking / tool execution status card displaying running state, duration, and JSON output.',
		anatomy: ['Base', 'Trigger (StatusDot / Title / Duration / Chevron)', 'Content'],
		slots: ['base', 'trigger', 'statusDot', 'titleWrap', 'title', 'duration', 'content'],
		props: [
			{ name: 'title', type: 'string', default: 'required', description: 'Tool or thinking step title.' },
			{ name: 'status', type: "'pending' | 'running' | 'success' | 'error'", default: "'running'", description: 'Step status indicator.' },
			{ name: 'duration', type: 'string', default: 'undefined', description: 'Optional elapsed duration (e.g. "0.4s").' },
			{ name: 'isExpanded', type: 'boolean', default: 'false', description: 'Bindable expanded state for details.' }
		],
		usageCode: `<ChatToolCall title="Searched knowledge base" status="success" duration="0.42s" isExpanded>
  Found 4 matching design tokens.
</ChatToolCall>`
	},
	{
		slug: 'chat-prompt-suggestions',
		name: 'ChatPromptSuggestions',
		category: 'AI & Chat',
		tag: 'New',
		description: 'Responsive grid or pill row of clickable starter prompts for AI chat empty states and follow-ups.',
		anatomy: ['Container', 'SuggestionCard[]'],
		slots: ['base'],
		playground: { variants: ['bordered', 'flat'], states: ['isDisabled'] },
		props: [
			{ name: 'items', type: 'PromptSuggestionItem[]', default: '[]', description: 'List of prompt suggestion objects.' },
			{ name: 'layout', type: "'grid' | 'row'", default: "'grid'", description: 'Two-column card grid or compact pill row.' },
			{ name: 'variant', type: "'bordered' | 'flat'", default: "'bordered'", description: 'Card visual style.' },
			{ name: 'onSelect', type: '(item: PromptSuggestionItem) => void', default: 'undefined', description: 'Fires when a suggestion is clicked.' }
		],
		usageCode: `<ChatPromptSuggestions items={[{ id: '1', title: 'Summarize UI', prompt: 'Summarize AvelixUI components' }]} onSelect={handlePrompt} />`
	},
	{
		slug: 'chat-attachment',
		name: 'ChatAttachment',
		category: 'AI & Chat',
		tag: 'New',
		description: 'Compact file, code, or image preview chip for chat composers and sent message bubbles.',
		anatomy: ['Card', 'Preview/TypeBadge', 'FileName', 'Size', 'RemoveButton'],
		slots: ['base'],
		props: [
			{ name: 'name', type: 'string', default: 'required', description: 'File display name.' },
			{ name: 'sizeLabel', type: 'string', default: 'undefined', description: 'Readable size string (e.g. "24 KB").' },
			{ name: 'type', type: "'file' | 'image' | 'code'", default: "'file'", description: 'Visual badge type.' },
			{ name: 'isRemovable', type: 'boolean', default: 'false', description: 'Shows remove button when true.' }
		],
		usageCode: `<ChatAttachment name="theme.css" sizeLabel="12 KB" type="code" isRemovable onRemove={remove} />`
	},

	// === NAVIGATION ===
	{
		slug: 'tabs',
		name: 'Tabs',
		category: 'Navigation',
		description: 'Keyboard-accessible tab switcher featuring AvelixUI sliding animated cursor pill or underline.',
		anatomy: ['Tabs', 'Tabs.List', 'Cursor', 'Tabs.Tab[]', 'Tabs.Panel[]'],
		slots: ['base', 'tabList', 'tab', 'tabContent', 'cursor', 'panel'],
		playground: { variants: ['solid', 'underlined', 'bordered', 'light'], colors: true, sizes: true, radii: ['none', 'sm', 'md', 'lg', 'full'] },
		props: [
			{ name: 'selectedKey', type: 'string', default: "''", description: 'Bindable active tab key.' },
			{ name: 'variant', type: "'solid' | 'underlined' | 'bordered' | 'light'", default: "'solid'", description: 'Visual tab list style.' },
			{ name: 'isVertical', type: 'boolean', default: 'false', description: 'Stacks tabs vertically.' }
		],
		usageCode: `<Tabs color="primary" items={[{ key: "a", title: "Preview", content: "Live UI" }, { key: "b", title: "Code", content: "Svelte 5" }]} />`
	},
	{
		slug: 'accordion',
		name: 'Accordion & Disclosure',
		category: 'Navigation',
		description: 'Smooth CSS-grid collapsible panels in light, shadow, bordered, and splitted card styles.',
		anatomy: ['Accordion', 'Accordion.Item', 'Trigger', 'Title', 'Subtitle', 'Indicator', 'Content'],
		slots: ['base', 'item', 'heading', 'trigger', 'title', 'subtitle', 'indicator', 'content'],
		playground: { variants: ['light', 'shadow', 'bordered', 'splitted'] },
		props: [
			{ name: 'selectionMode', type: "'single' | 'multiple'", default: "'single'", description: 'Allow one or multiple open items.' },
			{ name: 'variant', type: "'light' | 'shadow' | 'bordered' | 'splitted'", default: "'light'", description: 'Panel presentation.' }
		],
		usageCode: `<Accordion variant="splitted">
  <Accordion.Item value="1" title="Question 1">Answer content here.</Accordion.Item>
</Accordion>`
	},
	{
		slug: 'breadcrumbs',
		name: 'Breadcrumbs',
		category: 'Navigation',
		description: 'Hierarchical navigation trail with solid, bordered, and light container variants.',
		anatomy: ['Breadcrumbs', 'List', 'Breadcrumbs.Item[]', 'Separator'],
		slots: ['base', 'list', 'ellipsis', 'separator'],
		playground: { variants: ['light', 'solid', 'bordered'], sizes: true },
		props: [{ name: 'separator', type: 'string', default: "'/'", description: 'Separator character or > icon.' }],
		usageCode: `<Breadcrumbs variant="solid"><Breadcrumbs.Item href="#">Docs</Breadcrumbs.Item><Breadcrumbs.Item isCurrent>NumberInput</Breadcrumbs.Item></Breadcrumbs>`
	},
	{
		slug: 'pagination',
		name: 'Pagination',
		category: 'Navigation',
		description: 'Page navigation controls with ripple buttons, compact mode, ellipsis, and colored active shadow.',
		anatomy: ['Pagination', 'Wrapper', 'PrevButton', 'Page[]', 'Ellipsis', 'NextButton'],
		slots: ['base', 'wrapper', 'item', 'prev', 'next', 'ellipsis'],
		playground: { variants: ['flat', 'bordered', 'light', 'faded'], colors: true, sizes: true, radii: ['none', 'sm', 'md', 'lg', 'full'] },
		props: [
			{ name: 'total', type: 'number', default: '1', description: 'Total number of items/pages.' },
			{ name: 'page', type: 'number', default: '1', description: 'Bindable current page.' },
			{ name: 'showShadow', type: 'boolean', default: 'false', description: 'Adds colored glow to active page.' }
		],
		usageCode: `<Pagination total={10} page={3} showShadow color="primary" />`
	},
	{
		slug: 'navbar',
		name: 'Navbar',
		category: 'Navigation',
		description: 'Responsive frosted-glass header bar with shouldHideOnScroll and mobile MenuToggle drawer.',
		anatomy: ['Navbar', 'Navbar.Brand', 'Navbar.Content', 'Navbar.Item', 'Navbar.MenuToggle', 'Navbar.Menu'],
		slots: ['base', 'wrapper'],
		props: [
			{ name: 'isBlurred', type: 'boolean', default: 'true', description: 'Frosted glass backdrop blur.' },
			{ name: 'isBordered', type: 'boolean', default: 'false', description: 'Bottom hairline divider.' },
			{ name: 'shouldHideOnScroll', type: 'boolean', default: 'false', description: 'Slides out when scrolling down.' }
		],
		usageCode: `<Navbar isBordered isBlurred><Navbar.Brand>Brand</Navbar.Brand></Navbar>`
	},
	{
		slug: 'link',
		name: 'Link',
		category: 'Navigation',
		description: 'Accessible anchor link with underline variants, external icon, and block hover pill.',
		anatomy: ['Link', 'AnchorIcon'],
		slots: ['base'],
		playground: { colors: true, sizes: true },
		props: [
			{ name: 'underline', type: "'none' | 'hover' | 'always' | 'active' | 'focus'", default: "'none'", description: 'Underline behavior.' },
			{ name: 'isBlock', type: 'boolean', default: 'false', description: 'Adds rounded hover tint pill.' }
		],
		usageCode: `<Link href="#" isBlock showAnchorIcon color="primary">Documentation</Link>`
	},
	{
		slug: 'toolbar',
		name: 'Toolbar',
		category: 'Navigation',
		description: 'Roving-focus action bar container for grouping buttons and toggles.',
		anatomy: ['Toolbar'],
		slots: ['base'],
		props: [{ name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Toolbar orientation.' }],
		usageCode: `<Toolbar><Button size="sm" variant="light">Bold</Button><Button size="sm" variant="light">Italic</Button></Toolbar>`
	},
	{
		slug: 'sidebar',
		name: 'Sidebar',
		category: 'Navigation',
		tag: 'New',
		description: 'Collapsible app navigation sidebar with icon-rail mode, grouped sections, badges, and active item highlight.',
		anatomy: ['Sidebar', 'Header', 'Sidebar.Group[]', 'Sidebar.Item[]', 'Footer'],
		slots: ['base', 'header', 'body', 'footer', 'group', 'groupTitle', 'item'],
		playground: { variants: ['bordered', 'flat'], colors: true },
		props: [
			{ name: 'activeKey', type: 'string', default: "''", description: 'Bindable selected itemKey.' },
			{ name: 'isCollapsed', type: 'boolean', default: 'false', description: 'Bindable collapsed icon-rail state.' },
			{ name: 'variant', type: "'bordered' | 'flat'", default: "'bordered'", description: 'Sidebar surface style.' },
			{ name: 'color', type: 'AvelixUIColor', default: "'primary'", description: 'Active item accent color.' }
		],
		usageCode: `<Sidebar bind:activeKey={active} bind:isCollapsed={collapsed}>
  <Sidebar.Group title="Workspace">
    <Sidebar.Item itemKey="home">Dashboard</Sidebar.Item>
  </Sidebar.Group>
</Sidebar>`
	},
	{
		slug: 'stepper',
		name: 'Stepper',
		category: 'Navigation',
		tag: 'Updated',
		description: 'Multi-step wizard indicator with solid/flat/bordered steps, active ring halo, smooth horizontal & vertical progress tracks, and error/completed states.',
		anatomy: ['Stepper', 'Step[]', 'Trigger', 'Indicator', 'LabelWrap (Title / Description)', 'Connector'],
		slots: ['base', 'step', 'trigger', 'indicator', 'labelWrap', 'title', 'description', 'connector', 'connectorFill'],
		playground: { variants: ['solid', 'flat', 'bordered'], colors: true, sizes: true },
		props: [
			{ name: 'items', type: 'StepItem[]', default: '[]', description: 'Ordered list of wizard steps.' },
			{ name: 'activeStep', type: 'number', default: '0', description: 'Bindable zero-based active step index.' },
			{ name: 'variant', type: "'solid' | 'flat' | 'bordered'", default: "'solid'", description: 'Indicator badge visual style.' },
			{ name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Indicator and typography size.' },
			{ name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Layout direction with matching connectors.' },
			{ name: 'isClickable', type: 'boolean', default: 'true', description: 'Allows clicking steps directly.' }
		],
		usageCode: `<Stepper bind:activeStep variant="solid" color="primary" items={[{ title: 'Account' }, { title: 'Profile' }, { title: 'Done' }]} />`
	},

	// === OVERLAYS & COLLECTIONS ===
	{
		slug: 'command-palette',
		name: 'CommandPalette',
		category: 'Overlays & Collections',
		tag: 'New',
		description: 'Global ⌘K keyboard-driven command modal with grouped filtering, arrow navigation, shortcut Kbd hints, and blur backdrop.',
		anatomy: ['CommandPalette (Modal)', 'SearchRow', 'GroupedList', 'Item[]', 'Footer'],
		slots: ['searchRow', 'searchInput', 'list', 'groupHeading', 'item', 'footer'],
		props: [
			{ name: 'isOpen', type: 'boolean', default: 'false', description: 'Bindable modal open state.' },
			{ name: 'query', type: 'string', default: "''", description: 'Bindable search input value.' },
			{ name: 'items', type: 'CommandItem[]', default: '[]', description: 'Filterable list of commands.' },
			{ name: 'enableGlobalShortcut', type: 'boolean', default: 'true', description: 'Toggles modal on ⌘K / Ctrl+K.' },
			{ name: 'onSelect', type: '(item: CommandItem) => void', default: 'undefined', description: 'Called when user picks an item.' }
		],
		usageCode: `<CommandPalette bind:isOpen items={commands} onSelect={runCommand} />`
	},
	{
		slug: 'modal',
		name: 'Modal',
		category: 'Overlays & Collections',
		tag: 'Updated',
		description: 'Elevated AvelixUI dialog overlay with hairline border/header/footer dividers, blur/opaque/transparent backdrops, sizes xs–full, and scroll behaviors.',
		anatomy: ['Modal', 'Modal.Content', 'Backdrop', 'CloseButton', 'Modal.Header', 'Modal.Body', 'Modal.Footer'],
		slots: ['wrapper', 'base', 'backdrop', 'header', 'body', 'footer', 'closeButton'],
		playground: { sizes: true, radii: ['none', 'sm', 'md', 'lg'] },
		props: [
			{ name: 'isOpen', type: 'boolean', default: 'false', description: 'Bindable open state.' },
			{ name: 'backdrop', type: "'opaque' | 'blur' | 'transparent'", default: "'opaque'", description: 'Backdrop blur style.' },
			{ name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | ... | 'full'", default: "'md'", description: 'Dialog width.' },
			{ name: 'radius', type: "'none' | 'sm' | 'md' | 'lg'", default: "'lg'", description: 'Corner radius.' }
		],
		usageCode: `<Modal bind:isOpen backdrop="blur"><Modal.Content>...</Modal.Content></Modal>`
	},
	{
		slug: 'alert-dialog',
		name: 'AlertDialog',
		category: 'Overlays & Collections',
		tag: 'Updated',
		description: 'Semantic confirmation dialog featuring an intent icon badge (danger, warning, primary, success), hairline surface border, and grounded action bar.',
		anatomy: ['AlertDialog', 'Trigger', 'Backdrop', 'IconBadge', 'Title', 'Description', 'Footer Actions'],
		slots: ['wrapper', 'base', 'backdrop', 'header', 'body', 'footer'],
		playground: { colors: true, sizes: true, radii: ['none', 'sm', 'md', 'lg'] },
		props: [
			{ name: 'isOpen', type: 'boolean', default: 'false', description: 'Bindable open state.' },
			{ name: 'title', type: 'string | Snippet', default: 'undefined', description: 'Confirmation heading.' },
			{ name: 'description', type: 'string | Snippet', default: 'undefined', description: 'Supporting explanation text.' },
			{ name: 'color', type: 'AvelixUIColor', default: "'danger'", description: 'Semantic intent for icon badge styling.' },
			{ name: 'hideIcon', type: 'boolean', default: 'false', description: 'Hides the leading status icon badge.' }
		],
		usageCode: `<AlertDialog color="danger" title="Delete item?" description="Cannot be undone." />`
	},
	{
		slug: 'drawer',
		name: 'Drawer',
		category: 'Overlays & Collections',
		description: 'Edge-anchored sliding panel supporting left, right, top, and bottom placements.',
		anatomy: ['Drawer', 'Drawer.Content', 'Backdrop', 'Drawer.Header', 'Drawer.Body', 'Drawer.Footer'],
		slots: ['wrapper', 'base', 'backdrop', 'header', 'body', 'footer', 'closeButton'],
		props: [
			{ name: 'placement', type: "'left' | 'right' | 'top' | 'bottom'", default: "'right'", description: 'Edge to slide in from.' },
			{ name: 'backdrop', type: "'opaque' | 'blur' | 'transparent'", default: "'opaque'", description: 'Backdrop style.' }
		],
		usageCode: `<Drawer bind:isOpen placement="right" backdrop="blur">...</Drawer>`
	},
	{
		slug: 'popover',
		name: 'Popover',
		category: 'Overlays & Collections',
		description: 'Collision-aware floating panel anchored to a trigger with optional directional arrow and backdrop.',
		anatomy: ['Popover', 'Popover.Trigger', 'Popover.Content', 'Arrow'],
		slots: ['base', 'content', 'backdrop', 'arrow'],
		props: [
			{ name: 'placement', type: 'AvelixUIPlacement', default: "'bottom'", description: '12 floating placement positions.' },
			{ name: 'showArrow', type: 'boolean', default: 'false', description: 'Displays pointer arrow.' }
		],
		usageCode: `<Popover showArrow><Popover.Trigger><Button>Open</Button></Popover.Trigger><Popover.Content>Details</Popover.Content></Popover>`
	},
	{
		slug: 'tooltip',
		name: 'Tooltip',
		category: 'Overlays & Collections',
		description: 'Contextual hover/focus hint supporting custom delay, semantic colors, and arrow.',
		anatomy: ['Tooltip', 'Trigger', 'Content', 'Arrow'],
		slots: ['content', 'arrow'],
		playground: { colors: true, sizes: true },
		props: [
			{ name: 'content', type: 'string | Snippet', default: 'required', description: 'Tooltip message.' },
			{ name: 'delay', type: 'number', default: '0', description: 'Open delay in ms.' }
		],
		usageCode: `<Tooltip content="Copy to clipboard" color="foreground" showArrow><Button>Hover me</Button></Tooltip>`
	},
	{
		slug: 'toast',
		name: 'Toast',
		category: 'Overlays & Collections',
		tag: 'Updated',
		description: 'Imperative toast notification queue with frosted hairline surface, semantic icon badge, inline action button, and timeout countdown bar.',
		anatomy: ['ToastProvider', 'ToastRegion', 'ToastCard', 'IconBadge', 'Content', 'ActionButton', 'ProgressTrack'],
		slots: ['base', 'iconBadge', 'icon', 'content', 'title', 'description', 'actionButton', 'closeButton', 'progressBar'],
		playground: { variants: ['flat', 'bordered', 'solid'], colors: true, radii: ['none', 'sm', 'md', 'lg', 'full'] },
		props: [
			{ name: 'placement', type: "'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'", default: "'bottom-right'", description: 'Screen corner.' },
			{ name: 'variant', type: "'flat' | 'bordered' | 'solid'", default: "'flat'", description: 'Toast card visual style passed to addToast().' },
			{ name: 'actionLabel', type: 'string', default: 'undefined', description: 'Optional inline button label (e.g. "Undo").' },
			{ name: 'onAction', type: '() => void', default: 'undefined', description: 'Callback triggered when action button is clicked.' },
			{ name: 'shouldShowTimeoutProgress', type: 'boolean', default: 'false', description: 'Displays countdown bar.' }
		],
		usageCode: `addToast({ title: "Saved!", description: "Preferences synced.", color: "success", variant: "flat", actionLabel: "Undo", shouldShowTimeoutProgress: true });`
	},
	{
		slug: 'dropdown',
		name: 'Dropdown',
		category: 'Overlays & Collections',
		description: 'Accessible action menu with sections, dividers, keyboard shortcuts, and semantic item colors.',
		anatomy: ['Dropdown', 'Dropdown.Trigger', 'Dropdown.Menu', 'Dropdown.Section', 'Dropdown.Item'],
		slots: ['base', 'item', 'heading', 'divider'],
		props: [
			{ name: 'variant', type: "'solid' | 'bordered' | 'light' | 'flat' | 'faded' | 'shadow'", default: "'flat'", description: 'Menu item hover style.' },
			{ name: 'onAction', type: '(key: string) => void', default: 'undefined', description: 'Fires with selected item key.' }
		],
		usageCode: `<Dropdown><Dropdown.Trigger><Button>Menu</Button></Dropdown.Trigger><Dropdown.Menu>...</Dropdown.Menu></Dropdown>`
	},
	{
		slug: 'context-menu',
		name: 'ContextMenu',
		category: 'Overlays & Collections',
		description: 'Right-click context menu matching AvelixUI Dropdown item styling and keyboard shortcuts.',
		anatomy: ['ContextMenu', 'TriggerArea', 'MenuContent', 'Items'],
		slots: ['item', 'divider'],
		props: [{ name: 'items', type: 'ContextMenuEntry[]', default: 'undefined', description: 'Data-driven menu entries.' }],
		usageCode: `<ContextMenu items={[{ key: "copy", label: "Copy", shortcut: "⌘C" }]}>Right-click area</ContextMenu>`
	},
	{
		slug: 'listbox',
		name: 'Listbox',
		category: 'Overlays & Collections',
		tag: 'Updated',
		description: 'Selectable vertical list with built-in AvelixUI card surface, section headings, shortcuts, active selected styling across all 6 variants & colors, and single/multiple selection.',
		anatomy: ['Listbox', 'Listbox.Section', 'Listbox.Item', 'Shortcut', 'SelectedIcon'],
		slots: ['base', 'list', 'emptyContent', 'section', 'heading', 'divider', 'item', 'itemWrapper', 'itemTitle', 'itemDescription', 'selectedIcon', 'shortcut'],
		playground: { variants: ['flat', 'solid', 'bordered', 'light', 'faded', 'shadow'], colors: true },
		props: [
			{ name: 'selectionMode', type: "'none' | 'single' | 'multiple'", default: "'none'", description: 'Selection behavior.' },
			{ name: 'selectedKeys', type: 'string[]', default: '[]', description: 'Bindable selected keys.' },
			{ name: 'variant', type: "'flat' | 'solid' | 'bordered' | 'light' | 'faded' | 'shadow'", default: "'flat'", description: 'Item hover and active selection styling.' },
			{ name: 'classNames', type: 'SlotsToClasses<ListboxSlots>', default: 'undefined', description: 'Customize internal Listbox slot classes.' }
		],
		usageCode: `<Listbox selectionMode="single" variant="flat" color="primary" bind:selectedKeys={keys}>\n  <Listbox.Section title="Actions">\n    <Listbox.Item key="copy" shortcut="⌘C" description="Copy link">Copy</Listbox.Item>\n  </Listbox.Section>\n</Listbox>`
	},
	{
		slug: 'table',
		name: 'Table',
		category: 'Overlays & Collections',
		description: 'Full-featured data table with sorting, multi-row checkbox selection, sticky headers, and loading/empty states.',
		anatomy: ['Table', 'Table.Header', 'Table.Column', 'Table.Body', 'Table.Row', 'Table.Cell'],
		slots: ['base', 'wrapper', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'sortIcon'],
		playground: { colors: true },
		props: [
			{ name: 'selectionMode', type: "'none' | 'single' | 'multiple'", default: "'none'", description: 'Enables row selection & checkboxes.' },
			{ name: 'sortDescriptor', type: 'SortDescriptor', default: 'undefined', description: 'Bindable sort column & direction.' },
			{ name: 'isStriped', type: 'boolean', default: 'false', description: 'Alternating row shading.' }
		],
		usageCode: `<Table selectionMode="multiple" isStriped>...</Table>`
	},

	// === DATE & TIME ===
	{
		slug: 'calendar',
		name: 'Calendar',
		category: 'Date & Time',
		description: 'Internationalized calendar grid powered by @internationalized/date with multi-month support.',
		anatomy: ['Calendar', 'Header', 'PrevButton', 'Title', 'NextButton', 'Grid', 'CellButton'],
		slots: ['base', 'header', 'title', 'grid', 'cell', 'cellButton'],
		playground: { colors: true },
		props: [
			{ name: 'value', type: 'DateValue | undefined', default: 'undefined', description: 'Bindable selected date.' },
			{ name: 'visibleMonths', type: 'number', default: '1', description: 'Number of side-by-side months.' }
		],
		usageCode: `<Calendar color="primary" />`
	},
	{
		slug: 'range-calendar',
		name: 'RangeCalendar',
		category: 'Date & Time',
		description: 'Date range selector with connected capsule highlight between start and end dates.',
		anatomy: ['RangeCalendar', 'Header', 'Grid', 'RangeDayCells'],
		slots: ['base', 'header', 'grid', 'cellButton'],
		playground: { colors: true },
		props: [{ name: 'value', type: '{ start?: DateValue; end?: DateValue }', default: '{}', description: 'Bindable date range.' }],
		usageCode: `<RangeCalendar color="primary" />`
	},
	{
		slug: 'date-input',
		name: 'DateInput',
		category: 'Date & Time',
		description: 'Keyboard-navigable segmented date field (day / month / year) with AvelixUI input variants.',
		anatomy: ['DateInput', 'Label', 'InputWrapper', 'Segments[]'],
		slots: ['base', 'label', 'inputWrapper', 'segment'],
		playground: {
			variants: ['flat', 'bordered', 'faded', 'underlined'],
			colors: true,
			sizes: true,
			radii: ['none', 'sm', 'md', 'lg', 'full'],
			states: ['isDisabled', 'isInvalid', 'isRequired']
		},
		props: [{ name: 'granularity', type: "'day' | 'hour' | 'minute' | 'second'", default: "'day'", description: 'Precision of segments.' }],
		usageCode: `<DateInput label="Birth Date" variant="bordered" />`
	},
	{
		slug: 'time-input',
		name: 'TimeInput',
		category: 'Date & Time',
		description: 'Segmented time field supporting 12-hour and 24-hour cycles.',
		anatomy: ['TimeInput', 'Label', 'InputWrapper', 'TimeSegments[]'],
		slots: ['base', 'label', 'inputWrapper'],
		playground: {
			variants: ['flat', 'bordered', 'faded', 'underlined'],
			colors: true,
			sizes: true,
			radii: ['none', 'sm', 'md', 'lg', 'full'],
			states: ['isDisabled', 'isInvalid', 'isRequired']
		},
		props: [{ name: 'hourCycle', type: '12 | 24', default: 'locale', description: '12h or 24h clock format.' }],
		usageCode: `<TimeInput label="Meeting Time" variant="bordered" />`
	},
	{
		slug: 'date-picker',
		name: 'DatePicker',
		category: 'Date & Time',
		description: 'Combines DateInput segments with a floating Popover Calendar picker.',
		anatomy: ['DatePicker', 'DateInput', 'CalendarTrigger', 'Popover', 'Calendar'],
		slots: ['base', 'label', 'inputWrapper'],
		playground: {
			variants: ['flat', 'bordered', 'faded', 'underlined'],
			colors: true,
			sizes: true,
			radii: ['none', 'sm', 'md', 'lg', 'full'],
			states: ['isDisabled', 'isInvalid', 'isRequired']
		},
		props: [{ name: 'value', type: 'DateValue | undefined', default: 'undefined', description: 'Bindable selected DateValue.' }],
		usageCode: `<DatePicker label="Appointment" variant="flat" />`
	},
	{
		slug: 'date-range-picker',
		name: 'DateRangePicker',
		category: 'Date & Time',
		description: 'Dual segmented start/end inputs paired with a floating RangeCalendar popover.',
		anatomy: ['DateRangePicker', 'StartInput', 'EndInput', 'CalendarTrigger', 'RangeCalendar'],
		slots: ['base', 'label', 'inputWrapper'],
		playground: {
			variants: ['flat', 'bordered', 'faded', 'underlined'],
			colors: true,
			sizes: true,
			radii: ['none', 'sm', 'md', 'lg', 'full'],
			states: ['isDisabled', 'isInvalid', 'isRequired']
		},
		props: [{ name: 'visibleMonths', type: 'number', default: '1', description: 'Months shown in popover calendar.' }],
		usageCode: `<DateRangePicker label="Stay Duration" variant="bordered" />`
	},

	// === THEME & LAYOUT ===
	{
		slug: 'theme-provider',
		name: 'ThemeProvider',
		category: 'Theme & Layout',
		description: 'Reactive Svelte 5 Light/Dark/System theme controller with zero-FOUC inline script helper.',
		anatomy: ['ThemeProvider', 'useTheme()', 'getThemeInitScript()'],
		slots: [],
		props: [
			{ name: 'defaultTheme', type: "'light' | 'dark' | 'system'", default: "'system'", description: 'Initial theme preference.' },
			{ name: 'storageKey', type: 'string', default: "'avelix-theme'", description: 'localStorage key.' }
		],
		usageCode: `<ThemeProvider defaultTheme="system">{@render children()}</ThemeProvider>`
	},
	{
		slug: 'surface',
		name: 'Surface',
		category: 'Theme & Layout',
		description: 'AvelixUI v3 adaptive surface container providing layered content1–content3 contrast.',
		anatomy: ['Surface'],
		slots: ['base'],
		playground: { variants: ['default', 'secondary', 'tertiary', 'transparent'] },
		props: [{ name: 'variant', type: "'default' | 'secondary' | 'tertiary' | 'transparent'", default: "'default'", description: 'Surface elevation layer.' }],
		usageCode: `<Surface variant="default" class="p-4">Elevated panel</Surface>`
	},
	{
		slug: 'divider',
		name: 'Divider & Separator',
		category: 'Theme & Layout',
		description: 'Accessible 1px hairline separator using --avelix-divider in horizontal or vertical orientation.',
		anatomy: ['Divider'],
		slots: ['base'],
		props: [{ name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Line direction.' }],
		usageCode: `<Divider orientation="horizontal" />`
	},
	{
		slug: 'spacer',
		name: 'Spacer',
		category: 'Theme & Layout',
		description: 'Spacing utility multiplying --avelix-spacing-unit (4px) along x and y axes.',
		anatomy: ['Spacer'],
		slots: ['base'],
		props: [
			{ name: 'x', type: 'number', default: '1', description: 'Horizontal multiplier (x * 4px).' },
			{ name: 'y', type: 'number', default: '1', description: 'Vertical multiplier (y * 4px).' }
		],
		usageCode: `<Spacer y={4} />`
	},
	{
		slug: 'scroll-shadow',
		name: 'ScrollShadow',
		category: 'Theme & Layout',
		description: 'Dynamic CSS mask-image fade gradients indicating scrollable overflow along edges.',
		anatomy: ['ScrollShadow'],
		slots: ['base'],
		props: [
			{ name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Scroll axis.' },
			{ name: 'size', type: 'number', default: '40', description: 'Fade gradient length in px.' }
		],
		usageCode: `<ScrollShadow class="h-40">Scrollable content...</ScrollShadow>`
	},
	{
		slug: 'split-pane',
		name: 'SplitPane',
		category: 'Theme & Layout',
		tag: 'New',
		description: 'Accessible pointer & keyboard-resizable two-panel split container supporting horizontal and vertical layouts.',
		anatomy: ['SplitPane', 'StartPanel', 'ResizeHandle', 'EndPanel'],
		slots: ['base'],
		props: [
			{ name: 'size', type: 'number', default: '50', description: 'Bindable first-pane percentage (minSize–maxSize).' },
			{ name: 'direction', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Split axis.' },
			{ name: 'minSize / maxSize', type: 'number', default: '20 / 80', description: 'Resize bounds in percent.' },
			{ name: 'start / end', type: 'Snippet', default: 'undefined', description: 'Content snippets for both panels.' }
		],
		usageCode: `<SplitPane bind:size={splitPct} class="h-64">
  {#snippet start()}Left{/snippet}
  {#snippet end()}Right{/snippet}
</SplitPane>`
	}
];

export function getDocBySlug(slug: string): ComponentDocMeta | undefined {
	return COMPONENT_DOCS.find((c) => c.slug === slug);
}
