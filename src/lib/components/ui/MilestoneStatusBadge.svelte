<script lang="ts">
	import Badge, { type Tone } from './Badge.svelte';
	import type { MilestoneStatus } from '$lib/types/domain';
	/** `short` fits the label into dense tables. */
	let { status, short = false }: { status: MilestoneStatus; short?: boolean } = $props();
	const map: Record<MilestoneStatus, [string, string, Tone]> = {
		upcoming: ['Upcoming', 'Upcoming', 'neutral'],
		ready: ['Ready for review', 'Ready', 'blue'],
		reviewed: ['Reviewed', 'Reviewed', 'green'],
		'follow-up': ['Follow-up needed', 'Follow up', 'orange']
	};
</script>

<Badge tone={map[status][2]} dot>{map[status][short ? 1 : 0]}</Badge>
