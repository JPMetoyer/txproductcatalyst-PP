<script lang="ts">
	import { LayoutDashboard, Users, Store, BookOpen, CalendarCog } from '@lucide/svelte';
	import AppShell, { type NavItem } from '$lib/components/layout/AppShell.svelte';

	let { data, children } = $props();
	const nav: NavItem[] = [
		{ href: '/admin', label: 'Overview', icon: LayoutDashboard },
		{
			href: '/admin/teams',
			label: 'Teams & mentors',
			icon: Users,
			tabs: [
				{ href: '/admin/teams', label: 'Teams' },
				{ href: '/admin/mentors', label: 'Mentors' }
			]
		},
		{ href: '/admin/challenges', label: 'Challenges', icon: Store },
		{
			href: '/admin/curriculum',
			label: 'Curriculum',
			icon: BookOpen,
			tabs: [
				{ href: '/admin/curriculum', label: 'GMs' },
				{ href: '/admin/milestones', label: 'Milestones' },
				{ href: '/admin/career', label: 'Career Center' }
			]
		},
		{
			href: '/admin/semester',
			label: 'Semester',
			icon: CalendarCog,
			tabs: [
				{ href: '/admin/semester', label: 'Settings' },
				{ href: '/admin/demo-day', label: 'Demo Day' }
			]
		}
	];
</script>

<AppShell {nav} workspaceName="Academics Committee" workspaceSub={data.semesterName} roleLabel="Admin">
	{@render children()}
</AppShell>
