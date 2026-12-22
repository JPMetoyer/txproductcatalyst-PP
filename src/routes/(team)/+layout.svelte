<script lang="ts">
	import { House, Store, Layers, GraduationCap, Presentation } from '@lucide/svelte';
	import AppShell, { type NavItem } from '$lib/components/layout/AppShell.svelte';

	let { data, children } = $props();

	const challenges: NavItem = { href: '/challenges', label: 'Challenges', icon: Store };
	const teamNav: NavItem[] = [
		{ href: '/home', label: 'Home', icon: House },
		{ href: '/product', label: 'My Product', icon: Layers },
		challenges,
		{
			href: '/academy',
			label: 'PM Academy',
			icon: GraduationCap,
			tabs: [
				{ href: '/academy', label: 'GM lessons' },
				{ href: '/career', label: 'Career Center' }
			]
		},
		{ href: '/demo-day', label: 'Demo Day', icon: Presentation }
	];
	// Signed-out visitors can only open the public marketplace.
	const nav = $derived(data.ctx ? teamNav : [challenges]);
	const sub = $derived(data.ctx ? data.ctx.semester.name : 'Public preview');
</script>

<AppShell {nav} workspaceName={data.ctx?.team.name ?? 'TPC Studio'} workspaceSub={sub} roleLabel={data.ctx ? 'Team workspace' : 'Browsing'} settingsHref={data.ctx ? '/settings' : undefined} signedIn={!!data.ctx}>
	{@render children()}
</AppShell>
