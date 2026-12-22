<script lang="ts">
	import { enhance } from '$app/forms';
	import { TriangleAlert, Plus, Flag } from '@lucide/svelte';
	import Card from '$lib/components/ui/Card.svelte';
	import PageHeader from '$lib/components/ui/PageHeader.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import EmptyState from '$lib/components/ui/EmptyState.svelte';
	import MilestoneStatusBadge from '$lib/components/ui/MilestoneStatusBadge.svelte';
	import { phaseMeta } from '$lib/config/phases';
	import { READINESS } from '$lib/config/demo-day';
	import { toast } from '$lib/stores/toast.svelte';
	import { fmtDate, timeAgo } from '$lib/utils/format';

	let { data, form } = $props();
	const now = new Date().toISOString();
	const statusOf = (teamId: string, msId: string) => data.reviews.find((r) => r.teamId === teamId && r.milestoneId === msId)?.status ?? 'upcoming';

	$effect(() => {
		if (!form) return;
		if ('error' in form && form.error) toast(form.error, 'error');
		else if ('ok' in form && form.ok) toast(form.ok, 'success');
	});
</script>

<svelte:head><title>Admin overview · TPC Studio</title></svelte:head>

{#if !data.semester}
	<PageHeader title="Overview" />
	<EmptyState title="No active semester" body="Create or activate a semester to get started.">
		<Button variant="primary" href="/admin/semester">Semester settings</Button>
	</EmptyState>
{:else}
	<PageHeader title={data.semester.name} subtitle="{data.teams.length} teams · {data.memberCount} students · {data.mentorCount} mentors">
		{#snippet actions()}
			<Button href="/admin/teams?new" icon={Plus} variant="primary">Create team</Button>
		{/snippet}
	</PageHeader>

	<div class="stack">
		{#if data.flags.length || data.concerns.length}
			<Card title="Needs attention" id="support">
				<ul class="flags">
					{#each data.flags as f (f.id)}
						<li>
							<Flag size={16} aria-hidden="true" />
							<div class="grow">
								<strong>{f.teamName}</strong>
								<p>{f.reason}</p>
								<span>Flagged by {f.flaggedBy} · {fmtDate(f.createdAt.slice(0, 10))}</span>
							</div>
							<form method="POST" action="?/clearFlag" use:enhance>
								<input type="hidden" name="id" value={f.id} />
								<Button size="sm" type="submit">Clear</Button>
							</form>
						</li>
					{/each}
					{#each data.concerns as c (c.id)}
						<li class="signal">
							<TriangleAlert size={16} aria-hidden="true" />
							<div class="grow"><strong>{c.name}</strong><p>{c.text}</p></div>
						</li>
					{/each}
				</ul>
			</Card>
		{/if}

		{#if data.teams.length}
			<Card id="teams" pad={false}>
				<!-- svelte-ignore a11y_no_noninteractive_tabindex (scrollable region must be keyboard-reachable) -->
				<div class="scroll" role="region" aria-label="Teams" tabindex="0">
					<table>
						<thead>
							<tr>
								<th scope="col">Team</th>
								<th scope="col">Mentor</th>
								<th scope="col">Phase</th>
								{#each data.milestones as m (m.id)}<th scope="col" title="{m.title}{m.targetDate ? `, ${fmtDate(m.targetDate)}` : ''}">M{m.number}</th>{/each}
								<th scope="col">Demo Day</th>
								<th scope="col">Updated</th>
							</tr>
						</thead>
						<tbody>
							{#each data.teams as t (t.id)}
								<tr>
									<td><strong>{t.name}</strong></td>
									<td>{t.mentorNames.join(', ') || '—'}</td>
									<td>{phaseMeta(t.currentPhase).label}</td>
									{#each data.milestones as m (m.id)}<td><MilestoneStatusBadge status={statusOf(t.id, m.id)} short /></td>{/each}
									<td>{READINESS.find((r) => r.key === t.demoDayReadiness)?.label}</td>
									<td class="muted">{timeAgo(t.lastActivityAt, now)}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</Card>
		{:else}
			<EmptyState title="No teams yet" body="Create a team to generate its shared login." />
		{/if}
	</div>
{/if}

<style lang="scss">
	.stack {
		display: grid;
		gap: var(--sp-4);
		> :global(*) {
			min-width: 0;
		}
	}

	.flags {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--sp-3);
		li {
			display: flex;
			gap: var(--sp-3);
			align-items: flex-start;
			padding: var(--sp-3);
			border-radius: var(--r-md);
			background: var(--tint-red);
			:global(svg) {
				color: var(--deep-red);
				flex-shrink: 0;
				margin-top: 3px;
			}
		}
		p {
			font-size: var(--fs-sm);
			margin: 2px 0;
		}
		span {
			font-size: var(--fs-xs);
			color: var(--c-text-muted);
		}
	}
	.flags .signal {
		background: var(--tint-orange);
		:global(svg) {
			color: var(--deep-orange);
		}
	}	.grow {
		flex: 1;
		min-width: 0;
	}
	.scroll {
		overflow-x: auto;
	}
	table {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--fs-sm);
	}
	th,
	td {
		padding: 10px var(--sp-2);
		&:first-child {
			padding-left: var(--sp-5);
		}
		text-align: left;
		white-space: nowrap;
		border-top: 1px solid var(--c-border);
	}
	th {
		font-size: var(--fs-xs);
		color: var(--c-text-muted);
		font-weight: 600;
		background: var(--c-bg);
	}
	.muted {
		color: var(--c-text-muted);
		font-size: var(--fs-sm);
	}
</style>
