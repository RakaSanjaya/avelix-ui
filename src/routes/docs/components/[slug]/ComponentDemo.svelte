<script lang="ts">
	import { today, getLocalTimeZone, Time } from '@internationalized/date';
	import {
		Accordion,
		Alert,
		AlertDialog,
		AreaChart,
		Autocomplete,
		Avatar,
		AvatarGroup,
		Badge,
		BarChart,
		Breadcrumbs,
		Button,
		ButtonGroup,
		Calendar,
		Card,
		Chat,
		ChatAttachment,
		ChatInput,
		ChatMessage,
		ChatPromptSuggestions,
		ChatToolCall,
		ChatTypingIndicator,
		Checkbox,
		CheckboxGroup,
		Chip,
		CircularProgress,
		Code,
		CommandPalette,
		ContextMenu,
		DateInput,
		DatePicker,
		DateRangePicker,
		Divider,
		DonutChart,
		Drawer,
		Dropdown,
		Dropzone,
		EmptyState,
		Form,
		FunnelChart,
		GaugeChart,
		Heatmap,
		Image,
		Input,
		InputOtp,
		Kbd,
		LineChart,
		Link,
		Listbox,
		Modal,
		Navbar,
		NumberInput,
		Pagination,
		Popover,
		ProfileCard,
		Progress,
		RadarChart,
		Radio,
		RadioGroup,
		RangeCalendar,
		ScatterChart,
		ScrollShadow,
		SearchField,
		Select,
		Sidebar,
		Skeleton,
		Slider,
		Snippet,
		Spacer,
		Sparkline,
		Spinner,
		SplitPane,
		StatCard,
		Stepper,
		Surface,
		Switch,
		Table,
		Tabs,
		TagGroup,
		Textarea,
		TimeInput,
		Timeline,
		ToggleButton,
		Toolbar,
		Tooltip,
		User,
		addToast,
		useTheme,
		type AvelixUIColor,
		type AvelixUIRadius,
		type AvelixUISize
	} from '#lib';
	import Icon from '#lib/icons/Icon.svelte';

	const demoChartCategories = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
	const demoDonutData = [
		{ label: 'Enterprise', value: 52, color: 'primary' as AvelixUIColor },
		{ label: 'Pro', value: 28, color: 'secondary' as AvelixUIColor },
		{ label: 'Starter', value: 14, color: 'success' as AvelixUIColor },
		{ label: 'Custom', value: 6, color: 'warning' as AvelixUIColor }
	];
	const demoFunnelStages = [
		{ label: 'Visitors', value: 48200, color: 'primary' as AvelixUIColor },
		{ label: 'Signups', value: 12400, color: 'secondary' as AvelixUIColor },
		{ label: 'Trials', value: 4200, color: 'warning' as AvelixUIColor },
		{ label: 'Paid', value: 2910, color: 'success' as AvelixUIColor }
	];
	const demoRadarAxes = ['Product', 'Design', 'Engineering', 'Support', 'Marketing', 'Sales'];
	const demoHeatmapRows = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
	const demoHeatmapColumns = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'];
	const demoHeatmapValues = [
		[1, 2, 1, 3, 2, 4, 3, 5],
		[2, 3, 2, 4, 5, 3, 6, 4],
		[1, 2, 4, 3, 5, 6, 4, 7],
		[3, 4, 3, 5, 6, 7, 5, 8],
		[2, 3, 5, 4, 6, 7, 8, 6],
		[0, 1, 1, 2, 2, 3, 2, 3],
		[0, 0, 1, 1, 1, 2, 1, 2]
	];
	const demoScatterPoints = [
		{ x: 18, y: 92, label: 'Acme', color: 'primary' as AvelixUIColor },
		{ x: 32, y: 84, label: 'Lumina', color: 'secondary' as AvelixUIColor },
		{ x: 46, y: 78, label: 'Atlas', color: 'success' as AvelixUIColor },
		{ x: 61, y: 58, label: 'Orbit', color: 'warning' as AvelixUIColor },
		{ x: 74, y: 48, label: 'Beacon', color: 'danger' as AvelixUIColor }
	];

	let {
		slug,
		variant = 'flat',
		color = 'primary',
		size = 'md',
		radius = 'md',
		isDisabled = false,
		isLoading = false,
		isInvalid = false,
		isClearable = true,
		isRequired = false
	}: {
		slug: string;
		variant?: string;
		color?: AvelixUIColor;
		size?: AvelixUISize;
		radius?: AvelixUIRadius;
		isDisabled?: boolean;
		isLoading?: boolean;
		isInvalid?: boolean;
		isClearable?: boolean;
		isRequired?: boolean;
	} = $props();

	const theme = useTheme();
	let numVal = $state<number | undefined>(1024);
	let textVal = $state('');
	let otpVal = $state('');
	let checkedVal = $state(true);
	let groupVal = $state<string[]>(['svelte']);
	let radioVal = $state('pro');
	let switchVal = $state(true);
	let sliderVal = $state(60);
	let selectVal = $state('svelte');
	let searchableSelectVal = $state('svelte');
	let autoVal = $state('');
	let pageVal = $state(2);
	let tabVal = $state('preview');
	let modalOpen = $state(false);
	let alertOpen = $state(false);
	let drawerOpen = $state(false);
	let stepperVertical = $state(false);
	let calVal = $state(today(getLocalTimeZone()));
	let timeVal = $state(new Time(10, 30));
	let tableSel = $state<string[]>(['1']);
	let listboxSel = $state<string[]>(['copy']);
	const listboxVariant = $derived(
		(['flat', 'solid', 'bordered', 'light', 'faded', 'shadow'].includes(variant)
			? variant
			: 'flat') as 'flat' | 'solid' | 'bordered' | 'light' | 'faded' | 'shadow'
	);

	const inputVariant = $derived(
		(['flat', 'bordered', 'faded', 'underlined'].includes(variant) ? variant : 'flat') as
			| 'flat'
			| 'bordered'
			| 'faded'
			| 'underlined'
	);
	const buttonVariant = $derived(
		(['solid', 'bordered', 'light', 'flat', 'faded', 'shadow', 'ghost'].includes(variant)
			? variant
			: 'solid') as 'solid' | 'bordered' | 'light' | 'flat' | 'faded' | 'shadow' | 'ghost'
	);
	const toastVariant = $derived(
		(['flat', 'bordered', 'solid'].includes(variant) ? variant : 'flat') as 'flat' | 'bordered' | 'solid'
	);
	const cardRadius = $derived((radius === 'full' ? 'lg' : radius) as 'none' | 'sm' | 'md' | 'lg');
	const fgColor = $derived(
		(color === 'default' ? 'foreground' : color) as
			| 'foreground'
			| 'primary'
			| 'secondary'
			| 'success'
			| 'warning'
			| 'danger'
	);
	const stepperVariant = $derived(
		(['solid', 'flat', 'bordered'].includes(variant) ? variant : 'solid') as 'solid' | 'flat' | 'bordered'
	);
	const modalSize = $derived(
		(['sm', 'md', 'lg'].includes(size) ? size : 'md') as 'sm' | 'md' | 'lg'
	);
	const chatVariant = $derived(
		(['bordered', 'flat', 'minimal'].includes(variant) ? variant : 'bordered') as 'bordered' | 'flat' | 'minimal'
	);

	interface DemoChatMessage {
		id: string;
		role: 'user' | 'assistant' | 'system';
		author: string;
		timestamp: string;
		content: string;
	}

	let chatDraft = $state('');
	let standaloneChatInput = $state('');
	let standaloneLastSent = $state<string | null>(null);
	let chatStreaming = $state(false);
	let toolExpanded = $state(true);
	let cmdOpen = $state(false);
	let sidebarCollapsed = $state(false);
	let sidebarActive = $state('overview');
	let demoStep = $state(1);
	let uploadedFiles = $state<File[]>([]);
	let splitRatio = $state(45);
	let demoAttachments = $state([
		{ id: '1', name: 'theme.css', sizeLabel: '14.2 KB', type: 'code' as const },
		{ id: '2', name: 'architecture.pdf', sizeLabel: '1.8 MB', type: 'file' as const }
	]);
	let chatTimer: ReturnType<typeof setTimeout> | undefined;
	let chatMessages = $state<DemoChatMessage[]>([
		{
			id: 'm1',
			role: 'assistant',
			author: 'HeroAI',
			timestamp: '10:24',
			content:
				'Halo! Saya HeroAI Assistant. Tanyakan apa saja tentang komponen AvelixUI Svelte, token Light & Dark mode, atau komposisi layout modern.'
		},
		{
			id: 'm2',
			role: 'user',
			author: 'You',
			timestamp: '10:25',
			content: 'Bagaimana cara membuat UI chat yang bersih dan responsif?'
		},
		{
			id: 'm3',
			role: 'assistant',
			author: 'HeroAI',
			timestamp: '10:25',
			content:
				'Gunakan komponen `Chat` bersama `Chat.Message`, `Chat.Typing`, dan `Chat.Input`. Semuanya otomatis mengikuti semantic tokens dan font aktif.'
		}
	]);

	function getBotReply(prompt: string): string {
		const q = prompt.toLowerCase();
		if (q.includes('theme') || q.includes('dark') || q.includes('tema')) {
			return 'Tema Light & Dark bekerja otomatis lewat kelas semantik `bg-content1`, `border-divider/60`, dan `text-default-500`. Gunakan `useTheme().toggle()` untuk berpindah mode.';
		}
		if (q.includes('font') || q.includes('inter')) {
			return 'Font default adalah `Inter` (`--avelix-font-sans`) dan dapat diubah instan melalui Font Selector (`Geist`, `Plus Jakarta Sans`, `DM Sans`, `Manrope`).';
		}
		return `Siap! Pesan "${prompt}" diterima. Kamu bisa mencoba ubah Variant (` + '`bordered`' + `, ` + '`flat`' + `, ` + '`minimal`' + `) atau Radius di panel Playground kanan.`;
	}

	function sendChatMessage(rawText: string) {
		const text = rawText.trim();
		if (!text || chatStreaming) return;
		const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
		chatMessages = [
			...chatMessages,
			{ id: `u-${Date.now()}`, role: 'user', author: 'You', timestamp: now, content: text }
		];
		chatDraft = '';
		chatStreaming = true;
		clearTimeout(chatTimer);
		chatTimer = setTimeout(() => {
			chatMessages = [
				...chatMessages,
				{
					id: `a-${Date.now()}`,
					role: 'assistant',
					author: 'HeroAI',
					timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
					content: getBotReply(text)
				}
			];
			chatStreaming = false;
		}, 850);
	}

	function stopChatStreaming() {
		clearTimeout(chatTimer);
		chatStreaming = false;
	}

	function regenerateLastReply() {
		if (chatStreaming) return;
		const lastUser = [...chatMessages].reverse().find((m) => m.role === 'user');
		if (!lastUser) return;
		chatStreaming = true;
		clearTimeout(chatTimer);
		chatTimer = setTimeout(() => {
			chatMessages = [
				...chatMessages,
				{
					id: `a-${Date.now()}`,
					role: 'assistant',
					author: 'HeroAI',
					timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
					content: `Alternatif jawaban: ${getBotReply(lastUser.content)}`
				}
			];
			chatStreaming = false;
		}, 750);
	}

	function clearChatDemo() {
		stopChatStreaming();
		chatMessages = [];
	}
