import TimelineRoot from './Timeline.svelte';
import TimelineItem from './TimelineItem.svelte';

export const Timeline = Object.assign(TimelineRoot, {
	Item: TimelineItem
});

export { TimelineItem };
