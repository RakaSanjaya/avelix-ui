<script lang="ts">
	import { Button, Input, Modal, Select, Textarea, addToast } from '#lib';
	import { reportOwners } from './dashboard-data.js';

	let { isOpen = $bindable(false) }: { isOpen?: boolean } = $props();

	let reportName = $state('');
	let owner = $state('Ayu Lestari');
	let description = $state('');
	let submitted = $state(false);

	const ownerItems = reportOwners.map((name) => ({ value: name, label: name }));
	const nameInvalid = $derived(submitted && reportName.trim().length === 0);

	function submit(close: () => void) {
		submitted = true;
		if (!reportName.trim()) return;
		addToast({
			title: 'Report created',
			description: `"${reportName.trim()}" will be delivered to ${owner}.`,
			color: 'success',
			timeout: 3200
		});
		reportName = '';
		description = '';
		submitted = false;
		close();
	}
</script>

<Modal bind:isOpen size="md" backdrop="blur" radius="lg">
	<Modal.Content>
		{#snippet children({ close })}
			<Modal.Header>Create a report</Modal.Header>
			<Modal.Body class="space-y-4">
				<p class="text-small text-default-500">
					Build a scheduled report from your live dashboard filters.
				</p>
				<Input
					label="Report name"
					placeholder="Weekly revenue review"
					bind:value={reportName}
					variant="bordered"
					isRequired
					isInvalid={nameInvalid}
					errorMessage={nameInvalid ? 'Report name is required.' : undefined}
				/>
				<Select
					label="Owner"
					bind:value={owner}
					items={ownerItems}
					variant="bordered"
				/>
				<Textarea
					label="Notes"
					placeholder="Share context for the recipient..."
					bind:value={description}
					variant="bordered"
					minRows={3}
				/>
			</Modal.Body>
			<Modal.Footer>
				<Button variant="light" onclick={close}>Cancel</Button>
				<Button color="primary" onclick={() => submit(close)}>Create report</Button>
			</Modal.Footer>
		{/snippet}
	</Modal.Content>
</Modal>