</script>

{#if slug === 'number-input'}
	<div class="w-full max-w-xs">
		<NumberInput
			label="Width"
			bind:value={numVal}
			minValue={0}
			maxValue={4096}
			step={16}
			variant={inputVariant}
			{color}
			{size}
			{radius}
			{isDisabled}
			{isInvalid}
			{isClearable}
			{isRequired}
			errorMessage={isInvalid ? 'Enter a valid width between 0 and 4096.' : undefined}
			description="Use stepper buttons or arrow keys."
		/>
	</div>
{:else if slug === 'input'}
	<div class="w-full max-w-xs">
		<Input
			label="Email"
			placeholder="you@example.com"
			bind:value={textVal}
			variant={inputVariant}
			{color}
			{size}
			{radius}
			{isDisabled}
			{isInvalid}
			{isClearable}
			{isRequired}
			errorMessage={isInvalid ? 'Please enter a valid email address.' : undefined}
			description="We will never share your email."
		/>
	</div>
{:else if slug === 'search-field'}
	<div class="w-full max-w-xs">
		<SearchField
			label="Search"
			bind:value={textVal}
			variant={inputVariant}
			{color}
			{size}
			{isDisabled}
			{isClearable}
		/>
	</div>
{:else if slug === 'textarea'}
	<div class="w-full max-w-sm">
		<Textarea
			label="Project Notes"
			placeholder="Enter details..."
			bind:value={textVal}
			variant={inputVariant}
			{color}
			{isDisabled}
			{isInvalid}
			errorMessage={isInvalid ? 'Description is required.' : undefined}
		/>
	</div>
{:else if slug === 'input-otp'}
	<InputOtp
		length={6}
		bind:value={otpVal}
		variant={inputVariant}
		{color}
		{size}
		{radius}
		{isDisabled}
		{isInvalid}
		errorMessage={isInvalid ? 'Invalid verification code.' : undefined}
	/>
{:else if slug === 'checkbox'}
	<Checkbox bind:isSelected={checkedVal} {color} {size} {radius} {isDisabled} {isInvalid}>
		Subscribe to AvelixUI Svelte releases
	</Checkbox>
{:else if slug === 'checkbox-group'}
	<CheckboxGroup
		label="Select Stack"
		orientation="horizontal"
		bind:value={groupVal}
		{color}
		{size}
		{isDisabled}
		{isInvalid}
		errorMessage={isInvalid ? 'Select at least one framework.' : undefined}
	>
		<Checkbox value="svelte">Svelte 5</Checkbox>
		<Checkbox value="tailwind">Tailwind v4</Checkbox>
		<Checkbox value="bits">Bits UI</Checkbox>
	</CheckboxGroup>
{:else if slug === 'radio'}
	<RadioGroup
		label="Select Plan"
		bind:value={radioVal}
		{color}
		{size}
		{isDisabled}
		{isInvalid}
	>
		<Radio value="free" description="Free forever for personal projects">Free</Radio>
		<Radio value="pro" description="Unlimited seats & components">Pro</Radio>
	</RadioGroup>
{:else if slug === 'switch'}
	<Switch bind:isSelected={switchVal} {color} {size} {isDisabled}>
		Automatic cloud sync
	</Switch>
{:else if slug === 'slider'}
	<div class="w-full max-w-sm">
		<Slider
			label="Opacity"
			bind:value={sliderVal}
			showSteps
			step={10}
			showTooltip
			color={fgColor}
			{size}
			{isDisabled}
		/>
	</div>
{:else if slug === 'select'}
	<div class="w-full max-w-xs space-y-5">
		<Select
			label="Searchable Select"
			placeholder="Pick a stack..."
			isSearchable
			searchPlaceholder="Filter tools..."
			bind:value={searchableSelectVal}
			variant={inputVariant}
			{color}
			{size}
			{radius}
			{isDisabled}
			{isInvalid}
			{isRequired}
			items={[
				{ value: 'svelte', label: 'Svelte 5', description: 'Runes & Snippets' },
				{ value: 'kit', label: 'SvelteKit', description: 'Full-stack framework' },
				{ value: 'tailwind', label: 'Tailwind CSS v4', description: 'CSS-first styling' },
				{ value: 'bits', label: 'Bits UI', description: 'Headless primitives' },
				{ value: 'vite', label: 'Vite', description: 'Instant HMR bundler' },
				{ value: 'ts', label: 'TypeScript', description: 'End-to-end types' },
				{ value: 'playwright', label: 'Playwright', description: 'E2E browser tests' }
			]}
		/>
		<Select
			label="Standard Select"
			bind:value={selectVal}
			variant={inputVariant}
			{color}
			{size}
			{radius}
			{isDisabled}
			{isInvalid}
			{isRequired}
			items={[
				{ value: 'svelte', label: 'Svelte 5', description: 'Runes & Snippets' },
				{ value: 'kit', label: 'SvelteKit', description: 'Full-stack framework' },
				{ value: 'vite', label: 'Vite', description: 'Next-gen bundler' }
			]}
		/>
	</div>
{:else if slug === 'autocomplete'}
	<div class="w-full max-w-xs">
		<Autocomplete
			label="Country"
			bind:value={autoVal}
			variant={inputVariant}
			{color}
			{size}
			{isDisabled}
			items={[
				{ value: 'id', label: 'Indonesia' },
				{ value: 'sg', label: 'Singapore' },
				{ value: 'jp', label: 'Japan' },
				{ value: 'us', label: 'United States' }
			]}
		/>
	</div>
{:else if slug === 'form'}
	<Form validationErrors={{ email: 'Please enter a valid work email.' }} class="max-w-xs">
		<Input name="email" label="Work Email" variant="bordered" />
		<Button type="submit" color="primary">Submit</Button>
	</Form>
{:else if slug === 'button'}
	<div class="flex flex-wrap items-center gap-3">
		<Button variant={buttonVariant} {color} {size} {radius} {isDisabled} {isLoading}>
			Action Button
		</Button>
		<ButtonGroup {color} variant="bordered" {size} {isDisabled}>
			<Button>One</Button>
			<Button>Two</Button>
			<Button>Three</Button>
		</ButtonGroup>
	</div>
{:else if slug === 'toggle-button'}
	<ToggleButton {color} {size} {isDisabled}>Toggle Favorite</ToggleButton>
{:else if slug === 'spinner'}
	{@const spVar = (['default', 'simple', 'gradient', 'wave', 'dots', 'spinner'].includes(variant)
		? variant
		: 'default') as 'default' | 'simple' | 'gradient' | 'wave' | 'dots' | 'spinner'}
	<Spinner variant={spVar} {color} {size} label="Loading..." />
{:else if slug === 'progress'}
	<div class="w-full max-w-sm">
		<Progress label="Deploying..." value={72} showValueLabel {color} {size} {radius} />
	</div>
{:else if slug === 'circular-progress'}
	<CircularProgress value={76} showValueLabel {color} {size} />
{:else if slug === 'skeleton'}
	<Card class="w-64 space-y-4 p-4" radius="lg">
		<Skeleton class="rounded-lg"><div class="h-24 rounded-lg bg-default-300"></div></Skeleton>
		<div class="space-y-2">
			<Skeleton class="w-3/5 rounded-lg"><div class="h-3 rounded-lg bg-default-200"></div></Skeleton>
			<Skeleton class="w-4/5 rounded-lg"><div class="h-3 rounded-lg bg-default-200"></div></Skeleton>
		</div>
	</Card>
{:else if slug === 'alert'}
	{@const alVar = (['flat', 'solid', 'faded', 'bordered'].includes(variant) ? variant : 'flat') as
		| 'flat'
		| 'solid'
		| 'faded'
		| 'bordered'}
	<Alert
		variant={alVar}
		{color}
		{radius}
		title="Deployment Ready"
		description="All 58 AvelixUI Svelte components compiled with 0 errors."
		isClosable
	/>
{:else if slug === 'badge'}
	{@const bVar = (['solid', 'flat', 'faded', 'bordered', 'shadow'].includes(variant) ? variant : 'flat') as
		| 'solid'
		| 'flat'
		| 'faded'
		| 'bordered'
		| 'shadow'}
	<div class="flex flex-wrap items-center gap-4">
		<Badge content={5} variant={bVar} {color} {size} shape="circle">
			<Avatar name="AvelixUI" isBordered color="primary" />
		</Badge>
		<Badge isDot variant={bVar} color="success" {size} shape="circle">
			<Avatar name="Online" />
		</Badge>
		<Badge variant={bVar} {color} {size}>New Release</Badge>
		<Badge variant="bordered" color="success" {size}>Stable</Badge>
	</div>
{:else if slug === 'chip'}
	{@const chVar = (['solid', 'bordered', 'light', 'flat', 'faded', 'shadow', 'dot'].includes(variant)
		? variant
		: 'flat') as 'solid' | 'bordered' | 'light' | 'flat' | 'faded' | 'shadow' | 'dot'}
	<div class="flex flex-wrap items-center gap-3">
		<Chip variant={chVar} {color} {size} {radius}>AvelixUI Chip</Chip>
		<TagGroup
			selectionMode="single"
			items={[
				{ id: '1', label: 'Svelte 5' },
				{ id: '2', label: 'Tailwind v4' }
			]}
		/>
	</div>
{:else if slug === 'avatar'}
	<div class="flex items-center gap-6">
		<Avatar name="Jane Doe" isBordered {color} {size} {radius} />
		<AvatarGroup max={3} total={6} {color} {size}>
			<Avatar name="Alice" />
			<Avatar name="Bob" />
			<Avatar name="Charlie" />
		</AvatarGroup>
	</div>
{:else if slug === 'user'}
	<User name="Jane Doe" description="Senior Design Engineer" avatarProps={{ color: 'primary', isBordered: true }} />
{:else if slug === 'profile-card'}
	<div class="w-full max-w-sm">
		<ProfileCard
			name="Jane Doe"
			description="Senior Design Engineer · AvelixUI"
			src="https://i.pravatar.cc/150?img=47"
			coverSrc="https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=800&q=80"
			status="online"
			isVerified
			color={color}
			{radius}
			stats={[
				{ label: 'Projects', value: 24 },
				{ label: 'Followers', value: '12.8k' },
				{ label: 'Rating', value: '4.9' }
			]}
		>
			{#snippet actions()}
				<Button size="sm" color="primary" class="flex-1">Follow</Button>
				<Button size="sm" variant="bordered" class="flex-1">Message</Button>
			{/snippet}
		</ProfileCard>
	</div>
{:else if slug === 'card'}
	<Card class="max-w-sm w-full" radius={cardRadius} {isDisabled} isHoverable>
		<Card.Header class="font-semibold">AvelixUI Svelte Card</Card.Header>
		<Card.Body class="text-small text-default-500">
			Crisp layered content1 surface adapting seamlessly between Light and Dark themes.
		</Card.Body>
		<Card.Footer class="justify-end gap-2">
			<Button size="sm" variant="flat" color="primary">Learn More</Button>
		</Card.Footer>
	</Card>
{:else if slug === 'image'}
	<Image
		width={240}
		isBlurred
		isZoomed
		alt="Abstract gradient"
		src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80"
	/>
{:else if slug === 'code'}
	<Code {color} {size}>pnpm add avelix-ui</Code>
{:else if slug === 'snippet'}
	{@const snVar = (['flat', 'solid', 'bordered', 'shadow'].includes(variant) ? variant : 'flat') as
		| 'flat'
		| 'solid'
		| 'bordered'
		| 'shadow'}
	<Snippet symbol="$" variant={snVar} {color} {size}>pnpm add avelix-ui</Snippet>
{:else if slug === 'kbd'}
	<div class="flex items-center gap-3">
		<Kbd keys={['command']}>K</Kbd>
		<Kbd keys={['command', 'shift']}>P</Kbd>
		<Kbd keys={['option', 'enter']} />
	</div>
{:else if slug === 'tabs'}
	{@const tbVar = (['solid', 'underlined', 'bordered', 'light'].includes(variant) ? variant : 'solid') as
		| 'solid'
		| 'underlined'
		| 'bordered'
		| 'light'}
	<Tabs
		bind:selectedKey={tabVal}
		variant={tbVar}
		{color}
		{size}
		{radius}
		items={[
			{ key: 'preview', title: 'Preview', content: 'Sliding animated pill cursor!' },
			{ key: 'code', title: 'Code', content: 'Powered by Svelte 5 & Bits UI.' },
			{ key: 'api', title: 'API', content: '100% typed props & slots.' }
		]}
	/>
{:else if slug === 'accordion'}
	{@const acVar = (['light', 'shadow', 'bordered', 'splitted'].includes(variant) ? variant : 'splitted') as
		| 'light'
		| 'shadow'
		| 'bordered'
		| 'splitted'}
	<div class="w-full max-w-md">
		<Accordion variant={acVar}>
			<Accordion.Item value="1" title="Accordion Item 1" subtitle="Click to expand">
				Smooth CSS grid-row transition matching AvelixUI v2 & v3.
			</Accordion.Item>
			<Accordion.Item value="2" title="Accordion Item 2" subtitle="Click to expand">
				Supports single and multiple selection modes.
			</Accordion.Item>
		</Accordion>
	</div>
{:else if slug === 'breadcrumbs'}
	{@const brVar = (['light', 'solid', 'bordered'].includes(variant) ? variant : 'solid') as
		| 'light'
		| 'solid'
		| 'bordered'}
	<Breadcrumbs variant={brVar} {size}>
		<Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
		<Breadcrumbs.Item href="/docs/components/number-input">Components</Breadcrumbs.Item>
		<Breadcrumbs.Item isCurrent>Breadcrumbs</Breadcrumbs.Item>
	</Breadcrumbs>
{:else if slug === 'pagination'}
	{@const pgVar = (['flat', 'bordered', 'light', 'faded'].includes(variant) ? variant : 'flat') as
		| 'flat'
		| 'bordered'
		| 'light'
		| 'faded'}
	<Pagination total={10} bind:page={pageVal} variant={pgVar} {color} {size} {radius} showControls />
{:else if slug === 'navbar'}
	<div class="w-full border border-divider/60 rounded-large overflow-hidden">
		<Navbar position="static" isBordered isBlurred>
			<Navbar.Brand class="font-bold">ACME</Navbar.Brand>
			<Navbar.Content justify="center">
				<Navbar.Item isActive><Link href="#" color="foreground">Features</Link></Navbar.Item>
				<Navbar.Item><Link href="#" color="foreground">Pricing</Link></Navbar.Item>
			</Navbar.Content>
			<Navbar.Content justify="end">
				<Button size="sm" color="primary" variant="flat">Sign Up</Button>
			</Navbar.Content>
		</Navbar>
	</div>
{:else if slug === 'link'}
	<div class="flex items-center gap-4">
		<Link href="#" color={fgColor} {size} underline="hover">Hover Underline</Link>
		<Link href="#" color={fgColor} {size} isBlock showAnchorIcon>Block Link</Link>
	</div>
{:else if slug === 'toolbar'}
	<Toolbar>
		<Button size="sm" variant="light">Cut</Button>
		<Button size="sm" variant="light">Copy</Button>
		<Button size="sm" variant="flat" color="primary">Paste</Button>
	</Toolbar>
{:else if slug === 'modal'}
	<Button color="primary" onclick={() => (modalOpen = true)}>Open Modal</Button>
	<Modal bind:isOpen={modalOpen} backdrop="blur" size={modalSize} radius={cardRadius}>
		<Modal.Content>
			{#snippet children({ close })}
				<Modal.Header>Create Workspace</Modal.Header>
				<Modal.Body class="space-y-3">
					<p class="text-small text-default-500">
						Configure your new Svelte 5 + Tailwind v4 workspace. Changes can be edited anytime.
					</p>
					<Input label="Workspace Name" placeholder="Acme Design System" variant="bordered" />
				</Modal.Body>
				<Modal.Footer>
					<Button variant="light" onclick={close}>Cancel</Button>
					<Button color="primary" onclick={close}>Create</Button>
				</Modal.Footer>
			{/snippet}
		</Modal.Content>
	</Modal>
{:else if slug === 'alert-dialog'}
	<div class="flex flex-wrap items-center gap-3">
		<Button {color} variant="flat" onclick={() => (alertOpen = true)}>
			Open {color === 'danger' ? 'Delete' : 'Confirm'} Dialog
		</Button>
	</div>
	<AlertDialog
		bind:isOpen={alertOpen}
		{color}
		radius={cardRadius}
		size={modalSize}
		title={color === 'warning'
			? 'Discard unsaved changes?'
			: color === 'success'
				? 'Publish release v1.0.0?'
				: color === 'primary'
					? 'Confirm workspace update?'
					: 'Delete project permanently?'}
		description="All deployments, environment tokens, and preview builds associated with this project will be removed. This action cannot be undone."
	>
		{#snippet actions({ close })}
			<Button variant="light" onclick={close}>Cancel</Button>
			<Button {color} onclick={close}>
				{color === 'danger' ? 'Delete Project' : 'Confirm'}
			</Button>
		{/snippet}
	</AlertDialog>
{:else if slug === 'drawer'}
	<Button color="secondary" onclick={() => (drawerOpen = true)}>Open Drawer</Button>
	<Drawer bind:isOpen={drawerOpen} placement="right" backdrop="blur">
		<Drawer.Content>
			{#snippet children({ close })}
				<Drawer.Header>Drawer Panel</Drawer.Header>
				<Drawer.Body class="text-small text-default-500">Slide-in side sheet panel.</Drawer.Body>
				<Drawer.Footer><Button color="primary" onclick={close}>Done</Button></Drawer.Footer>
			{/snippet}
		</Drawer.Content>
	</Drawer>
{:else if slug === 'popover'}
	<Popover showArrow>
		<Popover.Trigger><Button variant="bordered">Open Popover</Button></Popover.Trigger>
		<Popover.Content class="p-3">
			<div class="text-small font-semibold">Popover Title</div>
			<div class="text-tiny text-default-500">Collision-aware floating surface.</div>
		</Popover.Content>
	</Popover>
{:else if slug === 'tooltip'}
	<Tooltip content="AvelixUI Svelte Tooltip" {color} {size} showArrow>
		<Button variant="flat">Hover or focus me</Button>
	</Tooltip>
{:else if slug === 'toast'}
	<div class="flex flex-wrap items-center justify-center gap-2.5">
		<Button
			{color}
			variant="flat"
			onclick={() =>
				addToast({
					title:
						color === 'danger'
							? 'Deployment Failed'
							: color === 'warning'
								? 'Storage Almost Full'
								: color === 'primary'
									? 'Workspace Updated'
									: 'Saved Changes',
					description: 'Your preferences were synced across Light & Dark themes.',
					color,
					variant: toastVariant,
					radius,
					shouldShowTimeoutProgress: true
				})
			}
		>
			Trigger Toast
		</Button>
		<Button
			variant="bordered"
			onclick={() =>
				addToast({
					title: 'Message archived',
					description: 'Moved conversation to Archive.',
					color,
					variant: toastVariant,
					radius,
					actionLabel: 'Undo',
					onAction: () => addToast({ title: 'Restored conversation', color: 'success', timeout: 2200 }),
					shouldShowTimeoutProgress: true
				})
			}
		>
			Toast with Action
		</Button>
	</div>
{:else if slug === 'dropdown'}
	<Dropdown>
		<Dropdown.Trigger><Button variant="bordered">Open Menu</Button></Dropdown.Trigger>
		<Dropdown.Menu ariaLabel="Demo menu">
			<Dropdown.Section title="Actions" showDivider>
				<Dropdown.Item key="new" shortcut="⌘N">New file</Dropdown.Item>
				<Dropdown.Item key="copy" shortcut="⌘C">Copy link</Dropdown.Item>
			</Dropdown.Section>
			<Dropdown.Item key="delete" color="danger">Delete file</Dropdown.Item>
		</Dropdown.Menu>
	</Dropdown>
{:else if slug === 'context-menu'}
	<ContextMenu items={[{ key: 'copy', label: 'Copy', shortcut: '⌘C' }, { key: 'del', label: 'Delete', color: 'danger' }]}>
		<div class="px-8 py-6 rounded-medium border-2 border-dashed border-divider text-small text-default-500">
			Right-click anywhere inside this box
		</div>
	</ContextMenu>
{:else if slug === 'listbox'}
	<div class="w-full max-w-xs">
		<Listbox selectionMode="single" variant={listboxVariant} {color} bind:selectedKeys={listboxSel}>
			<Listbox.Section title="Actions" showDivider>
				<Listbox.Item key="new" shortcut="⌘N" description="Create a blank workspace file">
					{#snippet startContent()}
						<Icon name="plus" class="size-4 text-default-500 group-hover:text-current group-data-[selected=true]:text-current" />
					{/snippet}
					New file
				</Listbox.Item>
				<Listbox.Item key="copy" shortcut="⌘C" description="Copy shareable link to clipboard">
					{#snippet startContent()}
						<Icon name="copy" class="size-4 text-default-500 group-hover:text-current group-data-[selected=true]:text-current" />
					{/snippet}
					Copy link
				</Listbox.Item>
				<Listbox.Item key="edit" shortcut="⌘E" description="Update metadata & permissions">
					{#snippet startContent()}
						<Icon name="external" class="size-4 text-default-500 group-hover:text-current group-data-[selected=true]:text-current" />
					{/snippet}
					Open details
				</Listbox.Item>
			</Listbox.Section>
			<Listbox.Section title="Danger Zone">
				<Listbox.Item key="delete" color="danger" shortcut="⌘⌫" description="Permanently remove this resource">
					{#snippet startContent()}
						<Icon name="danger" class="size-4" />
					{/snippet}
					Delete file
				</Listbox.Item>
			</Listbox.Section>
		</Listbox>
	</div>
{:else if slug === 'table'}
	<div class="w-full space-y-3">
		<Table ariaLabel="Demo table" selectionMode="multiple" bind:selectedKeys={tableSel} {color}>
			<Table.Header>
				<Table.Column key="name" allowsSorting>MEMBER</Table.Column>
				<Table.Column key="role">ROLE</Table.Column>
				<Table.Column key="status">STATUS</Table.Column>
			</Table.Header>
			<Table.Body>
				<Table.Row key="1">
					<Table.Cell>
						<User name="Tony Reichert" description="tony@avelix.com" avatarProps={{ size: 'sm', color: 'primary' }} />
					</Table.Cell>
					<Table.Cell>
						<div class="flex flex-col">
							<span class="text-small font-medium">CEO</span>
							<span class="text-tiny text-default-400">Management</span>
						</div>
					</Table.Cell>
					<Table.Cell><Chip size="sm" color="success" variant="dot">Active</Chip></Table.Cell>
				</Table.Row>
				<Table.Row key="2">
					<Table.Cell>
						<User name="Zoey Lang" description="zoey@avelix.com" avatarProps={{ size: 'sm', color: 'secondary' }} />
					</Table.Cell>
					<Table.Cell>
						<div class="flex flex-col">
							<span class="text-small font-medium">Tech Lead</span>
							<span class="text-tiny text-default-400">Engineering</span>
						</div>
					</Table.Cell>
					<Table.Cell><Chip size="sm" color="warning" variant="dot">Paused</Chip></Table.Cell>
				</Table.Row>
				<Table.Row key="3">
					<Table.Cell>
						<User name="Jane Fisher" description="jane@avelix.com" avatarProps={{ size: 'sm', color: 'success' }} />
					</Table.Cell>
					<Table.Cell>
						<div class="flex flex-col">
							<span class="text-small font-medium">Senior Dev</span>
							<span class="text-tiny text-default-400">Design Systems</span>
						</div>
					</Table.Cell>
					<Table.Cell><Chip size="sm" color="success" variant="dot">Active</Chip></Table.Cell>
				</Table.Row>
			</Table.Body>
			{#snippet footer()}
				<div class="flex flex-wrap items-center justify-between gap-3">
					<div class="flex items-center gap-2">
						<span class="text-tiny text-default-400">Rows per page:</span>
						<Select
							value="10"
							items={[
								{ value: '10', label: '10' },
								{ value: '50', label: '50' },
								{ value: '100', label: '100' }
							]}
							size="sm"
							class="w-20"
							ariaLabel="Rows per page"
						/>
					</div>
					<Pagination total={10} bind:page={pageVal} size="sm" {color} showControls />
				</div>
			{/snippet}
		</Table>
	</div>
{:else if slug === 'chat'}
	<div class="w-full max-w-2xl">
		<Chat
			variant={chatVariant}
			radius={cardRadius}
			autoScrollKey={`${chatMessages.length}-${chatStreaming}`}
			isEmpty={chatMessages.length === 0 && !chatStreaming}
			class="h-[460px]"
		>
			{#snippet header()}
				<div class="flex items-center justify-between gap-3">
					<div class="flex items-center gap-2.5 min-w-0">
						<Avatar name="Hero AI" size="sm" color="primary" />
						<div class="min-w-0">
							<p class="text-small font-semibold text-foreground truncate">HeroAI Copilot</p>
							<p class="text-tiny text-default-400 truncate">Svelte 5 & Tailwind CSS v4</p>
						</div>
					</div>
					<div class="flex items-center gap-2 shrink-0">
						<Chip size="sm" color="success" variant="dot">Online</Chip>
						<Button size="sm" variant="light" color="default" onclick={clearChatDemo} isDisabled={chatMessages.length === 0}>
							Clear
						</Button>
					</div>
				</div>
			{/snippet}

			{#snippet emptyState()}
				<div class="max-w-sm space-y-3">
					<Avatar name="Hero AI" size="md" color="primary" class="mx-auto" />
					<div class="space-y-1">
						<p class="text-medium font-semibold text-foreground">Mulai percakapan baru</p>
						<p class="text-tiny text-default-500">Pilih prompt cepat di bawah atau ketik pesan Anda.</p>
					</div>
					<div class="flex flex-wrap items-center justify-center gap-2 pt-1">
						<Button size="sm" variant="flat" color="primary" onclick={() => sendChatMessage('Jelaskan token Dark Theme')}>
							Dark Theme tokens
						</Button>
						<Button size="sm" variant="flat" onclick={() => sendChatMessage('Cara mengganti font Inter?')}>
							Ganti font Inter
						</Button>
					</div>
				</div>
			{/snippet}

			{#each chatMessages as msg, idx (msg.id)}
				<Chat.Message
					role={msg.role}
					author={msg.author}
					timestamp={msg.timestamp}
					content={msg.content}
					avatarName={msg.author}
					avatarColor={msg.role === 'assistant' ? 'primary' : 'default'}
					onCopy={() => addToast({ title: 'Pesan disalin', color: 'success', timeout: 1800 })}
					onRegenerate={msg.role === 'assistant' && idx === chatMessages.length - 1 ? regenerateLastReply : undefined}
				/>
			{/each}

			{#if chatStreaming}
				<Chat.Typing label="HeroAI sedang mengetik..." />
			{/if}

			{#snippet footer()}
				<Chat.Input
					bind:value={chatDraft}
					isLoading={chatStreaming}
					{isDisabled}
					onSend={sendChatMessage}
					onStop={stopChatStreaming}
				>
					{#snippet startToolbar()}
						<div class="flex items-center gap-1.5">
							<Button
								size="sm"
								variant="flat"
								onclick={() => sendChatMessage('Jelaskan Dark Theme tokens')}
								isDisabled={chatStreaming || isDisabled}
							>
								Dark tokens
							</Button>
							<Button
								size="sm"
								variant="flat"
								onclick={() => sendChatMessage('Cara ubah font Inter?')}
								isDisabled={chatStreaming || isDisabled}
							>
								Font preset
							</Button>
						</div>
					{/snippet}
				</Chat.Input>
			{/snippet}
		</Chat>
	</div>
{:else if slug === 'chat-message'}
	<div class="w-full max-w-xl space-y-4">
		<ChatMessage role="system" content="Today • Design System Sync" />
		<ChatMessage
			role="user"
			author="You"
			timestamp="10:30"
			content="Tolong buatkan contoh state error dan streaming pada ChatMessage."
			onCopy={() => addToast({ title: 'Pesan user disalin', color: 'success', timeout: 1800 })}
		/>
		<ChatMessage
			role="assistant"
			author="HeroAI"
			timestamp="10:31"
			isStreaming={isLoading}
			content={isLoading
				? 'Sedang men-stream respons secara real-time'
				: 'ChatMessage berdiri sendiri sehingga mudah dipasang di thread komentar, log AI, atau dukungan pelanggan.'}
			onCopy={() => addToast({ title: 'Pesan assistant disalin', color: 'success', timeout: 1800 })}
			onRegenerate={() => addToast({ title: 'Regenerate dipicu', color: 'primary', timeout: 1800 })}
		/>
		<ChatMessage
			role="assistant"
			author="HeroAI"
			timestamp="10:31"
			isError
			content="Rate limit tercapai. Silakan coba kirim ulang dalam beberapa detik."
			onRegenerate={() => addToast({ title: 'Retry request...', color: 'warning', timeout: 1800 })}
		/>
	</div>
{:else if slug === 'chat-input'}
	<div class="w-full max-w-xl space-y-3">
		<ChatInput
			bind:value={standaloneChatInput}
			{isLoading}
			{isDisabled}
			placeholder="Tulis prompt atau tekan Enter untuk kirim..."
			onSend={(msg) => {
				standaloneLastSent = msg;
				addToast({ title: 'Prompt terkirim', description: msg, color: 'success', timeout: 2200 });
			}}
			onStop={() => addToast({ title: 'Generasi dihentikan', color: 'warning', timeout: 1800 })}
		>
			{#snippet startToolbar()}
				<div class="flex items-center gap-1.5">
					<Button size="sm" variant="flat" isDisabled={isDisabled}>Attach</Button>
					<Button size="sm" variant="flat" color="primary" isDisabled={isDisabled}>Model: Pro</Button>
				</div>
			{/snippet}
		</ChatInput>
		{#if standaloneLastSent}
			<p class="text-tiny text-default-500">
				Last submitted: <Code size="sm">{standaloneLastSent}</Code>
			</p>
		{/if}
	</div>
{:else if slug === 'chat-typing'}
	<div class="flex flex-wrap items-center gap-3">
		<ChatTypingIndicator />
		<ChatTypingIndicator label="HeroAI is thinking..." />
	</div>
{:else if slug === 'chat-tool-call'}
	<div class="w-full max-w-lg space-y-2.5">
		<ChatToolCall title="Reading design tokens & theme variables" status="success" duration="0.34s" bind:isExpanded={toolExpanded}>
			<div class="font-mono text-[11px] space-y-1">
				<div>✓ Loaded light.css & dark.css (Inter default)</div>
				<div>✓ Resolved 6 semantic AvelixUI colors</div>
			</div>
		</ChatToolCall>
		<ChatToolCall title="Generating Svelte 5 component preview..." status="running" duration="1.1s" />
		<ChatToolCall title="Failed remote schema fetch (timeout)" status="error" duration="4.0s" />
	</div>
{:else if slug === 'chat-prompt-suggestions'}
	{@const suggVariant = (variant === 'flat' ? 'flat' : 'bordered') as 'bordered' | 'flat'}
	<div class="w-full max-w-xl">
		<ChatPromptSuggestions
			variant={suggVariant}
			{isDisabled}
			items={[
				{ id: '1', title: 'Build a KPI Dashboard', description: 'Use StatCard, Table, and Sparkline.', prompt: 'Create a KPI dashboard', badge: 'Popular' },
				{ id: '2', title: 'Add Command Palette', description: 'Wire ⌘K quick navigation across routes.', prompt: 'Add CommandPalette' },
				{ id: '3', title: 'Setup Dark Theme', description: 'Configure semantic AvelixUI Light & Dark variables.', prompt: 'Setup Dark Theme' },
				{ id: '4', title: 'Validate Forms', description: 'Connect Form validationErrors to Input.', prompt: 'Validate Forms' }
			]}
			onSelect={(item) => addToast({ title: item.title, description: `Prompt: ${item.prompt}`, color: 'primary' })}
		/>
	</div>
{:else if slug === 'chat-attachment'}
	<div class="flex flex-wrap items-center gap-2.5">
		{#each demoAttachments as file (file.id)}
			<ChatAttachment
				name={file.name}
				sizeLabel={file.sizeLabel}
				type={file.type}
				isRemovable
				onRemove={() => {
					demoAttachments = demoAttachments.filter((f) => f.id !== file.id);
					addToast({ title: `Removed ${file.name}`, color: 'default', timeout: 1500 });
				}}
			/>
		{/each}
		{#if demoAttachments.length === 0}
			<Button
				size="sm"
				variant="flat"
				onclick={() =>
					(demoAttachments = [
						{ id: '1', name: 'theme.css', sizeLabel: '14.2 KB', type: 'code' },
						{ id: '2', name: 'architecture.pdf', sizeLabel: '1.8 MB', type: 'file' }
					])}
			>
				Reset Attachments
			</Button>
		{/if}
	</div>
{:else if slug === 'command-palette'}
	<div class="flex flex-col items-center gap-3">
		<Button color="primary" variant="flat" onclick={() => (cmdOpen = true)}>
			Open Command Palette (<Kbd keys={['command']}>K</Kbd>)
		</Button>
		<CommandPalette
			bind:isOpen={cmdOpen}
			enableGlobalShortcut={false}
			items={[
				{ id: 'new-chat', label: 'New AI Conversation', description: 'Start a fresh prompt session', group: 'Actions', shortcut: ['command', 'N'] },
				{ id: 'toggle-theme', label: 'Toggle Light / Dark Theme', description: 'Switch active AvelixUI theme', group: 'Preferences', shortcut: ['command', 'J'], onSelect: () => theme.toggle() },
				{ id: 'docs', label: 'Browse All Components', description: 'Open the full library index', group: 'Navigation' }
			]}
			onSelect={(item) => addToast({ title: `Executed: ${item.label}`, color: 'success', timeout: 1800 })}
		/>
	</div>
{:else if slug === 'sidebar'}
	{@const sbVar = (variant === 'flat' ? 'flat' : 'bordered') as 'bordered' | 'flat'}
	<div class="h-72 rounded-large border border-divider/60 overflow-hidden flex bg-background">
		<Sidebar bind:activeKey={sidebarActive} bind:isCollapsed={sidebarCollapsed} variant={sbVar} {color}>
			{#snippet header()}
				<div class="flex items-center justify-between w-full gap-2">
					{#if !sidebarCollapsed}
						<span class="text-small font-semibold truncate">Workspace</span>
					{/if}
					<Button
						size="sm"
						variant="light"
						isIconOnly
						aria-label="Toggle sidebar"
						onclick={() => (sidebarCollapsed = !sidebarCollapsed)}
					>
						{sidebarCollapsed ? '→' : '←'}
					</Button>
				</div>
			{/snippet}
			<Sidebar.Group title="Menu">
				<Sidebar.Item itemKey="overview" badge="New">
					{#snippet icon()}<span>◎</span>{/snippet}
					Overview
				</Sidebar.Item>
				<Sidebar.Item itemKey="analytics" badge={12}>
					{#snippet icon()}<span>▤</span>{/snippet}
					Analytics
				</Sidebar.Item>
				<Sidebar.Item itemKey="settings">
					{#snippet icon()}<span>⚙</span>{/snippet}
					Settings
				</Sidebar.Item>
			</Sidebar.Group>
		</Sidebar>
		<div class="flex-1 p-5 flex items-center justify-center text-small text-default-500">
			Active section: <Code size="sm" color="primary" class="ms-2">{sidebarActive}</Code>
		</div>
	</div>
{:else if slug === 'stepper'}
	<div class="w-full max-w-xl space-y-5">
		<div class="p-4 rounded-large border border-divider/60 bg-content1">
			<Stepper
				bind:activeStep={demoStep}
				orientation={stepperVertical ? 'vertical' : 'horizontal'}
				variant={stepperVariant}
				{size}
				{color}
				items={[
					{ id: '1', title: 'Account', description: 'Credentials setup' },
					{ id: '2', title: 'Workspace', description: 'Theme & typography' },
					{ id: '3', title: 'Launch', description: 'Publish project' }
				]}
			/>
		</div>
		<div class="flex flex-wrap items-center justify-between gap-2">
			<Button size="sm" variant="bordered" onclick={() => (stepperVertical = !stepperVertical)}>
				Layout: {stepperVertical ? 'Vertical' : 'Horizontal'}
			</Button>
			<div class="flex items-center gap-2">
				<Button size="sm" variant="flat" isDisabled={demoStep === 0} onclick={() => (demoStep = Math.max(0, demoStep - 1))}>
					Previous
				</Button>
				<Button size="sm" {color} isDisabled={demoStep === 2} onclick={() => (demoStep = Math.min(2, demoStep + 1))}>
					Next Step
				</Button>
			</div>
		</div>
	</div>
{:else if slug === 'timeline'}
	<div class="w-full max-w-md">
		<Timeline>
			<Timeline.Item
				title="Production Release v0.1.0"
				timestamp="Just now"
				description="Deployed AvelixUI Svelte 5 + Tailwind CSS v4 docs & MCP server."
				color="success"
			/>
			<Timeline.Item
				title="Added AI & Chat Suite"
				timestamp="15m ago"
				description="Split Chat into modular ChatMessage, ChatInput, ChatTypingIndicator, and ChatToolCall."
				color="primary"
			/>
			<Timeline.Item
				title="Design Token Audit"
				timestamp="1h ago"
				description="Unified hairline borders and Inter default font preset."
				color="secondary"
			/>
		</Timeline>
	</div>
{:else if slug === 'dropzone'}
	<div class="w-full max-w-md">
		<Dropzone
			bind:files={uploadedFiles}
			accept="image/*,.pdf,.svelte,.ts"
			maxSizeBytes={5 * 1024 * 1024}
			{isDisabled}
			{isInvalid}
			errorMessage={isInvalid ? 'Please select at least one valid file under 5 MB.' : undefined}
			onReject={(rej) => addToast({ title: 'File rejected', description: rej[0]?.reason, color: 'danger' })}
		/>
	</div>
{:else if slug === 'stat-card'}
	<div class="grid grid-cols-1 gap-4 w-full max-w-3xl sm:grid-cols-2 xl:grid-cols-3">
		<StatCard
			label="Monthly Recurring Revenue"
			value="$48,290"
			trend="up"
			changeLabel="+18.4%"
			subtitle="vs last 30d"
			sparkline={[18, 22, 19, 27, 32, 30, 41, 48]}
			tooltip="Net revenue expansion from subscriptions and usage-based billing over the last 30 days."
		/>
		<StatCard
			label="Net revenue"
			value="$128.4k"
			trend="up"
			changeLabel="+12.8%"
			subtitle="vs last month"
			variant="gradient"
		/>
		<StatCard
			label="Trial conversion"
			value="4.86%"
			trend="up"
			changeLabel="+0.4%"
			subtitle="64% of quarterly target"
			variant="progress"
			progress={64}
			progressLabel="Quarter target"
			progressColor="success"
		/>
		<StatCard
			label="Churn rate"
			value="1.2%"
			trend="down"
			changeLabel="-0.3%"
			subtitle="Health score"
			variant="ring"
			progress={24}
			progressColor="danger"
		/>
		<StatCard
			label="Active users"
			value="24,892"
			trend="up"
			changeLabel="+8.2%"
			subtitle="1,284 new this month"
			variant="compact"
		/>
		<StatCard
			label="Gross volume"
			value="$2.4M"
			trend="up"
			changeLabel="+21.6%"
			subtitle="Processed this quarter"
			variant="icon"
		>
			{#snippet icon()}
				<Icon name="external" class="size-5" />
			{/snippet}
		</StatCard>
		<StatCard
			label="Annual upgrade value"
			value="$48,290"
			trend="up"
			changeLabel="+18.4%"
			previousValue="$34,120"
			variant="comparison"
		/>
		<StatCard
			label="API uptime"
			value="99.98%"
			trend="up"
			changeLabel="+0.02%"
			variant="mini"
		/>
	</div>
{:else if slug === 'sparkline'}
	<div class="w-full max-w-md space-y-6">
		<Sparkline data={[12, 18, 15, 24, 30, 26, 38]} color={color} height={56} ariaLabel="Revenue sparkline" />
		<Sparkline data={[38, 34, 29, 31, 22, 19, 15, 14]} color="success" height={48} />
	</div>
{:else if slug === 'line-chart'}
	<div class="w-full max-w-2xl">
		<LineChart
			categories={demoChartCategories}
			series={[
				{ name: 'New users', color, data: [120, 180, 160, 240, 280, 320] },
				{ name: 'Returning', color: 'secondary', data: [210, 230, 220, 260, 300, 340] }
			]}
			height={260}
			valueFormatter={(value) => Math.round(value).toLocaleString()}
		/>
	</div>
{:else if slug === 'area-chart'}
	<div class="w-full max-w-2xl">
		<AreaChart
			categories={demoChartCategories}
			series={[
				{ name: 'Revenue', color, data: [48, 52, 49, 61, 68, 76] },
				{ name: 'Last year', color: 'secondary', data: [38, 41, 43, 46, 45, 52] }
			]}
			height={260}
			valueFormatter={(value) => `$${value}k`}
		/>
	</div>
{:else if slug === 'bar-chart'}
	<div class="w-full max-w-2xl">
		<BarChart
			categories={demoChartCategories}
			series={[
				{ name: 'Direct', color, data: [32, 42, 48, 52, 58, 66] },
				{ name: 'Partner', color: 'secondary', data: [18, 22, 24, 31, 34, 39] }
			]}
			height={240}
			valueFormatter={(value) => `$${value}k`}
		/>
	</div>
{:else if slug === 'donut-chart'}
	<div class="w-full max-w-md">
		<DonutChart data={demoDonutData} size={190} centerLabel="MRR" valueFormatter={(value) => `$${value}k`} />
	</div>
{:else if slug === 'gauge-chart'}
	<div class="w-full max-w-sm">
		<GaugeChart value={76} target={85} label="Quarterly revenue goal" color={color} size={210} valueFormatter={(value) => `${value}%`} />
	</div>
{:else if slug === 'heatmap'}
	<div class="w-full max-w-2xl">
		<Heatmap rows={demoHeatmapRows} columns={demoHeatmapColumns} values={demoHeatmapValues} color={color} cellSize={18} />
	</div>
{:else if slug === 'radar-chart'}
	<div class="w-full max-w-md">
		<RadarChart axes={demoRadarAxes} series={[
			{ name: 'This quarter', color, data: [82, 74, 91, 68, 72, 78] },
			{ name: 'Last quarter', color: 'secondary', data: [70, 66, 84, 62, 64, 70] }
		]} height={280} />
	</div>
{:else if slug === 'funnel-chart'}
	<div class="w-full max-w-xl">
		<FunnelChart stages={demoFunnelStages} valueFormatter={(value) => value.toLocaleString()} />
	</div>
{:else if slug === 'scatter-chart'}
	<div class="w-full max-w-2xl">
		<ScatterChart points={demoScatterPoints} xLabel="Monthly spend" yLabel="Retention %" height={260} />
	</div>
{:else if slug === 'empty-state'}
	{@const esVariant = (variant === 'flat' ? 'flat' : 'bordered') as 'bordered' | 'flat'}
	<div class="w-full max-w-md">
		<EmptyState
			variant={esVariant}
			title="No projects found"
			description="Create your first Svelte 5 workspace or clear the active search filter."
		>
			{#snippet actions()}
				<Button size="sm" color="primary" onclick={() => addToast({ title: 'Create clicked', color: 'primary' })}>
					New Project
				</Button>
				<Button size="sm" variant="flat">Reset Filter</Button>
			{/snippet}
		</EmptyState>
	</div>
{:else if slug === 'split-pane'}
	<div class="w-full max-w-xl h-52">
		<SplitPane bind:size={splitRatio}>
			{#snippet start()}
				<div class="p-4 h-full bg-content2/40 flex flex-col justify-between">
					<span class="text-small font-semibold">Left Explorer</span>
					<span class="text-tiny text-default-400 font-mono">Width: {splitRatio}%</span>
				</div>
			{/snippet}
			{#snippet end()}
				<div class="p-4 h-full flex flex-col justify-between">
					<span class="text-small font-semibold">Right Preview Canvas</span>
					<span class="text-tiny text-default-400">Drag the divider or focus & use arrow keys</span>
				</div>
			{/snippet}
		</SplitPane>
	</div>
{:else if slug === 'calendar'}
	<Calendar bind:value={calVal} {color} />
{:else if slug === 'range-calendar'}
	<RangeCalendar {color} />
{:else if slug === 'date-input'}
	<div class="w-full max-w-xs">
		<DateInput
			label="Event Date"
			bind:value={calVal}
			variant={inputVariant}
			{color}
			{size}
			{radius}
			{isDisabled}
			{isInvalid}
			{isRequired}
			errorMessage={isInvalid ? 'Enter a valid date.' : undefined}
		/>
	</div>
{:else if slug === 'time-input'}
	<div class="w-full max-w-xs">
		<TimeInput
			label="Meeting Time"
			bind:value={timeVal}
			variant={inputVariant}
			{color}
			{size}
			{radius}
			{isDisabled}
			{isInvalid}
			{isRequired}
			errorMessage={isInvalid ? 'Enter a valid time.' : undefined}
		/>
	</div>
{:else if slug === 'date-picker'}
	<div class="w-full max-w-xs">
		<DatePicker
			label="Appointment"
			bind:value={calVal}
			variant={inputVariant}
			{color}
			{size}
			{radius}
			{isDisabled}
			{isInvalid}
			{isRequired}
			errorMessage={isInvalid ? 'Select a valid appointment date.' : undefined}
		/>
	</div>
{:else if slug === 'date-range-picker'}
	<div class="w-full max-w-sm">
		<DateRangePicker
			label="Stay Duration"
			variant={inputVariant}
			{color}
			{size}
			{radius}
			{isDisabled}
			{isInvalid}
			{isRequired}
			errorMessage={isInvalid ? 'Select a valid start and end date.' : undefined}
		/>
	</div>
{:else if slug === 'theme-provider'}
	<div class="flex items-center gap-3">
		<span class="text-small text-default-500">Current Theme: <Code color="primary">{theme.resolved}</Code></span>
		<Button size="sm" color="primary" onclick={() => theme.toggle()}>Toggle Theme</Button>
	</div>
{:else if slug === 'surface'}
	{@const sfVar = (['default', 'secondary', 'tertiary', 'transparent'].includes(variant)
		? variant
		: 'default') as 'default' | 'secondary' | 'tertiary' | 'transparent'}
	<Surface variant={sfVar} class="p-6 max-w-sm">
		<div class="text-small font-semibold">AvelixUI Surface ({sfVar})</div>
		<p class="text-tiny text-default-500 mt-1">Adaptive container surface.</p>
	</Surface>
{:else if slug === 'divider'}
	<div class="w-full max-w-xs space-y-2 text-small">
		<div>Section One</div>
		<Divider />
		<div>Section Two</div>
	</div>
{:else if slug === 'spacer'}
	<div class="flex items-center">
		<Card class="p-4">Card A</Card>
		<Spacer x={6} isInline />
		<Card class="p-4">Card B</Card>
	</div>
{:else if slug === 'scroll-shadow'}
	<ScrollShadow class="h-32 max-w-sm p-3 rounded-medium bg-content2">
		<p class="text-small text-default-600 leading-relaxed">
			ScrollShadow renders dynamic top and bottom fade masks when content overflows. Scroll inside this container to see the top and bottom gradients update automatically. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
		</p>
	</ScrollShadow>
{/if}
