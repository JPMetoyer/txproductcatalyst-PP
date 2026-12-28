<!-- Placeholder mascot. Replace with official TPC capybara art (see docs/PLAN.md Q8). -->
<!-- Side profile on purpose: the long, blunt muzzle and small, far-back ears are what read as "capybara". -->
<script lang="ts">
	let { size = 96, mood = 'happy' }: { size?: number; mood?: 'happy' | 'party' | 'think' } = $props();
</script>

<svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" class="capy">
	<!-- far legs -->
	<path d="M61 88 h11 v17 q0 4 -4 4 h-8 q-4 0 -4 -3 q0 -3 5 -4 Z M85 88 h11 v17 q0 4 -4 4 h-8 q-4 0 -4 -3 q0 -3 5 -4 Z" fill="#7d5636" />
	<!-- body and near legs: one heavy barrel on short legs, no tail -->
	<path d="M44 60 C54 45 88 42 102 54 C114 64 117 82 111 95 L110 107 q0 4 -4 4 h-11 q-4 0 -4 -3 q0 -3 5 -4 L94 99 C84 102 72 102 62 100 L61 107 q0 4 -4 4 h-10 q-4 0 -4 -3 q0 -3 5 -4 L48 97 C41 88 40 72 44 60 Z" fill="#a9774a" />
	<!-- ear, then head -->
	<path d="M59 37 C57 28 64 23 69 27 C73 31 71 39 66 42 Z" fill="#7d5636" />
	<path d="M66 38 C58 32 48 32 40 35 L17 41 C9 43 6 48 6 55 L7 66 C8 73 13 76 20 76 L46 78 C60 80 72 72 74 60 C75 50 73 43 66 38 Z" fill="#bd8a5a" />
	<!-- blunt nose end, nostril, mouth -->
	<path d="M17 41 C9 43 6 48 6 55 L7 66 C8 71 11 74 15 75 C21 68 23 50 17 41 Z" fill="#7d5636" />
	<ellipse cx="11.5" cy="51" rx="1.8" ry="2.6" fill="#3d2716" />
	<path d="M15 68 Q24 70 31 66" stroke="#5b3d26" stroke-width="2.4" stroke-linecap="round" fill="none" />
	{#if mood === 'think'}
		<path d="M41 46 h9" stroke="var(--tpc-ink)" stroke-width="3" stroke-linecap="round" />
		<circle cx="88" cy="28" r="4" fill="var(--tpc-lavender)" />
		<circle cx="100" cy="15" r="6" fill="var(--tpc-lavender)" />
	{:else}
		<circle cx="45" cy="46" r="3.4" fill="var(--tpc-ink)" />
		<circle cx="44" cy="45" r="1" fill="#fff" />
	{/if}
	<circle cx="52" cy="60" r="5" fill="var(--tpc-pink)" opacity="0.4" />
	{#if mood === 'party'}
		<path d="M41 35 L48 9 L59 34 Q50 30 41 35 Z" fill="var(--tpc-pink)" />
		<circle cx="48" cy="9" r="3.5" fill="var(--tpc-orange)" />
	{:else}
		<circle cx="50" cy="26" r="7.5" fill="var(--tpc-orange)" />
		<path d="M50 19 q4 -5 8 -3 q-3 5 -8 3 Z" fill="#5f9a5a" />
	{/if}
</svg>

<style>
	.capy {
		flex-shrink: 0;
	}
</style>
