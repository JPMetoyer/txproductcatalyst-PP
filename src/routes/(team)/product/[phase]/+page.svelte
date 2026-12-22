<script lang="ts">
	import { ArrowLeft, ArrowRight } from '@lucide/svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import MilestoneStatusBadge from '$lib/components/ui/MilestoneStatusBadge.svelte';
	import SectionFields from '$lib/components/product/SectionFields.svelte';
	import { PHASES, phaseMeta } from '$lib/config/phases';
	import { sectionFor } from '$lib/config/product-schema';
	import { workspace } from '$lib/stores/workspace.svelte';
	import { toast } from '$lib/stores/toast.svelte';
	import { fmtDate } from '$lib/utils/format';
	import type { MilestoneStatus, PhaseKey } from '$lib/types/domain';

	let { data } = $props();
	const phase = $derived(data.phase);
	const meta = $derived(phaseMeta(phase));
	const section = $derived(sectionFor(phase));
	const lesson = $derived(data.lessons.find((l) => l.relatedPhase === phase));
	const milestone = $derived(data.milestones.find((m) => (m.relatedPhases as string[]).includes(phase)));

	let readiness = $state<Record<string, MilestoneStatus>>({});
	const status = $derived<MilestoneStatus>(
		milestone ? (readiness[milestone.id] ?? data.reviews.find((r) => r.milestoneId === milestone.id)?.status ?? 'upcoming') : 'upcoming'
	);
	let marking = $state(false);

	const TOOLS: Partial<Record<PhaseKey, { href: string; label: string }>> = {
		monetize: { href: '/product/tools/business-model', label: 'Business model calculator' },
		scope: { href: '/product/tools/feasibility', label: 'Feasibility check' }
	};
	const tool = $derived(TOOLS[phase]);
	const idx = $derived(PHASES.findIndex((p) => p.key === phase));
	const prev = $derived(PHASES[idx - 1]);
	const next = $derived(PHASES[idx + 1]);

	async function markReady() {
		if (!milestone) return;
		marking = true;
		const res = await fetch('/api/milestones/ready', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ milestoneId: milestone.id }) });
		marking = false;
		if (!res.ok) return toast((await res.json().catch(() => null))?.message ?? 'Could not mark ready', 'error');
		readiness[milestone.id] = 'ready';
		toast(`Marked ready for ${milestone.title}. It now shows on your mentor's dashboard.`, 'success');
	}
</script>

<svelte:head><title>{meta.label} · My Product · TPC Studio</title></svelte:head>

<div class="intro">
	<h2>{meta.label}</h2>
	<p>{section.intro}</p>
</div>

{#if lesson || tool || milestone}
	<div class="bar">
		{#if lesson}<a href="/academy/{lesson.id}">GM{lesson.gmNumber} lesson</a>{/if}
		{#if tool}<a href={tool.href}>{tool.label}</a>{/if}
		{#if milestone}
			<div class="milestone">
				<span>{milestone.title}{milestone.targetDate ? `, ${fmtDate(milestone.targetDate)}` : ''}</span>
				{#if !workspace.readonly && (status === 'upcoming' || status === 'follow-up')}
					<Button size="sm" onclick={markReady} disabled={marking}>Mark ready for review</Button>
				{:else}
					<MilestoneStatusBadge {status} />
				{/if}
			</div>
		{/if}
	</div>
{/if}

{#key phase}<SectionFields {phase} />{/key}

<nav class="pager" aria-label="Section navigation">
	{#if prev}<Button href="/product/{prev.key}" icon={ArrowLeft} variant="ghost">{prev.label}</Button>{:else}<span></span>{/if}
	{#if next}<Button href="/product/{next.key}" iconRight={ArrowRight}>{next.label}</Button>{:else}<Button href="/product/decisions" iconRight={ArrowRight}>Decision log</Button>{/if}
</nav>

<style lang="scss">
	.intro {
		margin-bottom: var(--sp-4);
		h2 {
			font-size: var(--fs-lg);
		}
		p {
			color: var(--c-text-muted);
			max-width: 64ch;
		}
	}
	.bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--sp-2) var(--sp-4);
		min-height: 32px;
		margin-bottom: var(--sp-4);
		font-size: var(--fs-sm);
		a {
			font-weight: 600;
		}
	}
	.milestone {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--sp-2);
		color: var(--c-text-muted);
		@include up($bp-md) {
			margin-left: auto;
		}
	}
	.pager {
		display: flex;
		justify-content: space-between;
		margin-top: var(--sp-5);
	}
</style>
