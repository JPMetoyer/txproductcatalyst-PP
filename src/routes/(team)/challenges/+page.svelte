<script lang="ts">
	import PageHeader from '$lib/components/ui/PageHeader.svelte';
	import ChallengeCard from '$lib/components/ui/ChallengeCard.svelte';
	import EmptyState from '$lib/components/ui/EmptyState.svelte';

	let { data } = $props();
	const all = $derived(data.challenges);
	const assignedId = $derived(data.ctx?.team.challengeId ?? null);
</script>

<svelte:head><title>Challenge Marketplace · TPC Studio</title></svelte:head>

<PageHeader eyebrow={data.semester?.theme} title="Challenges" subtitle="Each one is an everyday experience, not a solution. Your team decides what to build." />

{#if all.length === 0}
	<EmptyState title="Challenges aren't published yet" body="Check back once the Academics Committee publishes this semester's challenges." />
{:else}
	<div class="grid">
		{#each all as c (c.id)}
			<ChallengeCard challenge={c} href="/challenges/{c.id}" assigned={c.id === assignedId} />
		{/each}
	</div>
{/if}

<style lang="scss">
	.grid {
		display: grid;
		gap: var(--sp-4);
		grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
	}
</style>
