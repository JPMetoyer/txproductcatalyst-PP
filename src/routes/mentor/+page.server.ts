import { loadTeamSummaries } from '$lib/server/teams';
import { todayISO } from '$lib/server/repo';

export const load = async ({ locals }) => {
	const today = todayISO();
	const { teams, milestones, reviews = [] } = await loadTeamSummaries(locals.supabase, today);
	const name = (id: string) => teams.find((t) => t.id === id)?.name ?? '';
	const title = (id: string) => milestones.find((m) => m.id === id)?.title ?? '';
	return {
		today,
		teams,
		nextMilestone: milestones.find((m) => m.targetDate >= today) ?? null,
		ready: reviews
			.filter((r) => r.status === 'ready')
			.map((r) => ({ id: r.id, teamId: r.teamId, milestoneId: r.milestoneId, teamName: name(r.teamId), milestone: title(r.milestoneId), readyAt: r.readyAt }))
	};
};
