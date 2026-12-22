<script lang="ts">
	import { House, GraduationCap } from '@lucide/svelte';
	import AppShell, { type NavItem } from '$lib/components/layout/AppShell.svelte';

	let { data, children } = $props();
	const nav: NavItem[] = [
		{ href: '/mentor', label: 'My Teams', icon: House },
		{ href: '/mentor/academy', label: 'PM Academy', icon: GraduationCap }
	];
</script>

<AppShell {nav} workspaceName={data.displayName} workspaceSub="Mentor · {data.semesterName}" roleLabel="Mentor">
	{@render children()}
</AppShell>
