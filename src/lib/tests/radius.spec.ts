import { describe, expect, it } from 'vitest';
import { accordionVariants } from '../components/accordion/accordion.variants.js';
import { calendarVariants } from '../components/calendar/calendar.variants.js';
import { chatToolCallVariants } from '../components/chat-tool-call/chat-tool-call.variants.js';
import { commandPaletteVariants } from '../components/command-palette/command-palette.variants.js';
import { drawerVariants } from '../components/drawer/drawer.variants.js';
import { dropzoneVariants } from '../components/dropzone/dropzone.variants.js';
import { listboxVariants } from '../components/listbox/listbox.variants.js';
import { cardVariants } from '../components/card/card.variants.js';
import { sidebarVariants } from '../components/sidebar/sidebar.variants.js';
import { stepperVariants } from '../components/stepper/stepper.variants.js';

describe('radius variant coverage', () => {
	it('maps radius values to the AvelixUI rounded scale', () => {
		expect(cardVariants({ radius: 'sm' }).base()).toContain('rounded-small');
		expect(cardVariants({ radius: 'full' }).base()).toContain('rounded-full');
		expect(calendarVariants({ radius: 'full' }).base()).toContain('rounded-full');
		expect(accordionVariants({ variant: 'bordered', radius: 'sm' }).base()).toContain(
			'rounded-small'
		);
		expect(chatToolCallVariants({ radius: 'lg' }).base()).toContain('rounded-large');
		expect(commandPaletteVariants({ radius: 'md' }).item()).toContain('rounded-small');
		expect(stepperVariants({ radius: 'lg' }).trigger()).toContain('rounded-large');
		expect(sidebarVariants({ radius: 'lg' }).item()).toContain('rounded-large');
	});

	it('keeps nested item radii one step smaller by default', () => {
		expect(listboxVariants({ radius: 'lg' }).base()).toContain('rounded-large');
		expect(listboxVariants({ radius: 'lg' }).item()).toContain('rounded-medium');
		expect(dropzoneVariants({ radius: 'md' }).dropArea()).toContain('rounded-medium');
		expect(dropzoneVariants({ radius: 'md' }).fileRow()).toContain('rounded-small');
	});

	it('applies side-aware radii to drawers for every size', () => {
		expect(drawerVariants({ placement: 'right', radius: 'sm' }).base()).toContain(
			'rounded-s-small'
		);
		expect(drawerVariants({ placement: 'right', radius: 'md' }).base()).toContain(
			'rounded-s-medium'
		);
		expect(drawerVariants({ placement: 'left', radius: 'lg' }).base()).toContain(
			'rounded-e-large'
		);
		expect(drawerVariants({ placement: 'top', radius: 'full' }).base()).toContain(
			'rounded-b-full'
		);
	});
});
