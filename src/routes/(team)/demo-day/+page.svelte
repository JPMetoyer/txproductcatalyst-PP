<script lang="ts">
	import { enhance } from '$app/forms';
	import { ExternalLink } from '@lucide/svelte';
	import PageHeader from '$lib/components/ui/PageHeader.svelte';
	import Card from '$lib/components/ui/Card.svelte';
	import { READINESS, rubricTotal } from '$lib/config/demo-day';
	import { toast } from '$lib/stores/toast.svelte';
	import { fmtDate, relativeDays } from '$lib/utils/format';

	let { data, form } = $props();
	const s = $derived(data.settings);
	// svelte-ignore state_referenced_locally (local copy for instant checkbox feedback)
	let checked = $state<string[]>([...data.checked]);
	const readOnly = $derived(data.ctx?.semester.status === 'archived');
	let checklistForm: HTMLFormElement | undefined = $state();

	$effect(() => {
		if (!form) return;
		if ('error' in form && form.error) toast(form.error, 'error');
		else if ('ok' in form && form.ok) toast(form.ok, 'success');
	});
</script>

<svelte:head><title>Demo Day · TPC Studio</title></svelte:head>

<PageHeader
	title="Demo Day"
	subtitle={[s.date ? `${fmtDate(s.date)} (${relativeDays(data.today, s.date)})` : 'Date to be announced', s.time, s.location].filter(Boolean).join(' · ')}
/>

<div class="stack">
	<Card title="Get ready">
		<form method="POST" action="?/readiness" use:enhance={() => async ({ update }) => update({ reset: false })}>
			<div class="readiness" role="radiogroup" aria-label="Demo Day readiness, visible to your mentor and Academics">
				{#each READINESS as r (r.key)}
					<label class={r.key} class:on={data.readiness === r.key}>
						<input type="radio" name="readiness" value={r.key} checked={data.readiness === r.key} disabled={readOnly} onchange={(e) => e.currentTarget.form?.requestSubmit()} />
						{r.label}
					</label>
				{/each}
			</div>
		</form>
		{#if s.checklist.length}
			<form method="POST" action="?/checklist" bind:this={checklistForm} use:enhance={() => async ({ update }) => update({ reset: false, invalidateAll: false })}>
				<ul class="checklist">
					{#each s.checklist as item (item)}
						<li>
							<label>
								<input type="checkbox" name="item" value={item} bind:group={checked} disabled={readOnly} onchange={() => checklistForm?.requestSubmit()} />
								<span>{item}</span>
							</label>
						</li>
					{/each}
				</ul>
			</form>
		{/if}
		<p class="links">
			{#if data.presentationUrl}<a href={data.presentationUrl} target="_blank" rel="noopener noreferrer">Your slides <ExternalLink size={12} aria-hidden="true" /></a>{/if}
			{#if data.prototypeUrl}<a href={data.prototypeUrl} target="_blank" rel="noopener noreferrer">Your prototype <ExternalLink size={12} aria-hidden="true" /></a>{/if}
			<a href="/product/showcase">{data.presentationUrl && data.prototypeUrl ? 'Edit in Showcase' : 'Add your slides and prototype in Showcase'}</a>
		</p>
	</Card>

	{#if s.instructions}
		<details open={!s.date || s.date >= data.today}>
			<summary>What to expect</summary>
			<p class="instructions">{s.instructions}</p>
		</details>
	{/if}

	<details>
		<summary>Judging rubric <span>{rubricTotal(s.rubric)} points</span></summary>
		<table>
			<tbody>
				{#each s.rubric as row (row.label)}
					<tr>
						<td>{row.label}{#if row.description}<span class="desc">{row.description}</span>{/if}</td>
						<td class="pts">{row.points}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</details>

	{#if s.judgeQuestions.length}
		<details>
			<summary>Practice judge questions <span>{s.judgeQuestions.length}</span></summary>
			<ul>{#each s.judgeQuestions as q}<li>{q}</li>{/each}</ul>
		</details>
	{/if}

	{#if s.resources.length}
		<details>
			<summary>Presentation resources <span>{s.resources.length}</span></summary>
			<ul>{#each s.resources as r}<li><a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a></li>{/each}</ul>
		</details>
	{/if}
</div>

<style lang="scss">
	.stack {
		display: grid;
		gap: var(--sp-3);
		max-width: 760px;
	}
	details {
		@include card;
		padding: var(--sp-4) var(--sp-5);
		font-size: var(--fs-sm);
		&[open] summary {
			margin-bottom: var(--sp-3);
		}
		ul {
			margin: 0;
			padding-left: 1.2em;
			display: grid;
			gap: 6px;
		}
	}
	summary {
		cursor: pointer;
		font-size: var(--fs-base, 1rem);
		font-weight: 600;
		span {
			margin-left: var(--sp-1);
			font-size: var(--fs-sm);
			font-weight: 400;
			color: var(--c-text-muted);
		}
	}
	.instructions {
		white-space: pre-wrap;
	}
	.readiness {
		margin-bottom: var(--sp-4);
		display: flex;
		flex-wrap: wrap;
		gap: var(--sp-2);
		label {
			display: inline-flex;
			align-items: center;
			padding: 8px 16px;
			border-radius: 999px;
			border: 1px solid var(--c-border-strong);
			font-weight: 600;
			font-size: var(--fs-sm);
			cursor: pointer;
			input {
				position: absolute;
				opacity: 0;
				pointer-events: none;
			}
			&:focus-within {
				@include focus-ring;
			}
			&.on.not-started {
				background: var(--c-surface-2);
			}
			&.on.in-progress {
				background: var(--tint-orange);
				border-color: var(--tpc-orange);
				color: var(--deep-orange);
			}
			&.on.ready {
				background: var(--tint-green);
				border-color: #3fae6e;
				color: var(--deep-green);
			}
		}
	}
	.checklist {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--sp-2);
		label {
			display: flex;
			gap: var(--sp-2);
			align-items: flex-start;
			font-size: var(--fs-sm);
			cursor: pointer;
		}
		input {
			width: 16px;
			height: 16px;
			margin-top: 2px;
			accent-color: var(--tpc-ink);
		}
		input:checked + span {
			text-decoration: line-through;
			color: var(--c-text-muted);
		}
	}
	table {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--fs-sm);
		td {
			padding: 8px 0;
			border-top: 1px solid var(--c-border);
		}
		tr:first-child td {
			border-top: 0;
		}
	}
	.pts {
		text-align: right;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}
	.desc {
		display: block;
		font-size: var(--fs-xs);
		color: var(--c-text-muted);
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--sp-2) var(--sp-4);
		margin-top: var(--sp-4);
		font-size: var(--fs-sm);
		font-weight: 600;
	}
</style>
