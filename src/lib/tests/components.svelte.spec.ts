import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import '../../routes/layout.css';
import Button from '../components/button/Button.svelte';
import Input from '../components/input/Input.svelte';
import Switch from '../components/switch/Switch.svelte';
import Alert from '../components/alert/Alert.svelte';
import StatCard from '../components/stat-card/StatCard.svelte';
import ProfileCard from '../components/profile-card/ProfileCard.svelte';
import ShowcasePage from '../../routes/+page.svelte';
import DashboardPage from '../../routes/dashboard/+page.svelte';
import Layout from '../../routes/+layout.svelte';
import ComponentDemo from '../../routes/docs/components/[slug]/ComponentDemo.svelte';

describe('AvelixUI Svelte Browser Component Suite', () => {
	it('renders Button with AvelixUI variant and handles disabled state', async () => {
		render(Button, { color: 'primary', variant: 'shadow', isDisabled: true });
		const btn = page.getByRole('button');
		await expect.element(btn).toBeDisabled();
		await expect.element(btn).toHaveAttribute('data-disabled', 'true');
	});

	it('renders Input and clears value via clear button', async () => {
		render(Input, { label: 'Username', value: 'avelix', isClearable: true });
		const input = page.getByLabelText('Username');
		await expect.element(input).toHaveValue('avelix');

		await page.getByRole('button', { name: 'Clear input' }).click();
		await expect.element(input).toHaveValue('');
	});

	it('toggles Switch state cleanly', async () => {
		render(Switch, { isSelected: false });
		const sw = page.getByRole('switch');
		await expect.element(sw).toHaveAttribute('aria-checked', 'false');
		await sw.click();
		await expect.element(sw).toHaveAttribute('aria-checked', 'true');
	});

	it('dismisses Alert when close button is clicked', async () => {
		render(Alert, { title: 'Notice', description: 'Test alert', isClosable: true });
		await expect.element(page.getByRole('alert')).toBeVisible();
		await page.getByRole('button', { name: 'Close alert' }).click();
		await expect.element(page.getByRole('alert')).not.toBeInTheDocument();
	});

	it('renders NumberInput demo and increments via stepper', async () => {
		render(ComponentDemo, { slug: 'number-input' });
		const spin = page.getByRole('spinbutton');
		await expect.element(spin).toHaveValue('1024');
		await page.getByRole('button', { name: 'Increase value' }).click();
		await expect.element(spin).toHaveValue('1040');
	});

	it('shows informative StatCard tooltip on hover', async () => {
		render(StatCard, {
			label: 'Monthly Revenue',
			value: '$48,290',
			tooltip: 'Net revenue after refunds and credits.'
		});

		await page.getByText('Monthly Revenue').hover();
		await expect.element(page.getByText('Net revenue after refunds and credits.')).toBeVisible();
	});

	it('renders ProfileCard identity, presence, and stats', async () => {
		render(ProfileCard, {
			name: 'Jane Doe',
			description: 'Senior Design Engineer',
			status: 'online',
			isVerified: true,
			stats: [
				{ label: 'Projects', value: 24 },
				{ label: 'Followers', value: '12.8k' }
			]
		});

		await expect.element(page.getByRole('heading', { name: 'Jane Doe' })).toBeVisible();
		await expect.element(page.getByRole('img', { name: 'Status: online' })).toBeVisible();
		await expect.element(page.getByText('12.8k')).toBeVisible();
	});

	it('renders the dashboard demo with KPI cards and charts', async () => {
		render(DashboardPage);

		await expect.element(page.getByRole('heading', { name: 'Good morning, Ayu' })).toBeVisible();
		await expect.element(page.getByText('Monthly recurring revenue')).toBeVisible();
		await expect
			.element(page.getByRole('img', { name: 'Revenue performance area chart' }))
			.toBeVisible();
	});

	it('renders Scalar/AvelixUI Docs shell and toggles Light and Dark themes', async () => {
		render(Layout, {
			children: ShowcasePage as unknown as import('svelte').Snippet
		});

		await expect.element(page.getByRole('heading', { level: 1 })).toBeVisible();

		const themeBtn = page.getByRole('button', { name: 'Toggle Light/Dark theme' });
		await themeBtn.click();
		expect(document.documentElement.classList.contains('dark')).toBe(true);

		await themeBtn.click();
		expect(document.documentElement.classList.contains('light')).toBe(true);

		// Verify Inter default font and clean font selector menu
		const fontBtn = page.getByRole('button', { name: 'Select font family' });
		await fontBtn.click();
		await page.getByText('Plus Jakarta Sans').click();
		expect(document.documentElement.getAttribute('data-font')).toBe('plus-jakarta-sans');
	});
});
