export const ALIASES = {
	numberfield: 'number-input',
	'number-field': 'number-input',
	textfield: 'input',
	'text-field': 'input',
	dialog: 'modal',
	sheet: 'drawer',
	combobox: 'autocomplete',
	'combo-box': 'autocomplete',
	separator: 'divider',
	disclosure: 'accordion',
	pininput: 'input-otp',
	'pin-input': 'input-otp',
	otp: 'input-otp',
	datefield: 'date-input',
	'date-field': 'date-input',
	timefield: 'time-input',
	'time-field': 'time-input',
	menu: 'dropdown',
	button: 'button',
	buttongroup: 'button',
	'button-group': 'button',
	avatargroup: 'avatar',
	'avatar-group': 'avatar',
	'profile-card': 'profile-card',
	profilecard: 'profile-card',
	profile: 'profile-card',
	'author-card': 'profile-card',
	linechart: 'line-chart',
	'line-chart': 'line-chart',
	areachart: 'area-chart',
	'area-chart': 'area-chart',
	barchart: 'bar-chart',
	'bar-chart': 'bar-chart',
	donutchart: 'donut-chart',
	'pie-chart': 'donut-chart',
	gaugechart: 'gauge-chart',
	'gauge-chart': 'gauge-chart',
	heatmap: 'heatmap',
	radarchart: 'radar-chart',
	'spider-chart': 'radar-chart',
	funnelchart: 'funnel-chart',
	scatterchart: 'scatter-chart',
	'scatter-plot': 'scatter-chart',
	sparklinechart: 'sparkline',
	spark: 'sparkline',
	radiogroup: 'radio',
	'radio-group': 'radio',
	checkboxgroup: 'checkbox-group',
	fieldset: 'form',
	label: 'form',
	description: 'form',
	fielderror: 'form',
	chatui: 'chat',
	'chat-ui': 'chat',
	'ai-chat': 'chat',
	chatmessage: 'chat-message',
	chatbubble: 'chat-message',
	'chat-bubble': 'chat-message',
	'message-bubble': 'chat-message',
	chatinput: 'chat-input',
	'prompt-input': 'chat-input',
	composer: 'chat-input',
	'typing-indicator': 'chat-typing',
	'typing-dots': 'chat-typing',
	chattyping: 'chat-typing',
	'tool-call': 'chat-tool-call',
	chattoolcall: 'chat-tool-call',
	thinking: 'chat-tool-call',
	suggestions: 'chat-prompt-suggestions',
	prompts: 'chat-prompt-suggestions',
	attachment: 'chat-attachment',
	cmdk: 'command-palette',
	commandpalette: 'command-palette',
	'command-menu': 'command-palette',
	spotlight: 'command-palette',
	'nav-sidebar': 'sidebar',
	wizard: 'stepper',
	steps: 'stepper',
	'activity-feed': 'timeline',
	upload: 'dropzone',
	'file-upload': 'dropzone',
	kpi: 'stat-card',
	statcard: 'stat-card',
	metric: 'stat-card',
	sparkline: 'stat-card',
	'zero-state': 'empty-state',
	emptystate: 'empty-state',
	'split-view': 'split-pane',
	splitpane: 'split-pane',
	resizable: 'split-pane',
	'searchable-select': 'select',
	'select-search': 'select'
};

