<script lang="ts">
	import { enhance } from '$app/forms';
	import { invalidateAll } from '$app/navigation';
	import PageHeader from '$lib/components/ui/PageHeader.svelte';
	import Card from '$lib/components/ui/Card.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Avatar from '$lib/components/ui/Avatar.svelte';
	import { toast } from '$lib/stores/toast.svelte';

	let { data, form } = $props();
	const ctx = $derived(data.ctx!);
	let busy = $state(false);

	$effect(() => {
		if (!form) return;
		if ('error' in form && form.error) toast(form.error, 'error', 6000);
		else if ('ok' in form && form.ok) toast(form.ok, 'success');
	});
</script>

<svelte:head><title>Settings · TPC Studio</title></svelte:head>
<PageHeader title="Team settings" />

<div class="grid">
	<Card title="Team name">
		<form
			method="POST"
			action="?/renameTeam"
			use:enhance={() => {
				busy = true;
				return async ({ update }) => {
					await update({ reset: false });
					await invalidateAll();
					busy = false;
				};
			}}
		>
			<label for="team-name" class="sr-only">Team name</label>
			<input id="team-name" name="name" value={ctx.team.name} required minlength="2" maxlength="80" />
			<Button variant="primary" type="submit" disabled={busy}>Save</Button>
		</form>
	</Card>

	<Card title="Roster">
		<ul class="people">
			{#each ctx.roster as m (m.id)}<li><Avatar name={m.name} size={26} /> {m.name}</li>{:else}<li class="muted">No roster yet.</li>{/each}
		</ul>
		<p class="muted">Ask Academics to change the roster.</p>
	</Card>

</div>
<p class="muted">Your whole team shares this login, and your mentor can see what you write. To change the password, ask your Academics contact.</p>

<style lang="scss">
	.grid {
		display: grid;
		gap: var(--sp-4);
		@include up($bp-md) {
			grid-template-columns: 1fr 1fr;
		}
	}
	form {
		display: flex;
		gap: var(--sp-2);
		input {
			flex: 1;
			min-width: 0;
			padding: 8px 10px;
			border: 1px solid var(--c-border-strong);
			border-radius: var(--r-md);
			&:focus {
				@include focus-ring;
				outline-offset: 0;
			}
		}
	}
	.muted {
		margin-top: var(--sp-2);
		font-size: var(--fs-xs);
		color: var(--c-text-muted);
	}
	.people {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--sp-2);
		li {
			display: flex;
			align-items: center;
			gap: var(--sp-2);
			font-size: var(--fs-sm);
		}
	}
</style>
