<!-- One workspace section: core fields, the optional ones folded under "More detail", then its logs and tables.
     Used by the team workspace and by the mentor's read-only view. -->
<script lang="ts">
	import FieldInput from './FieldInput.svelte';
	import LogTable from './LogTable.svelte';
	import { sectionFor, type FieldDef } from '$lib/config/product-schema';
	import { workspace } from '$lib/stores/workspace.svelte';
	import type { PhaseKey } from '$lib/types/domain';

	let { phase }: { phase: PhaseKey } = $props();
	const section = $derived(sectionFor(phase));
	const groups = $derived(section.groups.map((g) => ({ title: g.title, fields: g.fields.filter((f) => !f.extra) })).filter((g) => g.fields.length));
	const extras = $derived(section.groups.flatMap((g) => g.fields.filter((f) => f.extra)));

	const filled = $derived(
		extras.filter((f) => {
			const v = workspace.value(f.key);
			return Array.isArray(v) ? v.length > 0 : typeof v === 'string' && v.trim() !== '';
		}).length
	);
	// Never hide something that needs a person: an open mentor comment, a save conflict or a failed save.
	const needsAttention = (f: FieldDef) =>
		workspace.threads(f.key).some((t) => !t.root.resolved) || ['conflict', 'error'].includes(workspace.status[f.key]?.state ?? '');
	const attention = $derived(extras.some(needsAttention));
	let open = $state(false);
	$effect.pre(() => {
		if (attention) open = true;
	});
</script>

{#each groups as group (group.title)}
	<section class="group" aria-label={group.title}>
		<h3>{group.title}</h3>
		<div class="fields">
			{#each group.fields as def (def.key)}<FieldInput {def} readonly={workspace.readonly} />{/each}
		</div>
	</section>
{/each}

{#each section.tables ?? [] as t (t.kind)}
	<div class="group"><LogTable def={t} readonly={workspace.readonly} /></div>
{/each}

{#if extras.length}
	<details class="group" bind:open>
		<summary>More detail <span>{extras.length} optional fields{filled ? `, ${filled} filled in` : ''}</span></summary>
		<div class="fields">
			{#each extras as def (def.key)}<FieldInput {def} readonly={workspace.readonly} />{/each}
		</div>
	</details>
{/if}

<style lang="scss">
	.group {
		@include card;
		padding: var(--sp-5);
		margin-bottom: var(--sp-4);
		h3 {
			font-size: var(--fs-md);
			margin-bottom: var(--sp-4);
		}
	}
	summary {
		cursor: pointer;
		font-weight: 600;
		span {
			margin-left: var(--sp-1);
			font-size: var(--fs-sm);
			font-weight: 400;
			color: var(--c-text-muted);
		}
	}
	details[open] summary {
		margin-bottom: var(--sp-4);
	}
	.fields {
		display: grid;
		gap: var(--sp-5);
		@include up($bp-md) {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