export const COMPONENTS = [
	// FORMS & INPUTS
	{
		slug: 'input',
		name: 'Input',
		exports: ['Input'],
		category: 'Forms & Inputs',
		keywords: ['text', 'email', 'password', 'url', 'form', 'field', 'textfield', 'single-line'],
		whenToUse: 'Single-line text, email, password, or URL input with optional clear button, startContent/endContent, and validation error.',
		vsAlternatives: 'Use NumberInput for numbers/currency, SearchField for search queries, Textarea for multi-line text, InputOtp for verification codes.',
		anatomy: ['base', 'label', 'mainWrapper', 'inputWrapper', 'innerWrapper', 'input', 'clearButton', 'helperWrapper', 'description', 'errorMessage'],
		variants: ['flat', 'bordered', 'faded', 'underlined'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		sizes: ['sm', 'md', 'lg'],
		radii: ['none', 'sm', 'md', 'lg', 'full'],
		bindables: ['value'],
		snippets: ['label', 'description', 'errorMessage', 'startContent', 'endContent'],
		props: [
			{ name: 'value', type: 'string', default: "''", desc: 'Bindable text value (bind:value).' },
			{ name: 'label', type: 'string | Snippet', default: 'undefined', desc: 'Field label.' },
			{ name: 'labelPlacement', type: "'outside' | 'inside' | 'outside-left'", default: "'outside'", desc: 'Label placement.' },
			{ name: 'variant', type: "'flat' | 'bordered' | 'faded' | 'underlined'", default: "'flat'", desc: 'Visual surface style.' },
			{ name: 'isClearable', type: 'boolean', default: 'false', desc: 'Shows clear button when non-empty.' },
			{ name: 'isInvalid', type: 'boolean', default: 'false', desc: 'Marks field invalid.' },
			{ name: 'errorMessage', type: 'string | Snippet', default: 'undefined', desc: 'Validation error message.' }
		],
		example: `<script lang="ts">
  import { Input } from 'avelix-ui';
  let email = $state('');
</script>

<Input label="Email" placeholder="you@example.com" variant="bordered" isClearable bind:value={email} />`
	},
	{
		slug: 'number-input',
		name: 'NumberInput',
		exports: ['NumberInput'],
		category: 'Forms & Inputs',
		keywords: ['number', 'numeric', 'quantity', 'price', 'currency', 'stepper', 'increment', 'decrement', 'numberfield', 'integer', 'decimal'],
		whenToUse: 'Numeric, quantity, dimension, percentage, or currency input with +/- stepper buttons and Intl.NumberFormat.',
		vsAlternatives: 'Use Slider for visual range scrubbing; use InputOtp for fixed-length verification digits.',
		anatomy: ['base', 'label', 'mainWrapper', 'inputWrapper', 'innerWrapper', 'input', 'clearButton', 'helperWrapper', 'description', 'errorMessage'],
		variants: ['flat', 'bordered', 'faded', 'underlined'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		sizes: ['sm', 'md', 'lg'],
		radii: ['none', 'sm', 'md', 'lg', 'full'],
		bindables: ['value'],
		snippets: ['label', 'description', 'errorMessage', 'startContent', 'endContent'],
		props: [
			{ name: 'value', type: 'number | undefined', default: 'undefined', desc: 'Bindable numeric value.' },
			{ name: 'minValue', type: 'number', default: '-Infinity', desc: 'Minimum allowed value.' },
			{ name: 'maxValue', type: 'number', default: 'Infinity', desc: 'Maximum allowed value.' },
			{ name: 'step', type: 'number', default: '1', desc: 'Stepper increment/decrement step.' },
			{ name: 'stepperVariant', type: "'inline' | 'stacked'", default: "'inline'", desc: 'Flanking -/+ buttons (inline) or stacked right arrows.' },
			{ name: 'formatOptions', type: 'Intl.NumberFormatOptions', default: 'undefined', desc: 'Currency/percent/decimal formatting.' },
			{ name: 'hideStepper', type: 'boolean', default: 'false', desc: 'Hide stepper buttons.' }
		],
		example: `<script lang="ts">
  import { NumberInput } from 'avelix-ui';
  let qty = $state<number | undefined>(1);
</script>

<NumberInput label="Quantity" minValue={1} maxValue={99} variant="bordered" bind:value={qty} />`
	},
	{
		slug: 'search-field',
		name: 'SearchField',
		exports: ['SearchField'],
		category: 'Forms & Inputs',
		keywords: ['search', 'filter', 'find', 'query', 'lookup'],
		whenToUse: 'Search box with leading search icon, Escape-to-clear, clear button, and Enter onSearch callback.',
		vsAlternatives: 'Use Autocomplete when selecting from a dropdown list of matching options.',
		anatomy: ['base', 'label', 'inputWrapper', 'input', 'clearButton'],
		variants: ['flat', 'bordered', 'faded', 'underlined'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		sizes: ['sm', 'md', 'lg'],
		radii: ['none', 'sm', 'md', 'lg', 'full'],
		bindables: ['value'],
		props: [
			{ name: 'value', type: 'string', default: "''", desc: 'Bindable search string.' },
			{ name: 'onSearch', type: '(value: string) => void', default: 'undefined', desc: 'Called on Enter.' }
		],
		example: `<SearchField label="Search" placeholder="Search users..." onSearch={(q) => console.log(q)} />`
	},
	{
		slug: 'textarea',
		name: 'Textarea',
		exports: ['Textarea'],
		category: 'Forms & Inputs',
		keywords: ['multiline', 'bio', 'comment', 'notes', 'description', 'paragraph', 'long text'],
		whenToUse: 'Multi-line text input with automatic row expansion via use:autoResize.',
		vsAlternatives: 'Use Input for single-line text.',
		anatomy: ['base', 'label', 'mainWrapper', 'inputWrapper', 'innerWrapper', 'input', 'helperWrapper'],
		variants: ['flat', 'bordered', 'faded', 'underlined'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		bindables: ['value'],
		props: [
			{ name: 'value', type: 'string', default: "''", desc: 'Bindable text.' },
			{ name: 'minRows', type: 'number', default: '3', desc: 'Minimum visible rows.' },
			{ name: 'maxRows', type: 'number', default: '8', desc: 'Maximum rows before scroll.' },
			{ name: 'disableAutosize', type: 'boolean', default: 'false', desc: 'Disable auto height growth.' }
		],
		example: `<Textarea label="Notes" placeholder="Write details..." variant="bordered" minRows={3} />`
	},
	{
		slug: 'input-otp',
		name: 'InputOtp',
		exports: ['InputOtp'],
		category: 'Forms & Inputs',
		keywords: ['otp', 'pin', 'verification', 'code', '2fa', 'mfa', 'digits'],
		whenToUse: 'Segmented one-time password, PIN, or 2FA verification code entry.',
		vsAlternatives: 'Use Input with type="password" for normal passwords.',
		anatomy: ['base', 'label', 'segmentWrapper', 'segment', 'caret', 'passwordChar', 'helperWrapper'],
		variants: ['flat', 'bordered', 'faded', 'underlined'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		sizes: ['sm', 'md', 'lg'],
		radii: ['none', 'sm', 'md', 'lg', 'full'],
		bindables: ['value'],
		props: [
			{ name: 'length', type: 'number', default: '4', desc: 'Number of character slots.' },
			{ name: 'value', type: 'string', default: "''", desc: 'Bindable OTP string.' },
			{ name: 'type', type: "'text' | 'password'", default: "'text'", desc: 'Mask characters as dots.' },
			{ name: 'onComplete', type: '(code: string) => void', default: 'undefined', desc: 'Fires when all slots are filled.' }
		],
		example: `<InputOtp length={6} variant="bordered" color="primary" onComplete={(code) => verify(code)} />`
	},
	{
		slug: 'checkbox',
		name: 'Checkbox',
		exports: ['Checkbox'],
		category: 'Forms & Inputs',
		keywords: ['check', 'boolean', 'agree', 'terms', 'todo', 'indeterminate'],
		whenToUse: 'Single boolean toggle, consent checkbox, or task item (supports lineThrough and indeterminate).',
		vsAlternatives: 'Use Switch for instant system settings; use CheckboxGroup for multiple related choices.',
		anatomy: ['base', 'wrapper', 'icon', 'label'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		sizes: ['sm', 'md', 'lg'],
		radii: ['none', 'sm', 'md', 'lg', 'full'],
		bindables: ['isSelected', 'isIndeterminate'],
		props: [
			{ name: 'isSelected', type: 'boolean', default: 'false', desc: 'Bindable checked state.' },
			{ name: 'isIndeterminate', type: 'boolean', default: 'false', desc: 'Indeterminate dash state.' },
			{ name: 'lineThrough', type: 'boolean', default: 'false', desc: 'Strike through label when checked.' }
		],
		example: `<Checkbox bind:isSelected={agreed} color="primary">Accept terms</Checkbox>`
	},
	{
		slug: 'checkbox-group',
		name: 'CheckboxGroup',
		exports: ['CheckboxGroup'],
		category: 'Forms & Inputs',
		keywords: ['multi-select', 'choices', 'preferences', 'checkboxes', 'array'],
		whenToUse: 'Select 0, 1, or multiple options simultaneously in a vertical or horizontal list.',
		vsAlternatives: 'Use RadioGroup when only 1 option can be selected; use Select when options exceed 5-6 items.',
		anatomy: ['base', 'label', 'wrapper', 'description', 'errorMessage'],
		bindables: ['value'],
		props: [
			{ name: 'value', type: 'string[]', default: '[]', desc: 'Bindable array of checked values.' },
			{ name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", desc: 'Layout axis.' }
		],
		example: `<CheckboxGroup label="Notifications" bind:value={channels} orientation="horizontal">
  <Checkbox value="email">Email</Checkbox>
  <Checkbox value="sms">SMS</Checkbox>
</CheckboxGroup>`
	},
	{
		slug: 'radio',
		name: 'Radio & RadioGroup',
		exports: ['RadioGroup', 'Radio'],
		category: 'Forms & Inputs',
		keywords: ['radio', 'single choice', 'plan', 'exclusive', 'option'],
		whenToUse: 'Mutually exclusive single choice (2–5 visible options), optionally with descriptions per option.',
		vsAlternatives: 'Use Select when there are many options (>5) to save space.',
		anatomy: ['base', 'wrapper', 'control', 'labelWrapper', 'label', 'description'],
		bindables: ['value'],
		props: [
			{ name: 'value', type: 'string', default: "''", desc: 'Selected value on RadioGroup; item value on Radio.' },
			{ name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", desc: 'RadioGroup layout.' },
			{ name: 'description', type: 'string | Snippet', default: 'undefined', desc: 'Secondary help text on Radio.' }
		],
		example: `<RadioGroup label="Plan" bind:value={plan}>
  <Radio value="free" description="Up to 3 projects">Free</Radio>
  <Radio value="pro" description="Unlimited access">Pro</Radio>
</RadioGroup>`
	},
	{
		slug: 'switch',
		name: 'Switch',
		exports: ['Switch'],
		category: 'Forms & Inputs',
		keywords: ['toggle', 'on', 'off', 'setting', 'boolean', 'enable', 'disable'],
		whenToUse: 'Instant binary on/off preference toggle (dark mode, notifications, feature flag).',
		vsAlternatives: 'Use Checkbox inside forms requiring explicit submission; use ToggleButton for toolbar states.',
		anatomy: ['base', 'wrapper', 'thumb', 'startContent', 'endContent', 'thumbIcon', 'label'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		sizes: ['sm', 'md', 'lg'],
		bindables: ['isSelected'],
		snippets: ['thumbIcon', 'startContent', 'endContent'],
		props: [
			{ name: 'isSelected', type: 'boolean', default: 'false', desc: 'Bindable toggle state.' },
			{ name: 'thumbIcon', type: 'Snippet<[{ isSelected: boolean }]>', default: 'undefined', desc: 'Icon inside moving thumb.' }
		],
		example: `<Switch bind:isSelected={enabled} color="success">Enable alerts</Switch>`
	},
	{
		slug: 'slider',
		name: 'Slider',
		exports: ['Slider'],
		category: 'Forms & Inputs',
		keywords: ['range', 'volume', 'price', 'min', 'max', 'scrub', 'percentage'],
		whenToUse: 'Selecting a numeric value or [min, max] range visually along a continuous or stepped track.',
		vsAlternatives: 'Use NumberInput for exact keyboard-entered numeric values.',
		anatomy: ['base', 'labelWrapper', 'label', 'value', 'trackWrapper', 'track', 'filler', 'thumb', 'step', 'mark'],
		bindables: ['value'],
		props: [
			{ name: 'value', type: 'number | number[]', default: '0', desc: 'Number for single thumb, [a, b] for range.' },
			{ name: 'minValue', type: 'number', default: '0', desc: 'Minimum value.' },
			{ name: 'maxValue', type: 'number', default: '100', desc: 'Maximum value.' },
			{ name: 'step', type: 'number', default: '1', desc: 'Step increment.' },
			{ name: 'showSteps', type: 'boolean', default: 'false', desc: 'Render step tick dots.' },
			{ name: 'showTooltip', type: 'boolean', default: 'false', desc: 'Show live value tooltip while dragging.' }
		],
		example: `<Slider label="Price Range" bind:value={range} minValue={0} maxValue={1000} step={50} showTooltip />`
	},
	{
		slug: 'select',
		name: 'Select',
		exports: ['Select', 'SelectItem', 'SelectSection'],
		category: 'Forms & Inputs',
		keywords: ['dropdown', 'picker', 'choose', 'option', 'single', 'multiple', 'select', 'searchable', 'filter'],
		whenToUse: 'Picking 1 or multiple items from a predefined list (>5 items), optionally with an inline search box inside the popover (isSearchable).',
		vsAlternatives: 'Use Autocomplete for an editable combobox trigger; use Select isSearchable when keeping a Select trigger button with search inside its dropdown; use RadioGroup for <=4 options.',
		anatomy: ['base', 'label', 'trigger', 'mainWrapper', 'innerWrapper', 'selectorIcon', 'value', 'popoverContent', 'searchInput', 'emptyContent'],
		variants: ['flat', 'bordered', 'faded', 'underlined'],
		bindables: ['value', 'isOpen', 'searchValue'],
		snippets: ['renderValue', 'startContent'],
		props: [
			{ name: 'selectionMode', type: "'single' | 'multiple'", default: "'single'", desc: 'Single or multi-select.' },
			{ name: 'value', type: 'string | string[]', default: "''", desc: 'Bindable selected key(s).' },
			{ name: 'isSearchable', type: 'boolean', default: 'false', desc: 'Adds a live search input inside the popover content.' },
			{ name: 'searchValue', type: 'string', default: "''", desc: 'Bindable search query inside popover.' },
			{ name: 'searchPlaceholder', type: 'string', default: "'Search options...'", desc: 'Search placeholder.' },
			{ name: 'emptyContent', type: 'string', default: "'No results found.'", desc: 'Empty state text.' },
			{ name: 'items', type: 'SelectOptionItem[]', default: 'undefined', desc: 'Array of { value, label, description?, disabled? }.' }
		],
		example: `<Select label="Role" variant="bordered" isSearchable bind:value={role} items={[{ value: 'dev', label: 'Developer' }, { value: 'pm', label: 'PM' }]} />`
	},
	{
		slug: 'autocomplete',
		name: 'Autocomplete',
		exports: ['Autocomplete'],
		category: 'Forms & Inputs',
		keywords: ['combobox', 'search', 'filter', 'typeahead', 'suggest', 'country', 'select'],
		whenToUse: 'Searchable dropdown combobox where users type to filter a long list of options.',
		vsAlternatives: 'Use Select for short fixed lists without typing; use SearchField when there is no dropdown menu.',
		anatomy: ['base', 'label', 'mainWrapper', 'inputWrapper', 'innerWrapper', 'input', 'clearButton'],
		variants: ['flat', 'bordered', 'faded', 'underlined'],
		bindables: ['value', 'inputValue', 'isOpen'],
		props: [
			{ name: 'value', type: 'string', default: "''", desc: 'Selected value.' },
			{ name: 'inputValue', type: 'string', default: "''", desc: 'Typed filter text.' },
			{ name: 'items', type: 'AutocompleteOption[]', default: '[]', desc: 'Options array.' }
		],
		example: `<Autocomplete label="Country" bind:value={country} items={[{ value: 'id', label: 'Indonesia' }]} />`
	},
	{
		slug: 'form',
		name: 'Form & Field Primitives',
		exports: ['Form', 'Fieldset', 'Label', 'Description', 'FieldError'],
		category: 'Forms & Inputs',
		keywords: ['form', 'validation', 'submit', 'errors', 'fieldset', 'label'],
		whenToUse: 'Wrapping form inputs to distribute server/client validationErrors by field name, or composing custom fields.',
		vsAlternatives: 'Use Card/Surface for non-form layout containers.',
		anatomy: ['Form', 'Fieldset', 'Label', 'Description', 'FieldError'],
		props: [
			{ name: 'validationErrors', type: 'Record<string, string | string[]>', default: 'undefined', desc: 'Field error map passed to child inputs.' },
			{ name: 'validationBehavior', type: "'native' | 'aria'", default: "'native'", desc: 'Validation handling.' }
		],
		example: `<Form validationErrors={errors} onsubmit={handleSubmit}><Input name="email" label="Email" /><Button type="submit" color="primary">Save</Button></Form>`
	},
	{
		slug: 'dropzone',
		name: 'Dropzone',
		exports: ['Dropzone'],
		category: 'Forms & Inputs',
		keywords: ['upload', 'file', 'drag and drop', 'attachment', 'drop area'],
		whenToUse: 'Drag-and-drop file upload box with MIME/extension checks, max size limit, and file queue.',
		anatomy: ['base', 'dropArea', 'iconBadge', 'fileList', 'fileRow'],
		bindables: ['files'],
		props: [
			{ name: 'files', type: 'File[]', default: '[]', desc: 'Bindable accepted files array.' },
			{ name: 'accept', type: 'string', default: 'undefined', desc: 'Accepted MIME/extensions.' },
			{ name: 'maxSizeBytes', type: 'number', default: 'undefined', desc: 'Max byte limit per file.' }
		],
		example: `<Dropzone bind:files accept="image/*,.pdf" maxSizeBytes={5 * 1024 * 1024} />`
	},

	// ACTIONS & FEEDBACK
	{
		slug: 'button',
		name: 'Button & ButtonGroup',
		exports: ['Button', 'ButtonGroup'],
		category: 'Actions & Feedback',
		keywords: ['action', 'submit', 'click', 'cta', 'link', 'icon', 'loading', 'ripple'],
		whenToUse: 'Primary/secondary actions, form submits, icon-only actions, or grouped segmented actions.',
		vsAlternatives: 'Use Link for inline text navigation; use ToggleButton for stateful pressed/unpressed toggles.',
		anatomy: ['base', 'startContent', 'spinner', 'endContent'],
		variants: ['solid', 'bordered', 'light', 'flat', 'faded', 'shadow', 'ghost'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		sizes: ['sm', 'md', 'lg'],
		radii: ['none', 'sm', 'md', 'lg', 'full'],
		snippets: ['startContent', 'endContent', 'spinner'],
		props: [
			{ name: 'variant', type: "'solid' | 'bordered' | 'light' | 'flat' | 'faded' | 'shadow' | 'ghost'", default: "'solid'", desc: 'AvelixUI button style.' },
			{ name: 'color', type: 'AvelixUIColor', default: "'default'", desc: 'Semantic color.' },
			{ name: 'isLoading', type: 'boolean', default: 'false', desc: 'Shows Spinner and disables click.' },
			{ name: 'isIconOnly', type: 'boolean', default: 'false', desc: 'Square icon button.' },
			{ name: 'href', type: 'string', default: 'undefined', desc: 'Renders accessible <a> styled as Button.' }
		],
		example: `<Button color="primary" variant="shadow" isLoading={saving}>Save Changes</Button>`
	},
	{
		slug: 'toggle-button',
		name: 'ToggleButton & ToggleButtonGroup',
		exports: ['ToggleButton', 'ToggleButtonGroup'],
		category: 'Actions & Feedback',
		keywords: ['toggle', 'pressed', 'toolbar', 'bold', 'italic', 'filter', 'bookmark'],
		whenToUse: 'Button that holds pressed/unpressed state (e.g. Bold/Italic in editor, view mode toggle).',
		vsAlternatives: 'Use Switch for settings; use Tabs for switching full view panels.',
		anatomy: ['base'],
		bindables: ['isSelected', 'value'],
		props: [
			{ name: 'isSelected', type: 'boolean', default: 'false', desc: 'Bindable pressed state.' },
			{ name: 'type', type: "'single' | 'multiple'", default: "'single'", desc: 'ToggleButtonGroup mode.' }
		],
		example: `<ToggleButton bind:isSelected={pinned} color="secondary">Pin</ToggleButton>`
	},
	{
		slug: 'spinner',
		name: 'Spinner',
		exports: ['Spinner'],
		category: 'Actions & Feedback',
		keywords: ['loading', 'loader', 'wait', 'busy', 'dots', 'wave'],
		whenToUse: 'Indeterminate loading state inside buttons, sections, or empty tables.',
		vsAlternatives: 'Use Skeleton for content layout placeholders; use Progress for known completion percentage.',
		anatomy: ['base', 'wrapper', 'circle1', 'circle2', 'dots', 'label'],
		variants: ['default', 'simple', 'gradient', 'wave', 'dots', 'spinner'],
		props: [
			{ name: 'variant', type: "'default' | 'simple' | 'gradient' | 'wave' | 'dots' | 'spinner'", default: "'default'", desc: 'Animation style.' },
			{ name: 'label', type: 'string', default: 'undefined', desc: 'Optional loading caption.' }
		],
		example: `<Spinner variant="gradient" color="primary" label="Loading..." />`
	},
	{
		slug: 'progress',
		name: 'Progress',
		exports: ['Progress'],
		category: 'Actions & Feedback',
		keywords: ['bar', 'upload', 'download', 'percent', 'step', 'meter'],
		whenToUse: 'Linear progress bar for file uploads, multi-step completion, or resource usage.',
		vsAlternatives: 'Use CircularProgress for compact circular dashboards or cards.',
		anatomy: ['base', 'labelWrapper', 'label', 'value', 'track', 'indicator'],
		props: [
			{ name: 'value', type: 'number', default: '0', desc: 'Current value.' },
			{ name: 'showValueLabel', type: 'boolean', default: 'false', desc: 'Display formatted percentage.' },
			{ name: 'isIndeterminate', type: 'boolean', default: 'false', desc: 'Continuous loading bar.' },
			{ name: 'isStriped', type: 'boolean', default: 'false', desc: 'Striped fill.' }
		],
		example: `<Progress label="Uploading" value={75} showValueLabel color="primary" />`
	},
	{
		slug: 'circular-progress',
		name: 'CircularProgress',
		exports: ['CircularProgress'],
		category: 'Actions & Feedback',
		keywords: ['ring', 'donut', 'gauge', 'percent', 'loading'],
		whenToUse: 'Compact circular progress ring with optional centered percentage.',
		vsAlternatives: 'Use Progress for wide horizontal bars.',
		anatomy: ['base', 'svgWrapper', 'svg', 'track', 'indicator', 'value', 'label'],
		props: [
			{ name: 'value', type: 'number | undefined', default: 'undefined', desc: 'Indeterminate when omitted.' },
			{ name: 'showValueLabel', type: 'boolean', default: 'false', desc: 'Show value inside ring.' }
		],
		example: `<CircularProgress value={82} showValueLabel color="success" size="lg" />`
	},
	{
		slug: 'skeleton',
		name: 'Skeleton',
		exports: ['Skeleton'],
		category: 'Actions & Feedback',
		keywords: ['placeholder', 'shimmer', 'loading', 'card skeleton'],
		whenToUse: 'Shimmering placeholder matching the shape of incoming cards, avatars, or text lines.',
		vsAlternatives: 'Use Spinner for action buttons or short inline loading.',
		anatomy: ['base', 'content'],
		props: [{ name: 'isLoaded', type: 'boolean', default: 'false', desc: 'Fades in child content when true.' }],
		example: `<Skeleton isLoaded={ready} class="rounded-lg"><div class="h-24">Loaded Content</div></Skeleton>`
	},
	{
		slug: 'alert',
		name: 'Alert',
		exports: ['Alert'],
		category: 'Actions & Feedback',
		keywords: ['banner', 'callout', 'warning', 'error', 'info', 'success', 'notice'],
		whenToUse: 'Persistent inline banner communicating info, warnings, errors, or success inside a page.',
		vsAlternatives: 'Use Toast for transient floating notifications; use AlertDialog for blocking confirmations.',
		anatomy: ['base', 'mainWrapper', 'title', 'description', 'iconWrapper', 'alertIcon', 'closeButton'],
		variants: ['flat', 'solid', 'faded', 'bordered'],
		bindables: ['isVisible'],
		props: [
			{ name: 'title', type: 'string | Snippet', default: 'undefined', desc: 'Alert heading.' },
			{ name: 'description', type: 'string | Snippet', default: 'undefined', desc: 'Supporting text.' },
			{ name: 'isClosable', type: 'boolean', default: 'false', desc: 'Show dismiss button.' }
		],
		example: `<Alert color="warning" variant="flat" title="Attention" description="API key expires soon." isClosable />`
	},
	{
		slug: 'badge',
		name: 'Badge',
		exports: ['Badge'],
		category: 'Actions & Feedback',
		keywords: ['count', 'notification', 'dot', 'corner', 'status', 'unread', 'pill'],
		whenToUse: 'Corner notification counter/dot on an Avatar/Button, OR standalone compact pill badge.',
		vsAlternatives: 'Use Chip for interactive tags, removable pills, or status pills with dot/avatar.',
		anatomy: ['base', 'badge'],
		variants: ['solid', 'flat', 'faded', 'shadow'],
		props: [
			{ name: 'content', type: 'string | number | Snippet', default: 'undefined', desc: 'Corner counter; omit for standalone inline badge.' },
			{ name: 'placement', type: "'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'", default: "'top-right'", desc: 'Corner position.' },
			{ name: 'shape', type: "'circle' | 'rectangle'", default: "'rectangle'", desc: 'Adjusts inset for circular avatars.' },
			{ name: 'isDot', type: 'boolean', default: 'false', desc: 'Compact dot indicator.' }
		],
		example: `<Badge content={5} color="danger" shape="circle"><Avatar name="User" /></Badge>`
	},
	{
		slug: 'chip',
		name: 'Chip & TagGroup',
		exports: ['Chip', 'TagGroup'],
		category: 'Actions & Feedback',
		keywords: ['tag', 'pill', 'status', 'label', 'category', 'removable', 'filter'],
		whenToUse: 'Status pills (dot variant), category labels, or closable/selectable tag lists (TagGroup).',
		vsAlternatives: 'Use Badge for numeric corner counters.',
		anatomy: ['base', 'content', 'dot', 'avatar', 'closeButton'],
		variants: ['flat', 'solid', 'bordered', 'light', 'faded', 'shadow', 'dot'],
		props: [
			{ name: 'variant', type: "'flat' | 'solid' | 'bordered' | 'light' | 'faded' | 'shadow' | 'dot'", default: "'flat'", desc: 'Chip surface style.' },
			{ name: 'onClose', type: '(e: MouseEvent) => void', default: 'undefined', desc: 'Shows close X button.' }
		],
		example: `<Chip color="success" variant="dot">Active</Chip>`
	},

	// DATA DISPLAY
	{
		slug: 'avatar',
		name: 'Avatar & AvatarGroup',
		exports: ['Avatar', 'AvatarGroup'],
		category: 'Data Display',
		keywords: ['profile', 'picture', 'initials', 'user image', 'team'],
		whenToUse: 'Displaying user profile photos, fallback initials, or overlapping team member stacks (AvatarGroup).',
		vsAlternatives: 'Use User to display Avatar + name + subtitle together; use Image for general photos.',
		anatomy: ['base', 'img', 'fallback', 'name', 'icon'],
		props: [
			{ name: 'src', type: 'string', default: 'undefined', desc: 'Image URL.' },
			{ name: 'name', type: 'string', default: 'undefined', desc: 'Generates initials fallback.' },
			{ name: 'isBordered', type: 'boolean', default: 'false', desc: 'Adds AvelixUI offset ring.' }
		],
		example: `<Avatar name="Jane Doe" isBordered color="primary" />`
	},
	{
		slug: 'user',
		name: 'User',
		exports: ['User'],
		category: 'Data Display',
		keywords: ['author', 'member', 'profile row', 'account'],
		whenToUse: 'Compact user cell combining Avatar, display name, and role/email description (great in Table cells).',
		anatomy: ['base', 'wrapper', 'name', 'description'],
		props: [
			{ name: 'name', type: 'string | Snippet', default: 'required', desc: 'Primary display name.' },
			{ name: 'description', type: 'string | Snippet', default: 'undefined', desc: 'Email or role.' },
			{ name: 'avatarProps', type: 'object', default: '{}', desc: 'Forwarded to inner Avatar.' }
		],
		example: `<User name="Jane Doe" description="jane@example.com" avatarProps={{ size: 'sm', color: 'primary' }} />`
	},
	{
		slug: 'profile-card',
		name: 'ProfileCard',
		exports: ['ProfileCard'],
		category: 'Data Display',
		keywords: ['profile', 'profile card', 'member', 'account', 'avatar', 'presence', 'verified', 'bio'],
		whenToUse: 'Rich profile card with cover, avatars, presence status, verification badge, stats, and actions.',
		vsAlternatives: 'Use User for compact inline identity rows; use Avatar for photos alone.',
		anatomy: ['base', 'cover', 'avatar', 'body', 'name', 'description', 'stats', 'actions'],
		props: [
			{ name: 'name', type: 'string', default: 'required', desc: 'Profile display name.' },
			{ name: 'description', type: 'string', default: 'undefined', desc: 'Role, handle, or short bio.' },
			{ name: 'src', type: 'string', default: 'undefined', desc: 'Avatar image URL.' },
			{ name: 'coverSrc', type: 'string', default: 'undefined', desc: 'Optional cover image.' },
			{ name: 'status', type: "'online' | 'offline' | 'away' | 'busy'", default: 'undefined', desc: 'Presence dot.' },
			{ name: 'isVerified', type: 'boolean', default: 'false', desc: 'Verification check badge.' },
			{ name: 'stats', type: 'ProfileStat[]', default: '[]', desc: 'Compact metric row.' }
		],
		example: `<ProfileCard name="Jane Doe" description="Senior Design Engineer" status="online" isVerified stats={[{ label: 'Projects', value: 24 }, { label: 'Followers', value: '12.8k' }]} />`
	},
	{
		slug: 'card',
		name: 'Card',
		exports: ['Card', 'CardHeader', 'CardBody', 'CardFooter'],
		category: 'Data Display',
		keywords: ['panel', 'box', 'container', 'tile', 'pressable', 'glass', 'header', 'footer'],
		whenToUse: 'Structured content card with Header/Body/Footer, optional isPressable ripple or isBlurred glass.',
		vsAlternatives: 'Use Surface for simple unpadded/structural background elevation.',
		anatomy: ['base', 'header', 'body', 'footer'],
		props: [
			{ name: 'shadow', type: "'none' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Shadow elevation.' },
			{ name: 'isPressable', type: 'boolean', default: 'false', desc: 'Clickable card with ripple.' },
			{ name: 'isHoverable', type: 'boolean', default: 'false', desc: 'Hover background shift.' },
			{ name: 'isBlurred', type: 'boolean', default: 'false', desc: 'Frosted glass blur.' }
		],
		example: `<Card><Card.Header>Title</Card.Header><Card.Body>Body text</Card.Body></Card>`
	},
	{
		slug: 'image',
		name: 'Image',
		exports: ['Image'],
		category: 'Data Display',
		keywords: ['photo', 'media', 'picture', 'zoom', 'blur', 'fallback'],
		whenToUse: 'Rich media image with loading skeleton shimmer, fallbackSrc, isZoomed, and ambient isBlurred glow.',
		anatomy: ['wrapper', 'zoomedWrapper', 'img', 'blurredImg'],
		props: [
			{ name: 'isBlurred', type: 'boolean', default: 'false', desc: 'Ambient blurred shadow duplicate.' },
			{ name: 'isZoomed', type: 'boolean', default: 'false', desc: 'Scale zoom on hover.' },
			{ name: 'fallbackSrc', type: 'string', default: 'undefined', desc: 'Fallback URL on error.' }
		],
		example: `<Image width={300} isBlurred isZoomed src="/hero.jpg" alt="Preview" />`
	},
	{
		slug: 'code',
		name: 'Code',
		exports: ['Code'],
		category: 'Data Display',
		keywords: ['inline code', 'monospace', 'token', 'prop', 'type'],
		whenToUse: 'Inline monospace code snippet or API token pill.',
		vsAlternatives: 'Use Snippet for copyable CLI commands or multi-line blocks.',
		anatomy: ['base'],
		props: [{ name: 'color', type: 'AvelixUIColor', default: "'default'", desc: 'Semantic tint.' }],
		example: `<Code color="primary">npm install avelix-ui</Code>`
	},
	{
		slug: 'snippet',
		name: 'Snippet',
		exports: ['Snippet'],
		category: 'Data Display',
		keywords: ['terminal', 'cli', 'copy', 'command', 'install'],
		whenToUse: 'Copyable CLI command or code snippet with one-click clipboard button.',
		anatomy: ['base', 'pre', 'symbol', 'copyButton', 'checkIcon', 'copyIcon'],
		variants: ['flat', 'solid', 'bordered', 'shadow'],
		props: [
			{ name: 'symbol', type: 'string', default: "'$'", desc: 'Prefix symbol.' },
			{ name: 'hideCopyButton', type: 'boolean', default: 'false', desc: 'Hide copy button.' }
		],
		example: `<Snippet symbol="pnpm">add avelix-ui</Snippet>`
	},
	{
		slug: 'kbd',
		name: 'Kbd',
		exports: ['Kbd'],
		category: 'Data Display',
		keywords: ['keyboard', 'shortcut', 'hotkey', 'command', 'ctrl'],
		whenToUse: 'Keyboard shortcut keycap display (e.g. ⌘K, ⇧P).',
		anatomy: ['base', 'abbr', 'content'],
		props: [{ name: 'keys', type: 'KbdKey | KbdKey[]', default: 'undefined', desc: 'Modifier key symbols.' }],
		example: `<Kbd keys={['command']}>K</Kbd>`
	},
	{
		slug: 'stat-card',
		name: 'StatCard',
		exports: ['StatCard'],
		category: 'Data Display',
		keywords: ['kpi', 'metric', 'analytics', 'dashboard', 'revenue', 'sparkline', 'trend'],
		whenToUse: 'KPI metric card with eight presentation variants: default, compact, icon, progress, comparison, gradient, mini, and ring.',
		vsAlternatives: 'Use Card for arbitrary layouts without metric/trend semantics.',
		variants: ['default', 'compact', 'icon', 'progress', 'comparison', 'gradient', 'mini', 'ring'],
		props: [
			{ name: 'label', type: 'string', default: 'required', desc: 'Metric label.' },
			{ name: 'value', type: 'string | number', default: 'required', desc: 'Primary formatted metric.' },
			{ name: 'variant', type: 'StatCardVariant', default: "'default'", desc: 'Presentation preset.' },
			{ name: 'trend', type: "'up' | 'down' | 'neutral'", default: "'neutral'", desc: 'Trend intent color.' },
			{ name: 'sparkline', type: 'number[]', default: 'undefined', desc: 'Numeric values plotted as sparkline.' },
			{ name: 'progress', type: 'number', default: 'undefined', desc: 'Progress value for progress/ring variants.' },
			{ name: 'tooltip', type: 'string | Snippet', default: 'undefined', desc: 'Informative hover/focus tooltip.' }
		],
		example: `<StatCard label="Revenue" value="$48,290" trend="up" changeLabel="+18%" sparkline={[12, 18, 26, 39]} tooltip="Net revenue expansion over the last 30 days." />`
	},
	{
		slug: 'sparkline',
		name: 'Sparkline',
		exports: ['Sparkline'],
		category: 'Data Display',
		keywords: ['chart', 'trend', 'mini chart', 'metric', 'spark', 'line'],
		whenToUse: 'Compact trend line for KPI cards, table cells, and tight spaces.',
		anatomy: ['Sparkline', 'line', 'area'],
		props: [
			{ name: 'data', type: 'number[]', default: '[]', desc: 'Series values.' },
			{ name: 'color', type: 'AvelixUIColor', default: "'primary'", desc: 'Semantic line color.' },
			{ name: 'height', type: 'number', default: '40', desc: 'Height in pixels.' }
		],
		example: `<Sparkline data={[12, 18, 15, 24, 30]} color="success" />`
	},
	{
		slug: 'line-chart',
		name: 'LineChart',
		exports: ['LineChart'],
		category: 'Data Display',
		keywords: ['chart', 'line', 'trend', 'analytics', 'series', 'multi-series'],
		whenToUse: 'Multi-series trend comparison with grid, legend, and hover tooltip.',
		anatomy: ['legend', 'plot', 'axis', 'tooltip'],
		props: [
			{ name: 'series', type: 'ChartSeries[]', default: '[]', desc: 'Named series.' },
			{ name: 'categories', type: 'string[]', default: '[]', desc: 'X-axis labels.' },
			{ name: 'height', type: 'number', default: '240', desc: 'Plot height.' }
		],
		example: `<LineChart categories={['Jan','Feb','Mar']} series={[{ name: 'Users', color: 'primary', data: [120, 180, 160] }]} />`
	},
	{
		slug: 'area-chart',
		name: 'AreaChart',
		exports: ['AreaChart'],
		category: 'Data Display',
		keywords: ['chart', 'area', 'revenue', 'trend', 'analytics'],
		whenToUse: 'Area/trend chart with soft series fills and shared tooltip.',
		anatomy: ['legend', 'plot', 'axis', 'tooltip'],
		props: [
			{ name: 'series', type: 'ChartSeries[]', default: '[]', desc: 'Named series.' },
			{ name: 'categories', type: 'string[]', default: '[]', desc: 'X-axis labels.' }
		],
		example: `<AreaChart categories={['Jan','Feb']} series={[{ name: 'Revenue', color: 'primary', data: [48, 56] }]} />`
	},
	{
		slug: 'bar-chart',
		name: 'BarChart',
		exports: ['BarChart'],
		category: 'Data Display',
		keywords: ['chart', 'bar', 'column', 'stacked', 'grouped', 'comparison'],
		whenToUse: 'Grouped or stacked category comparisons, vertical or horizontal.',
		anatomy: ['legend', 'bars', 'axis', 'tooltip'],
		props: [
			{ name: 'series', type: 'ChartSeries[]', default: '[]', desc: 'Named series.' },
			{ name: 'categories', type: 'string[]', default: '[]', desc: 'Category labels.' },
			{ name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", desc: 'Bar direction.' },
			{ name: 'stacked', type: 'boolean', default: 'false', desc: 'Stack series.' }
		],
		example: `<BarChart categories={['Q1','Q2']} series={[{ name: 'Direct', color: 'primary', data: [32, 42] }]} />`
	},
	{
		slug: 'donut-chart',
		name: 'DonutChart',
		exports: ['DonutChart'],
		category: 'Data Display',
		keywords: ['chart', 'donut', 'pie', 'distribution', 'share', 'mix'],
		whenToUse: 'Part-to-whole distribution with center label and legend.',
		anatomy: ['ring', 'centerLabel', 'legend'],
		props: [
			{ name: 'data', type: 'ChartDatum[]', default: '[]', desc: 'Labeled values.' },
			{ name: 'size', type: 'number', default: '220', desc: 'Diameter.' },
			{ name: 'centerLabel', type: 'string', default: 'undefined', desc: 'Center caption.' }
		],
		example: `<DonutChart data={[{ label: 'Enterprise', value: 52, color: 'primary' }, { label: 'Pro', value: 28, color: 'secondary' }]} centerLabel="MRR" />`
	},
	{
		slug: 'gauge-chart',
		name: 'GaugeChart',
		exports: ['GaugeChart'],
		category: 'Data Display',
		keywords: ['chart', 'gauge', 'goal', 'health', 'target', 'radial'],
		whenToUse: 'Goal pacing or health score with target marker.',
		anatomy: ['track', 'indicator', 'targetMarker', 'valueLabel'],
		props: [
			{ name: 'value', type: 'number', default: '0', desc: 'Current value.' },
			{ name: 'target', type: 'number', default: 'undefined', desc: 'Optional target marker.' }
		],
		example: `<GaugeChart value={76} target={85} label="Quarterly goal" />`
	},
	{
		slug: 'heatmap',
		name: 'Heatmap',
		exports: ['Heatmap'],
		category: 'Data Display',
		keywords: ['chart', 'heatmap', 'activity', 'contribution', 'matrix', 'intensity'],
		whenToUse: 'Activity/contribution intensity matrix with row and column labels.',
		anatomy: ['rows', 'columns', 'cells', 'legend'],
		props: [
			{ name: 'rows', type: 'string[]', default: '[]', desc: 'Row labels.' },
			{ name: 'columns', type: 'string[]', default: '[]', desc: 'Column labels.' },
			{ name: 'values', type: 'number[][]', default: '[]', desc: 'Value matrix.' }
		],
		example: `<Heatmap rows={['Mon']} columns={['W1']} values={[[3]]} />`
	},
	{
		slug: 'radar-chart',
		name: 'RadarChart',
		exports: ['RadarChart'],
		category: 'Data Display',
		keywords: ['chart', 'radar', 'spider', 'scorecard', 'multi-axis', 'comparison'],
		whenToUse: 'Multi-axis scorecard comparison across product or team dimensions.',
		anatomy: ['axes', 'rings', 'series', 'legend'],
		props: [
			{ name: 'axes', type: 'string[]', default: '[]', desc: 'Axis labels.' },
			{ name: 'series', type: 'ChartSeries[]', default: '[]', desc: 'Series aligned with axes.' }
		],
		example: `<RadarChart axes={['Product','Design']} series={[{ name: 'Quarter', color: 'primary', data: [82, 74] }]} />`
	},
	{
		slug: 'funnel-chart',
		name: 'FunnelChart',
		exports: ['FunnelChart'],
		category: 'Data Display',
		keywords: ['chart', 'funnel', 'conversion', 'stages', 'dropoff', 'pipeline'],
		whenToUse: 'Stage-by-stage conversion and drop-off visualization.',
		anatomy: ['stages', 'bars', 'conversion'],
		props: [
			{ name: 'stages', type: 'FunnelStage[]', default: '[]', desc: 'Ordered stages.' },
			{ name: 'showConversion', type: 'boolean', default: 'true', desc: 'Show stage conversion.' }
		],
		example: `<FunnelChart stages={[{ label: 'Visitors', value: 48200 }, { label: 'Paid', value: 2910 }]} />`
	},
	{
		slug: 'scatter-chart',
		name: 'ScatterChart',
		exports: ['ScatterChart'],
		category: 'Data Display',
		keywords: ['chart', 'scatter', 'correlation', 'cohort', 'points', 'x y'],
		whenToUse: 'Correlation or cohort analysis across two numeric dimensions.',
		anatomy: ['grid', 'points', 'axis', 'tooltip'],
		props: [
			{ name: 'points', type: 'ScatterPoint[]', default: '[]', desc: 'X/Y points.' },
			{ name: 'xLabel', type: 'string', default: 'undefined', desc: 'X-axis caption.' },
			{ name: 'yLabel', type: 'string', default: 'undefined', desc: 'Y-axis caption.' }
		],
		example: `<ScatterChart points={[{ x: 18, y: 92, label: 'Acme' }]} xLabel="Spend" yLabel="Retention" />`
	},
	{
		slug: 'empty-state',
		name: 'EmptyState',
		exports: ['EmptyState'],
		category: 'Data Display',
		keywords: ['empty', 'zero state', 'no results', 'placeholder', 'no data'],
		whenToUse: 'Empty list, zero-search-results, or onboarding placeholder with icon, title, and CTA buttons.',
		variants: ['bordered', 'flat'],
		snippets: ['icon', 'actions'],
		props: [
			{ name: 'title', type: 'string', default: 'required', desc: 'Headline text.' },
			{ name: 'description', type: 'string', default: 'undefined', desc: 'Guidance text.' }
		],
		example: `<EmptyState title="No records yet" description="Create your first project to get started." />`
	},
	{
		slug: 'timeline',
		name: 'Timeline',
		exports: ['Timeline', 'TimelineItem'],
		category: 'Data Display',
		keywords: ['history', 'activity', 'audit log', 'changelog', 'chronology', 'events'],
		whenToUse: 'Vertical chronological feed for activity logs, deployments, or milestones.',
		vsAlternatives: 'Use Stepper for interactive multi-step forms or wizards.',
		props: [
			{ name: 'title', type: 'string', default: 'required', desc: 'Event heading on Timeline.Item.' },
			{ name: 'timestamp', type: 'string', default: 'undefined', desc: 'Time label.' },
			{ name: 'color', type: 'AvelixUIColor', default: "'primary'", desc: 'Timeline dot color.' }
		],
		example: `<Timeline><Timeline.Item title="Deployed" timestamp="2m ago" color="success" /></Timeline>`
	},
	// AI & CHAT
	{
		slug: 'chat',
		name: 'Chat',
		exports: ['Chat'],
		category: 'AI & Chat',
		keywords: ['chat', 'ai chat', 'assistant', 'conversation', 'thread', 'scroll container'],
		whenToUse: 'Outer conversation container with sticky header/footer slots, auto-scrolling message feed, empty state, and jump-to-latest control.',
		vsAlternatives: 'Use ChatMessage, ChatInput, and ChatTypingIndicator individually when building custom layouts.',
		anatomy: ['base', 'header', 'body', 'messages', 'emptyState', 'footer'],
		variants: ['bordered', 'flat', 'minimal'],
		radii: ['none', 'sm', 'md', 'lg'],
		snippets: ['header', 'emptyState', 'footer'],
		props: [
			{ name: 'variant', type: "'bordered' | 'flat' | 'minimal'", default: "'bordered'", desc: 'Chat container visual style.' },
			{ name: 'autoScrollKey', type: 'unknown', default: 'undefined', desc: 'Triggers smooth scroll-to-bottom when updated (e.g. messages.length).' },
			{ name: 'isEmpty', type: 'boolean', default: 'false', desc: 'Shows emptyState snippet instead of messages.' }
		],
		example: `<Chat autoScrollKey={messages.length} class="h-[460px]">
  {#each messages as msg (msg.id)}
    <ChatMessage role={msg.role} author={msg.author} content={msg.content} />
  {/each}
  {#snippet footer()}
    <ChatInput bind:value={draft} onSend={handleSend} />
  {/snippet}
</Chat>`
	},
	{
		slug: 'chat-message',
		name: 'ChatMessage',
		exports: ['ChatMessage'],
		category: 'AI & Chat',
		keywords: ['bubble', 'message', 'chat bubble', 'assistant', 'user', 'system', 'streaming', 'regenerate', 'copy'],
		whenToUse: 'Standalone message bubble for user/assistant/system roles with avatar, timestamp, streaming caret, error alert surface, and copy/regenerate actions.',
		anatomy: ['messageRow', 'messageContentWrap', 'messageHeader', 'messageBubble', 'messageActions'],
		snippets: ['actions', 'avatar'],
		props: [
			{ name: 'role', type: "'user' | 'assistant' | 'system'", default: "'assistant'", desc: 'Controls bubble alignment and colors.' },
			{ name: 'content', type: 'string', default: 'undefined', desc: 'Message text (or pass rich markup via children).' },
			{ name: 'isStreaming', type: 'boolean', default: 'false', desc: 'Displays blinking caret while streaming.' },
			{ name: 'isError', type: 'boolean', default: 'false', desc: 'Styles bubble with danger surface.' },
			{ name: 'onCopy / onRegenerate', type: 'Callbacks', default: 'undefined', desc: 'Action bar callbacks.' }
		],
		example: `<ChatMessage role="assistant" author="HeroAI" content="Hello!" onRegenerate={retry} />`
	},
	{
		slug: 'chat-input',
		name: 'ChatInput',
		exports: ['ChatInput'],
		category: 'AI & Chat',
		keywords: ['composer', 'prompt', 'chat input', 'enter to send', 'stop generation', 'ai input'],
		whenToUse: 'Standalone auto-resizing prompt composer with Enter-to-send / Shift+Enter newline, shortcut hint, toolbar slot, and loading Stop toggle.',
		anatomy: ['composer', 'textarea', 'composerToolbar'],
		bindables: ['value'],
		snippets: ['startToolbar'],
		props: [
			{ name: 'value', type: 'string', default: "''", desc: 'Bindable prompt text.' },
			{ name: 'isLoading', type: 'boolean', default: 'false', desc: 'Shows Stop button when onStop is set.' },
			{ name: 'onSend', type: '(message: string) => void', default: 'undefined', desc: 'Called on Enter or Send click.' },
			{ name: 'onStop', type: '() => void', default: 'undefined', desc: 'Called when Stop button is clicked.' }
		],
		example: `<ChatInput bind:value={draft} isLoading={streaming} onSend={send} onStop={stop} />`
	},
	{
		slug: 'chat-typing',
		name: 'ChatTypingIndicator',
		exports: ['ChatTypingIndicator'],
		category: 'AI & Chat',
		keywords: ['typing', 'dots', 'thinking', 'ai status', 'loading bubble'],
		whenToUse: 'Standalone animated 3-dot bubble showing AI thinking or typing status.',
		anatomy: ['base'],
		props: [{ name: 'label', type: 'string', default: 'undefined', desc: 'Optional status label next to dots.' }],
		example: `<ChatTypingIndicator label="HeroAI is thinking..." />`
	},
	{
		slug: 'chat-tool-call',
		name: 'ChatToolCall',
		exports: ['ChatToolCall'],
		category: 'AI & Chat',
		keywords: ['tool call', 'thinking', 'reasoning', 'mcp', 'agent step', 'accordion'],
		whenToUse: 'Expandable AI thinking step or tool execution status panel with duration and detail payload.',
		anatomy: ['base', 'trigger', 'statusDot', 'titleWrap', 'title', 'duration', 'content'],
		bindables: ['isExpanded'],
		props: [
			{ name: 'title', type: 'string', default: 'required', desc: 'Step title.' },
			{ name: 'status', type: "'pending' | 'running' | 'success' | 'error'", default: "'running'", desc: 'Execution status.' },
			{ name: 'duration', type: 'string', default: 'undefined', desc: 'Optional duration label.' }
		],
		example: `<ChatToolCall title="Search docs" status="success" duration="0.4s">Found 3 matches</ChatToolCall>`
	},
	{
		slug: 'chat-prompt-suggestions',
		name: 'ChatPromptSuggestions',
		exports: ['ChatPromptSuggestions'],
		category: 'AI & Chat',
		keywords: ['prompts', 'starter', 'quick replies', 'suggestions', 'ai starters'],
		whenToUse: 'Grid or pill row of clickable starter prompts or follow-ups in Chat emptyState/composer.',
		variants: ['bordered', 'flat'],
		props: [
			{ name: 'items', type: 'PromptSuggestionItem[]', default: '[]', desc: 'Prompt items.' },
			{ name: 'layout', type: "'grid' | 'row'", default: "'grid'", desc: 'Card grid or pill row.' },
			{ name: 'onSelect', type: '(item) => void', default: 'undefined', desc: 'Selection handler.' }
		],
		example: `<ChatPromptSuggestions items={prompts} onSelect={(p) => send(p.prompt)} />`
	},
	{
		slug: 'chat-attachment',
		name: 'ChatAttachment',
		exports: ['ChatAttachment'],
		category: 'AI & Chat',
		keywords: ['file chip', 'attachment', 'preview', 'upload chip', 'image preview'],
		whenToUse: 'Compact file/code/image chip for chat inputs and message bubbles.',
		props: [
			{ name: 'name', type: 'string', default: 'required', desc: 'File name.' },
			{ name: 'type', type: "'file' | 'image' | 'code'", default: "'file'", desc: 'Icon/badge type.' },
			{ name: 'isRemovable', type: 'boolean', default: 'false', desc: 'Shows remove button.' }
		],
		example: `<ChatAttachment name="app.svelte" sizeLabel="8 KB" type="code" isRemovable />`
	},

	// NAVIGATION
	{
		slug: 'tabs',
		name: 'Tabs',
		exports: ['Tabs', 'TabList', 'Tab', 'TabPanel'],
		category: 'Navigation',
		keywords: ['tab', 'switch view', 'sections', 'underlined', 'pill', 'cursor'],
		whenToUse: 'Switching between related views/panels in place with AvelixUI animated sliding cursor.',
		vsAlternatives: 'Use Breadcrumbs for hierarchy; use Accordion for vertically stacked collapsible sections.',
		anatomy: ['base', 'tabList', 'tab', 'tabContent', 'cursor', 'panel'],
		variants: ['solid', 'underlined', 'bordered', 'light'],
		bindables: ['selectedKey'],
		props: [
			{ name: 'selectedKey', type: 'string', default: "''", desc: 'Bindable active tab key.' },
			{ name: 'items', type: 'TabDefinition[]', default: 'undefined', desc: 'Optional data-driven tabs.' },
			{ name: 'isVertical', type: 'boolean', default: 'false', desc: 'Vertical tab list.' }
		],
		example: `<Tabs bind:selectedKey={tab} color="primary" items={[{ key: 'a', title: 'Overview', content: 'Overview' }, { key: 'b', title: 'Settings', content: 'Settings' }]} />`
	},
	{
		slug: 'accordion',
		name: 'Accordion & Disclosure',
		exports: ['Accordion', 'AccordionItem', 'Disclosure', 'DisclosureItem'],
		category: 'Navigation',
		keywords: ['collapse', 'expand', 'faq', 'disclosure', 'fold'],
		whenToUse: 'Expandable/collapsible vertical sections (FAQs, settings groups, disclosure panels).',
		variants: ['light', 'shadow', 'bordered', 'splitted'],
		bindables: ['selectedKeys'],
		props: [
			{ name: 'selectionMode', type: "'single' | 'multiple'", default: "'single'", desc: 'Allow 1 or many open items.' },
			{ name: 'variant', type: "'light' | 'shadow' | 'bordered' | 'splitted'", default: "'light'", desc: 'Container style.' }
		],
		example: `<Accordion variant="splitted"><Accordion.Item value="1" title="FAQ 1">Answer</Accordion.Item></Accordion>`
	},
	{
		slug: 'breadcrumbs',
		name: 'Breadcrumbs',
		exports: ['Breadcrumbs', 'BreadcrumbItem'],
		category: 'Navigation',
		keywords: ['path', 'hierarchy', 'trail', 'location'],
		whenToUse: 'Showing current page location within a nested hierarchy.',
		variants: ['light', 'solid', 'bordered'],
		props: [{ name: 'separator', type: 'string', default: "'/'", desc: 'Separator char or >.' }],
		example: `<Breadcrumbs><Breadcrumbs.Item href="/">Home</Breadcrumbs.Item><Breadcrumbs.Item isCurrent>Docs</Breadcrumbs.Item></Breadcrumbs>`
	},
	{
		slug: 'pagination',
		name: 'Pagination',
		exports: ['Pagination'],
		category: 'Navigation',
		keywords: ['page', 'next', 'prev', 'table pages', 'list'],
		whenToUse: 'Navigating paged tables or search results.',
		variants: ['flat', 'bordered', 'light', 'faded'],
		bindables: ['page'],
		props: [
			{ name: 'total', type: 'number', default: '1', desc: 'Total item/page count.' },
			{ name: 'page', type: 'number', default: '1', desc: 'Bindable current page.' },
			{ name: 'showShadow', type: 'boolean', default: 'false', desc: 'Colored active shadow.' }
		],
		example: `<Pagination total={10} bind:page={currentPage} showShadow color="primary" />`
	},
	{
		slug: 'navbar',
		name: 'Navbar',
		exports: ['Navbar', 'NavbarBrand', 'NavbarContent', 'NavbarItem', 'NavbarMenuToggle', 'NavbarMenu', 'NavbarMenuItem'],
		category: 'Navigation',
		keywords: ['header', 'top bar', 'navigation', 'menu', 'mobile drawer'],
		whenToUse: 'Top application header bar with brand, centered/end items, frosted blur, and mobile menu toggle.',
		props: [
			{ name: 'isBordered', type: 'boolean', default: 'false', desc: 'Bottom border.' },
			{ name: 'isBlurred', type: 'boolean', default: 'true', desc: 'Backdrop blur.' },
			{ name: 'shouldHideOnScroll', type: 'boolean', default: 'false', desc: 'Auto-hide on scroll down.' }
		],
		example: `<Navbar isBordered isBlurred><Navbar.Brand>App</Navbar.Brand></Navbar>`
	},
	{
		slug: 'link',
		name: 'Link',
		exports: ['Link'],
		category: 'Navigation',
		keywords: ['anchor', 'url', 'href', 'external', 'navigation'],
		whenToUse: 'Styled accessible text or block links with external icon support.',
		props: [
			{ name: 'underline', type: "'none' | 'hover' | 'always' | 'active' | 'focus'", default: "'none'", desc: 'Underline style.' },
			{ name: 'isExternal', type: 'boolean', default: 'false', desc: 'Opens in new tab securely.' },
			{ name: 'isBlock', type: 'boolean', default: 'false', desc: 'Hover pill highlight.' }
		],
		example: `<Link href="https://avelix.com" isExternal showAnchorIcon>AvelixUI</Link>`
	},
	{
		slug: 'toolbar',
		name: 'Toolbar',
		exports: ['Toolbar'],
		category: 'Navigation',
		keywords: ['action bar', 'editor toolbar', 'controls'],
		whenToUse: 'Grouping compact action buttons/toggles with keyboard arrow navigation.',
		props: [{ name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: 'Bar direction.' }],
		example: `<Toolbar><Button size="sm" variant="light">Cut</Button><Button size="sm" variant="light">Copy</Button></Toolbar>`
	},
	{
		slug: 'sidebar',
		name: 'Sidebar',
		exports: ['Sidebar', 'SidebarGroup', 'SidebarItem'],
		category: 'Navigation',
		keywords: ['sidebar', 'rail', 'app nav', 'menu', 'collapsible navigation'],
		whenToUse: 'Left/right application sidebar with collapsible icon-rail mode, grouped items, and badges.',
		vsAlternatives: 'Use Navbar for top horizontal navigation.',
		anatomy: ['base', 'header', 'body', 'footer', 'group', 'groupTitle', 'item'],
		variants: ['bordered', 'flat'],
		bindables: ['activeKey', 'isCollapsed'],
		props: [
			{ name: 'activeKey', type: 'string', default: "''", desc: 'Active item key.' },
			{ name: 'isCollapsed', type: 'boolean', default: 'false', desc: 'Collapses sidebar to compact icon rail.' }
		],
		example: `<Sidebar bind:activeKey><Sidebar.Group title="Main"><Sidebar.Item itemKey="home">Home</Sidebar.Item></Sidebar.Group></Sidebar>`
	},
	{
		slug: 'stepper',
		name: 'Stepper',
		exports: ['Stepper'],
		category: 'Navigation',
		keywords: ['wizard', 'steps', 'multi-step', 'checkout', 'onboarding'],
		whenToUse: 'Interactive multi-step wizard progress bar with solid/flat/bordered steps, active ring halo, and horizontal & vertical connectors.',
		vsAlternatives: 'Use Timeline for non-interactive chronological logs.',
		anatomy: ['base', 'step', 'trigger', 'indicator', 'labelWrap', 'title', 'description', 'connector', 'connectorFill'],
		variants: ['solid', 'flat', 'bordered'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		sizes: ['sm', 'md', 'lg'],
		bindables: ['activeStep'],
		props: [
			{ name: 'items', type: 'StepItem[]', default: '[]', desc: 'Ordered steps.' },
			{ name: 'activeStep', type: 'number', default: '0', desc: 'Bindable 0-based active index.' },
			{ name: 'variant', type: "'solid' | 'flat' | 'bordered'", default: "'solid'", desc: 'Indicator style.' },
			{ name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Indicator size.' },
			{ name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: 'Axis direction.' }
		],
		example: `<Stepper bind:activeStep variant="solid" items={[{ title: 'Info' }, { title: 'Confirm' }]} />`
	},

	// OVERLAYS & COLLECTIONS
	{
		slug: 'command-palette',
		name: 'CommandPalette',
		exports: ['CommandPalette'],
		category: 'Overlays & Collections',
		keywords: ['cmdk', 'command', 'spotlight', 'quick jump', 'search modal', 'keyboard shortcuts'],
		whenToUse: 'Global ⌘K keyboard-navigable command search modal built on Modal and Kbd.',
		vsAlternatives: 'Use Autocomplete for form inputs; use Dropdown for button-triggered action menus.',
		anatomy: ['searchRow', 'searchInput', 'list', 'groupHeading', 'item', 'footer'],
		bindables: ['isOpen', 'query'],
		props: [
			{ name: 'isOpen', type: 'boolean', default: 'false', desc: 'Bindable modal open state.' },
			{ name: 'items', type: 'CommandItem[]', default: '[]', desc: 'Searchable command entries.' },
			{ name: 'enableGlobalShortcut', type: 'boolean', default: 'true', desc: 'Bind ⌘K / Ctrl+K automatically.' }
		],
		example: `<CommandPalette bind:isOpen items={commands} onSelect={run} />`
	},
	{
		slug: 'modal',
		name: 'Modal',
		exports: ['Modal', 'ModalContent', 'ModalHeader', 'ModalBody', 'ModalFooter'],
		category: 'Overlays & Collections',
		keywords: ['dialog', 'popup', 'overlay', 'form modal', 'window'],
		whenToUse: 'Elevated AvelixUI dialog window with hairline border/header/footer dividers, blur/opaque backdrop, sizes xs–full, and scroll behaviors.',
		vsAlternatives: 'Use AlertDialog for destructive/critical confirmations; use Drawer for side sheets; use CommandPalette for ⌘K search.',
		anatomy: ['wrapper', 'base', 'backdrop', 'header', 'body', 'footer', 'closeButton'],
		bindables: ['isOpen'],
		props: [
			{ name: 'isOpen', type: 'boolean', default: 'false', desc: 'Bindable open state.' },
			{ name: 'backdrop', type: "'opaque' | 'blur' | 'transparent'", default: "'opaque'", desc: 'Backdrop style.' },
			{ name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | ... | 'full'", default: "'md'", desc: 'Modal width.' },
			{ name: 'radius', type: "'none' | 'sm' | 'md' | 'lg'", default: "'lg'", desc: 'Dialog corner radius.' },
			{ name: 'shadow', type: "'none' | 'sm' | 'md' | 'lg'", default: "'lg'", desc: 'Elevation shadow.' }
		],
		example: `<Modal bind:isOpen backdrop="blur"><Modal.Content>{#snippet children({ close })}<Modal.Header>Edit</Modal.Header><Modal.Body>...</Modal.Body><Modal.Footer><Button onclick={close}>Close</Button></Modal.Footer>{/snippet}</Modal.Content></Modal>`
	},
	{
		slug: 'alert-dialog',
		name: 'AlertDialog',
		exports: ['AlertDialog'],
		category: 'Overlays & Collections',
		keywords: ['confirm', 'delete', 'warning', 'destructive', 'acknowledgement'],
		whenToUse: 'Critical confirmation dialog with semantic intent icon badge (danger/warning/primary/success), hairline surface border, and grounded action bar.',
		vsAlternatives: 'Use Modal for general non-critical dialogs.',
		bindables: ['isOpen'],
		snippets: ['trigger', 'icon', 'actions'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		props: [
			{ name: 'isOpen', type: 'boolean', default: 'false', desc: 'Bindable open state.' },
			{ name: 'title', type: 'string | Snippet', default: 'undefined', desc: 'Dialog heading.' },
			{ name: 'description', type: 'string | Snippet', default: 'undefined', desc: 'Warning details.' },
			{ name: 'color', type: 'AvelixUIColor', default: "'danger'", desc: 'Semantic icon badge intent.' },
			{ name: 'hideIcon', type: 'boolean', default: 'false', desc: 'Hide leading semantic icon badge.' }
		],
		example: `<AlertDialog bind:isOpen color="danger" title="Delete?" description="Cannot be undone.">{#snippet actions({ close })}<Button onclick={close}>Cancel</Button><Button color="danger" onclick={close}>Delete</Button>{/snippet}</AlertDialog>`
	},
	{
		slug: 'drawer',
		name: 'Drawer',
		exports: ['Drawer', 'DrawerContent', 'DrawerHeader', 'DrawerBody', 'DrawerFooter'],
		category: 'Overlays & Collections',
		keywords: ['sheet', 'slide', 'sidebar', 'panel', 'drawer'],
		whenToUse: 'Slide-in overlay panel anchored to left, right, top, or bottom edge (filters, mobile nav, inspectors).',
		bindables: ['isOpen'],
		props: [
			{ name: 'placement', type: "'left' | 'right' | 'top' | 'bottom'", default: "'right'", desc: 'Slide edge.' },
			{ name: 'backdrop', type: "'opaque' | 'blur' | 'transparent'", default: "'opaque'", desc: 'Backdrop style.' }
		],
		example: `<Drawer bind:isOpen placement="right" backdrop="blur"><Drawer.Content>...</Drawer.Content></Drawer>`
	},
	{
		slug: 'popover',
		name: 'Popover',
		exports: ['Popover', 'PopoverTrigger', 'PopoverContent'],
		category: 'Overlays & Collections',
		keywords: ['floating', 'rich tooltip', 'card popup', 'anchor'],
		whenToUse: 'Floating panel anchored to a trigger containing interactive controls, forms, or rich details.',
		vsAlternatives: 'Use Tooltip for read-only hover hints; use Dropdown for action menus.',
		bindables: ['isOpen'],
		props: [
			{ name: 'placement', type: 'AvelixUIPlacement', default: "'bottom'", desc: '12 floating positions.' },
			{ name: 'showArrow', type: 'boolean', default: 'false', desc: 'Show directional arrow.' }
		],
		example: `<Popover showArrow><Popover.Trigger><Button>Info</Button></Popover.Trigger><Popover.Content class="p-3">Details</Popover.Content></Popover>`
	},
	{
		slug: 'tooltip',
		name: 'Tooltip',
		exports: ['Tooltip'],
		category: 'Overlays & Collections',
		keywords: ['hint', 'hover', 'title', 'help'],
		whenToUse: 'Short non-interactive text hint shown on hover/focus.',
		props: [
			{ name: 'content', type: 'string | Snippet', default: 'required', desc: 'Tooltip text.' },
			{ name: 'delay', type: 'number', default: '0', desc: 'Open delay ms.' },
			{ name: 'showArrow', type: 'boolean', default: 'false', desc: 'Show arrow.' }
		],
		example: `<Tooltip content="Copy link" color="foreground" showArrow><Button isIconOnly>Copy</Button></Tooltip>`
	},
	{
		slug: 'toast',
		name: 'Toast',
		exports: ['ToastProvider', 'addToast', 'closeToast', 'closeAllToasts', 'toastQueue'],
		category: 'Overlays & Collections',
		keywords: ['notification', 'snackbar', 'alert', 'feedback', 'promise', 'undo'],
		whenToUse: 'Transient notifications with frosted hairline surface, semantic icon badge, optional inline action button (Undo), and timeout bar.',
		variants: ['flat', 'bordered', 'solid'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		radii: ['none', 'sm', 'md', 'lg', 'full'],
		props: [
			{ name: 'title', type: 'string', default: 'undefined', desc: 'Toast title.' },
			{ name: 'description', type: 'string', default: 'undefined', desc: 'Toast body.' },
			{ name: 'variant', type: "'flat' | 'bordered' | 'solid'", default: "'flat'", desc: 'Toast card surface style.' },
			{ name: 'color', type: 'AvelixUIColor', default: "'default'", desc: 'Semantic color.' },
			{ name: 'actionLabel', type: 'string', default: 'undefined', desc: 'Optional inline CTA label (e.g. Undo).' },
			{ name: 'onAction', type: '() => void', default: 'undefined', desc: 'Action button handler.' },
			{ name: 'shouldShowTimeoutProgress', type: 'boolean', default: 'false', desc: 'Show countdown bar.' }
		],
		example: `addToast({ title: 'Saved!', description: 'Changes synced.', color: 'success', variant: 'flat', actionLabel: 'Undo', shouldShowTimeoutProgress: true });`
	},
	{
		slug: 'dropdown',
		name: 'Dropdown',
		exports: ['Dropdown', 'DropdownTrigger', 'DropdownMenu', 'DropdownSection', 'DropdownItem'],
		category: 'Overlays & Collections',
		keywords: ['menu', 'actions', 'popup menu', 'shortcuts', 'more'],
		whenToUse: 'Click-triggered action menu with sections, dividers, icons, descriptions, and shortcuts.',
		vsAlternatives: 'Use Select for choosing a form value; use ContextMenu for right-click menus.',
		bindables: ['isOpen'],
		props: [
			{ name: 'variant', type: "'flat' | 'solid' | 'bordered' | 'light' | 'faded' | 'shadow'", default: "'flat'", desc: 'Item highlight style.' },
			{ name: 'onAction', type: '(key: string) => void', default: 'undefined', desc: 'Item selected callback.' }
		],
		example: `<Dropdown><Dropdown.Trigger><Button>Actions</Button></Dropdown.Trigger><Dropdown.Menu><Dropdown.Item key="edit">Edit</Dropdown.Item></Dropdown.Menu></Dropdown>`
	},
	{
		slug: 'context-menu',
		name: 'ContextMenu',
		exports: ['ContextMenu'],
		category: 'Overlays & Collections',
		keywords: ['right click', 'context', 'menu'],
		whenToUse: 'Right-click context menu over canvas items, cards, or table rows.',
		props: [{ name: 'items', type: 'ContextMenuEntry[]', default: 'undefined', desc: 'Menu items array.' }],
		example: `<ContextMenu items={[{ key: 'copy', label: 'Copy', shortcut: '⌘C' }]}><div>Right click me</div></ContextMenu>`
	},
	{
		slug: 'listbox',
		name: 'Listbox',
		exports: ['Listbox', 'ListboxSection', 'ListboxItem'],
		category: 'Overlays & Collections',
		keywords: ['list', 'selectable list', 'sidebar menu', 'options'],
		whenToUse: 'Always-visible vertical selectable list with built-in AvelixUI card surface, section headings, keyboard shortcuts, and 6 variant × color selected states.',
		variants: ['flat', 'solid', 'bordered', 'light', 'faded', 'shadow'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		anatomy: ['base', 'list', 'emptyContent', 'section', 'heading', 'divider', 'item', 'itemWrapper', 'itemTitle', 'itemDescription', 'selectedIcon', 'shortcut'],
		bindables: ['selectedKeys'],
		props: [
			{ name: 'selectionMode', type: "'none' | 'single' | 'multiple'", default: "'none'", desc: 'Selection mode.' },
			{ name: 'selectedKeys', type: 'string[]', default: '[]', desc: 'Bindable selected keys.' },
			{ name: 'variant', type: "'flat' | 'solid' | 'bordered' | 'light' | 'faded' | 'shadow'", default: "'flat'", desc: 'Hover & selected item style.' },
			{ name: 'classNames', type: 'SlotsToClasses<ListboxSlots>', default: 'undefined', desc: 'Per-slot styling overrides.' }
		],
		example: `<Listbox selectionMode="single" variant="flat" color="primary" bind:selectedKeys={keys}><Listbox.Item key="1" shortcut="⌘N">New file</Listbox.Item></Listbox>`
	},
	{
		slug: 'table',
		name: 'Table',
		exports: ['Table', 'TableHeader', 'TableColumn', 'TableBody', 'TableRow', 'TableCell'],
		category: 'Overlays & Collections',
		keywords: ['data table', 'grid', 'rows', 'columns', 'sort', 'select rows', 'crud'],
		whenToUse: 'Structured tabular data with sorting, single/multi-row checkbox selection, sticky header, and loading/empty states.',
		anatomy: ['base', 'wrapper', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'tfoot', 'sortIcon', 'emptyWrapper', 'loadingWrapper'],
		bindables: ['selectedKeys', 'sortDescriptor'],
		props: [
			{ name: 'selectionMode', type: "'none' | 'single' | 'multiple'", default: "'none'", desc: 'Row selection mode.' },
			{ name: 'sortDescriptor', type: 'SortDescriptor', default: 'undefined', desc: 'Bindable { column, direction }.' },
			{ name: 'isStriped', type: 'boolean', default: 'false', desc: 'Zebra striping.' },
			{ name: 'isCompact', type: 'boolean', default: 'false', desc: 'Denser cell padding.' },
			{ name: 'isHeaderSticky', type: 'boolean', default: 'false', desc: 'Sticky blurred header.' }
		],
		example: `<Table ariaLabel="Users" selectionMode="multiple" bind:selectedKeys={selected}><Table.Header><Table.Column key="name" allowsSorting>NAME</Table.Column></Table.Header><Table.Body><Table.Row key="1"><Table.Cell>Jane</Table.Cell></Table.Row></Table.Body></Table>`
	},

	// DATE & TIME
	{
		slug: 'calendar',
		name: 'Calendar',
		exports: ['Calendar'],
		category: 'Date & Time',
		keywords: ['date', 'month', 'day', 'schedule', 'inline calendar'],
		whenToUse: 'Inline single-date calendar grid using @internationalized/date with contrast-safe today/selected rings.',
		vsAlternatives: 'Use DatePicker for a compact form field with a portaled popup calendar.',
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		bindables: ['value', 'placeholder'],
		props: [
			{ name: 'value', type: 'DateValue | undefined', default: 'undefined', desc: 'Selected date.' },
			{ name: 'visibleMonths', type: 'number', default: '1', desc: 'Months side by side.' }
		],
		example: `<Calendar bind:value={date} color="primary" />`
	},
	{
		slug: 'range-calendar',
		name: 'RangeCalendar',
		exports: ['RangeCalendar'],
		category: 'Date & Time',
		keywords: ['date range', 'start end', 'booking', 'check-in'],
		whenToUse: 'Inline start-to-end date range calendar with capsule range highlights.',
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		bindables: ['value', 'placeholder'],
		props: [{ name: 'value', type: '{ start?: DateValue; end?: DateValue }', default: '{}', desc: 'Bindable range.' }],
		example: `<RangeCalendar bind:value={range} color="primary" />`
	},
	{
		slug: 'date-input',
		name: 'DateInput',
		exports: ['DateInput'],
		category: 'Date & Time',
		keywords: ['date field', 'birthday', 'segments', 'keyboard date'],
		whenToUse: 'Keyboard-segmented date input (@internationalized/date DateValue) without a calendar popup.',
		variants: ['flat', 'bordered', 'faded', 'underlined'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		sizes: ['sm', 'md', 'lg'],
		radii: ['none', 'sm', 'md', 'lg', 'full'],
		bindables: ['value'],
		props: [{ name: 'granularity', type: "'day' | 'hour' | 'minute' | 'second'", default: "'day'", desc: 'Editable segments.' }],
		example: `<DateInput label="Birth Date" variant="bordered" bind:value={dob} />`
	},
	{
		slug: 'time-input',
		name: 'TimeInput',
		exports: ['TimeInput'],
		category: 'Date & Time',
		keywords: ['time', 'hour', 'minute', 'clock', 'schedule'],
		whenToUse: 'Segmented 12h/24h time input using Time from @internationalized/date.',
		variants: ['flat', 'bordered', 'faded', 'underlined'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		sizes: ['sm', 'md', 'lg'],
		radii: ['none', 'sm', 'md', 'lg', 'full'],
		bindables: ['value'],
		props: [{ name: 'hourCycle', type: '12 | 24', default: 'locale', desc: '12h or 24h cycle.' }],
		example: `<TimeInput label="Alarm" variant="bordered" bind:value={time} />`
	},
	{
		slug: 'date-picker',
		name: 'DatePicker',
		exports: ['DatePicker'],
		category: 'Date & Time',
		keywords: ['date picker', 'calendar popup', 'appointment', 'form date'],
		whenToUse: 'Segmented DateInput paired with a portaled z-[70] Calendar popover (never clipped by cards/modals).',
		variants: ['flat', 'bordered', 'faded', 'underlined'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		sizes: ['sm', 'md', 'lg'],
		radii: ['none', 'sm', 'md', 'lg', 'full'],
		bindables: ['value', 'isOpen'],
		props: [{ name: 'value', type: 'DateValue | undefined', default: 'undefined', desc: 'Bindable DateValue.' }],
		example: `<DatePicker label="Due Date" variant="bordered" bind:value={due} />`
	},
	{
		slug: 'date-range-picker',
		name: 'DateRangePicker',
		exports: ['DateRangePicker'],
		category: 'Date & Time',
		keywords: ['date range picker', 'filter dates', 'booking dates', 'period'],
		whenToUse: 'Dual start/end DateInputs paired with a portaled z-[70] RangeCalendar popover matching semantic color highlights.',
		variants: ['flat', 'bordered', 'faded', 'underlined'],
		colors: ['default', 'primary', 'secondary', 'success', 'warning', 'danger'],
		sizes: ['sm', 'md', 'lg'],
		radii: ['none', 'sm', 'md', 'lg', 'full'],
		bindables: ['value', 'isOpen'],
		props: [{ name: 'visibleMonths', type: 'number', default: '1', desc: 'Months shown in popover.' }],
		example: `<DateRangePicker label="Period" variant="bordered" bind:value={period} visibleMonths={2} />`
	},

	// THEME & LAYOUT
	{
		slug: 'theme-provider',
		name: 'ThemeProvider',
		exports: ['ThemeProvider', 'useTheme', 'getThemeInitScript', 'FONT_PRESETS'],
		category: 'Theme & Layout',
		keywords: ['theme', 'light', 'dark', 'system', 'font', 'inter', 'geist'],
		whenToUse: 'Root layout wrapper managing Light/Dark/System theme and Font presets reactively.',
		props: [
			{ name: 'defaultTheme', type: "'light' | 'dark' | 'system'", default: "'system'", desc: 'Initial theme.' },
			{ name: 'defaultFont', type: "'inter' | 'geist' | 'plus-jakarta-sans' | 'dm-sans' | 'manrope'", default: "'inter'", desc: 'Initial UI font.' }
		],
		example: `<ThemeProvider defaultTheme="system">{@render children()}</ThemeProvider>`
	},
	{
		slug: 'surface',
		name: 'Surface',
		exports: ['Surface'],
		category: 'Theme & Layout',
		keywords: ['container', 'section', 'elevation', 'panel', 'content1', 'content2'],
		whenToUse: 'Elevated surface container (content1/content2/content3) without Card header/footer padding.',
		variants: ['default', 'secondary', 'tertiary', 'transparent'],
		props: [{ name: 'variant', type: "'default' | 'secondary' | 'tertiary' | 'transparent'", default: "'default'", desc: 'Surface tier.' }],
		example: `<Surface variant="default" class="p-6">Panel content</Surface>`
	},
	{
		slug: 'divider',
		name: 'Divider & Separator',
		exports: ['Divider', 'Separator'],
		category: 'Theme & Layout',
		keywords: ['line', 'hr', 'split', 'separator'],
		whenToUse: 'Crisp 1px semantic divider line.',
		props: [{ name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: 'Line direction.' }],
		example: `<Divider />`
	},
	{
		slug: 'spacer',
		name: 'Spacer',
		exports: ['Spacer'],
		category: 'Theme & Layout',
		keywords: ['gap', 'margin', 'space'],
		whenToUse: 'Fixed spacing block based on 4px --avelix-spacing-unit.',
		props: [
			{ name: 'x', type: 'number', default: '1', desc: 'x * 4px width.' },
			{ name: 'y', type: 'number', default: '1', desc: 'y * 4px height.' }
		],
		example: `<Spacer y={4} />`
	},
	{
		slug: 'scroll-shadow',
		name: 'ScrollShadow',
		exports: ['ScrollShadow'],
		category: 'Theme & Layout',
		keywords: ['scroll', 'overflow', 'fade', 'gradient'],
		whenToUse: 'Scrollable container showing soft fade masks when content overflows.',
		props: [
			{ name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", desc: 'Scroll axis.' },
			{ name: 'size', type: 'number', default: '40', desc: 'Shadow fade size in px.' }
		],
		example: `<ScrollShadow class="h-48">Long scrollable list...</ScrollShadow>`
	},
	{
		slug: 'split-pane',
		name: 'SplitPane',
		exports: ['SplitPane'],
		category: 'Theme & Layout',
		keywords: ['split', 'resizable', 'pane', 'divider drag', 'ide layout'],
		whenToUse: 'Pointer and keyboard-resizable two-panel container for workspace, editor, or preview layouts.',
		bindables: ['size'],
		snippets: ['start', 'end'],
		props: [
			{ name: 'size', type: 'number', default: '50', desc: 'First panel percentage (bindable).' },
			{ name: 'direction', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: 'Split axis.' }
		],
		example: `<SplitPane bind:size class="h-64">{#snippet start()}Left{/snippet}{#snippet end()}Right{/snippet}</SplitPane>`
	}
];

export const ACTIONS_AND_ICONS = {
	actions: [
		{ name: 'ripple', import: "import { ripple } from 'avelix-ui';", usage: 'use:ripple={{ disabled: false }}' },
		{ name: 'autoResize', import: "import { autoResize } from 'avelix-ui';", usage: 'use:autoResize={{ minRows: 3, maxRows: 8 }}' },
		{ name: 'clickOutside', import: "import { clickOutside } from 'avelix-ui';", usage: 'use:clickOutside={() => close()}' }
	],
	icons: [
		'close', 'check', 'chevron-down', 'chevron-left', 'chevron-right', 'chevron-up',
		'selector', 'search', 'copy', 'calendar', 'external', 'info', 'success', 'warning',
		'danger', 'sun', 'moon', 'ellipsis', 'minus', 'plus'
	]
};

export const THEME_TOKENS = {
	cssImport: "@import 'tailwindcss';\n@import 'avelix-ui/styles.css';",
	surfaces: {
		light: {
			background: '#FFFFFF',
			foreground: '#11181C',
			content1: '#FFFFFF',
			content2: '#F4F4F5',
			content3: '#E4E4E7',
			content4: '#D4D4D8',
			divider: 'rgba(17, 17, 17, 0.15)',
			focus: '#006FEE'
		},
		dark: {
			background: '#000000',
			foreground: '#ECEDEE',
			content1: '#18181B',
			content2: '#27272A',
			content3: '#3F3F46',
			content4: '#52525B',
			divider: 'rgba(255, 255, 255, 0.15)',
			focus: '#006FEE'
		}
	},
	semanticColors: {
		default: { light: '#D4D4D8', dark: '#3F3F46', note: 'Inverted 50-900 zinc scale' },
		primary: { light: '#006FEE', dark: '#006FEE', note: 'Electric Blue + inverted 50-900 scale' },
		secondary: { light: '#7828C8', dark: '#9353D3', note: 'Royal Purple + dark contrast adjustment' },
		success: { light: '#17C964', dark: '#17C964', note: 'Emerald Green' },
		warning: { light: '#F5A524', dark: '#F5A524', note: 'Amber Gold' },
		danger: { light: '#F31260', dark: '#F31260', note: 'Crimson Rose' }
	},
	layout: {
		radius: { small: '8px (rounded-small)', medium: '12px (rounded-medium)', large: '14px (rounded-large)' },
		shadows: ['shadow-small', 'shadow-medium', 'shadow-large'],
		typography: {
			defaultFont: 'Inter',
			monoFont: 'JetBrains Mono',
			presets: ['inter', 'geist', 'plus-jakarta-sans', 'dm-sans', 'manrope']
		}
	}
};

export function resolveComponent(nameOrSlug) {
	const norm = String(nameOrSlug || '').trim().toLowerCase();
	const aliased = ALIASES[norm] ?? norm;
	return (
		COMPONENTS.find(
			(c) =>
				c.slug === aliased ||
				c.name.toLowerCase() === norm ||
				c.exports.some((e) => e.toLowerCase() === norm)
		) ?? null
	);
}
