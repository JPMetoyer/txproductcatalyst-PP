<script lang="ts">
	import { ArrowRight, MessageSquare } from '@lucide/svelte';
	import Card from '$lib/components/ui/Card.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Capybara from '$lib/components/ui/Capybara.svelte';
	import JourneyStrip from '$lib/components/product/JourneyStrip.svelte';
	import TaskList from '$lib/components/product/TaskList.svelte';
	import { JOURNEY, phaseMeta } from '$lib/config/phases';
	import { fmtDate, relativeDays, timeAgo } from '$lib/utils/format';

	let { data } = $props();
	const ctx = $derived(data.ctx!);
	const team = $derived(ctx.team);
	const challenge = $derived(ctx.challenge);
	const today = $derived(data.today);
	const lesson = $derived(data.lesson);
	// Once every milestone is reviewed there is nothing left to prepare for.
	const milestone = $derived(data.review?.status === 'reviewed' ? null : data.milestone);
	const feedback = $derived(data.feedback);
	const announcement = $derived(data.announcement);
	const mentorNames = $derived(ctx.mentors.map((m) => m.name).join(', '));
	const phase = $derived(phaseMeta(team.currentPhase));
	// Journey markers are informational: phases up to the current one show as started.
	const started = $derived(JOURNEY.slice(0, JOURNEY.indexOf(team.currentPhase) + 1));
</script>

<svelte:head><title>Home · {team.name} · TPC Studio</title></svelte:head>

<section class="hero">
	<div class="hero-top">
		<div class="hero-text">
			<h1>{team.name}</h1>
			<p>
				{#if challenge}Your challenge is <a href="/challenges/{challenge.id}">{challenge.title}</a>.{:else}<a href="/challenges">Browse the challenges</a> to see what you could work on.{/if}
			</p>
			<Button variant="primary" href="/product/{team.currentPhase}" iconRight={ArrowRight}>Continue in {phase.label}</Button>
		</div>
		<div class="hero-capy"><Capybara size={96} /></div>
	</div>
	<JourneyStrip current={team.currentPhase} {started} linkBase="/product" />
</section>

{#if announcement}
	<div class="announce" role="note">
		<strong>{announcement.title}</strong>
		<span>{announcement.body}</span>
	</div>
{/if}

<div class="grid">
	<Card title="Team tasks" id="tasks">
		<TaskList tasks={data.tasks} roster={ctx.roster} teamId={team.id} {today} />
	</Card>

	<div class="col">
		{#if milestone || lesson}
			<Card title="Coming up" id="next">
				<ul class="next">
					{#if lesson}
						<li>
							<a href="/academy/{lesson.id}">GM{lesson.gmNumber}: {lesson.title}</a>
							<span>{fmtDate(lesson.scheduledDate!)} · {relativeDays(today, lesson.scheduledDate!)}</span>
						</li>
					{/if}
					{#if milestone}
						<li>
							<a href="/product/{milestone.relatedPhases[0] ?? team.currentPhase}">{milestone.title}{mentorNames ? ` with ${mentorNames}` : ''}</a>
							<span>{milestone.targetDate ? `${fmtDate(milestone.targetDate)} · ${relativeDays(today, milestone.targetDate)}` : 'Date to be announced'}{data.review?.status === 'follow-up' ? ' · follow-up needed' : ''}</span>
						</li>
					{/if}
				</ul>
			</Card>
		{/if}

		<Card title="Mentor feedback" id="feedback">
			{#if feedback}
				<blockquote>
					{#if feedback.body}<p>{feedback.body}</p>{/if}
					{#if feedback.nextSteps}<p class="steps"><strong>Next:</strong> {feedback.nextSteps}</p>{/if}
					<footer>
						<MessageSquare size={14} aria-hidden="true" />
						{feedback.mentorName} · {timeAgo(feedback.at, new Date().toISOString())}
						{#if feedback.milestoneTitle}· <a href="/product/{feedback.phase}">{feedback.milestoneTitle}</a>{/if}
					</footer>
				</blockquote>
			{:else}
				<p class="muted">Your mentor's notes will show up here.</p>
			{/if}
		</Card>
	</div>
</div>

<style lang="scss">
	.hero {
		padding: var(--sp-5);
		margin-bottom: var(--sp-4);
		border-radius: var(--r-xl);
		overflow: hidden;
		background:
			radial-gradient(120% 140% at 100% 0%, rgba(255, 103, 202, 0.18), transparent 55%),
			radial-gradient(100% 120% at 0% 100%, rgba(132, 179, 255, 0.25), transparent 60%),
			var(--c-surface);
		border: 1px solid var(--c-border);
		@include up($bp-md) {
			padding: var(--sp-6);
		}
	}
	.hero-top {
		display: flex;
		align-items: center;
		gap: var(--sp-5);
		margin-bottom: var(--sp-5);
	}
	.hero-text {
		flex: 1;
		min-width: 0;
	}
	h1 {
		font-size: var(--fs-xl);
		margin-bottom: var(--sp-1);
		@include up($bp-md) {
			font-size: var(--fs-2xl);
		}
	}
	.hero p {
		margin-bottom: var(--sp-4);
		color: var(--c-text-muted);
		max-width: 60ch;
		a {
			color: var(--c-text);
			font-weight: 600;
		}
	}
	.hero-capy {
		@include down($bp-sm) {
			display: none;
		}
	}
	.announce {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--sp-2);
		padding: var(--sp-3) var(--sp-4);
		margin-bottom: var(--sp-4);
		border-radius: var(--r-md);
		background: var(--c-surface);
		border: 1px solid var(--c-border);
		font-size: var(--fs-sm);
		span {
			color: var(--c-text-muted);
		}
	}
	.grid {
		display: grid;
		gap: var(--sp-4);
		margin-top: var(--sp-4);
		@include up($bp-lg) {
			grid-template-columns: 1.35fr 1fr;
		}
	}
	.col {
		display: flex;
		flex-direction: column;
		gap: var(--sp-4);
		min-width: 0;
	}
	blockquote {
		margin: 0;
		padding-left: var(--sp-3);
		border-left: 3px solid var(--tpc-lavender);
		p {
			font-size: var(--fs-sm);
		}
		p {
			white-space: pre-wrap;
		}
		.steps {
			margin-top: var(--sp-2);
		}
		footer {
			display: flex;
			align-items: center;
			flex-wrap: wrap;
			gap: 6px;
			margin-top: var(--sp-2);
			font-size: var(--fs-xs);
			color: var(--c-text-muted);
		}
	}
	.next {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--sp-4);
		a {
			font-weight: 600;
			text-decoration: none;
			&:hover {
				text-decoration: underline;
			}
		}
		span {
			display: block;
			font-size: var(--fs-sm);
			color: var(--c-text-muted);
		}
	}
	.muted {
		font-size: var(--fs-sm);
		color: var(--c-text-muted);
	}
</style>
