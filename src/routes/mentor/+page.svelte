<script lang="ts">
	import { ArrowRight, ClipboardCheck } from '@lucide/svelte';
	import Card from '$lib/components/ui/Card.svelte';
	import PageHeader from '$lib/components/ui/PageHeader.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import EmptyState from '$lib/components/ui/EmptyState.svelte';
	import TeamCard from '$lib/components/product/TeamCard.svelte';
	import { fmtDate, relativeDays, timeAgo } from '$lib/utils/format';

	let { data } = $props();
	const now = new Date().toISOString();
	const next = $derived(data.nextMilestone);
</script>

<svelte:head><title>My teams · Mentor · TPC Studio</title></svelte:head>

<PageHeader title="My teams" subtitle={next ? `Next review: ${next.title}, ${fmtDate(next.targetDate)} (${relativeDays(data.today, next.targetDate)})` : undefined} />

{#if data.ready.length}
	<div class="ready">
		<Card title="Ready for your review" tone="highlight" id="ready">
			<ul class="list">
				{#each data.ready as r (r.id)}
					<li>
						<ClipboardCheck size={18} aria-hidden="true" />
						<div class="grow">
							<strong>{r.teamName}</strong>
							<span>{r.milestone}{r.readyAt ? ` · marked ready ${timeAgo(r.readyAt, now)}` : ''}</span>
						</div>
						<Button size="sm" variant="primary" href="/mentor/teams/{r.teamId}?tab=review&milestone={r.milestoneId}" iconRight={ArrowRight}>Review</Button>
					</li>
				{/each}
			</ul>
		</Card>
	</div>
{/if}

{#if data.teams.length}
	<div class="teams">
		{#each data.teams as t (t.id)}<TeamCard team={t} href="/mentor/teams/{t.id}" />{/each}
	</div>
{:else}
	<EmptyState title="No teams assigned yet" body="The Academics Committee assigns teams to mentors." />
{/if}

<style lang="scss">
	.ready {
		margin-bottom: var(--sp-5);
	}
	.teams {
		display: grid;
		gap: var(--sp-3);
		@include up($bp-sm) {
			grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		}
	}
	.list {
		list-style: none;
		margin: 0;
		padding: 0;
		li {
			display: flex;
			align-items: center;
			gap: var(--sp-3);
			padding: var(--sp-3) 0;
			border-bottom: 1px solid var(--c-border);
			&:last-child {
				border-bottom: 0;
				padding-bottom: 0;
			}
			&:first-child {
				padding-top: 0;
			}
		}
	}
	.grow {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		font-size: var(--fs-sm);
		span {
			color: var(--c-text-muted);
			font-size: var(--fs-xs);
		}
	}
</style>
