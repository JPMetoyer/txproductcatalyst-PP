import { error } from '@sveltejs/kit';
import { loadAnnouncements, loadLatestFeedback, loadLessons, loadMilestones, loadReviews, loadTasks } from '$lib/server/repo';

export const load = async ({ locals, parent }) => {
	const { ctx, today } = await parent();
	if (!ctx) error(404, 'No team workspace found for this account. Ask your Academics Committee contact.');
	const db = locals.supabase;
	const [tasks, lessons, milestones, reviews, feedback, announcements] = await Promise.all([
		loadTasks(db, ctx.team.id),
		loadLessons(db, ctx.semester.id),
		loadMilestones(db, ctx.semester.id),
		loadReviews(db, ctx.team.id),
		loadLatestFeedback(db, ctx.team.id),
		loadAnnouncements(db, ctx.semester.id)
	]);
	// Next milestone = the first one this team hasn't been reviewed on yet (dates are a guide, not a gate).
	const done = new Set(reviews.filter((r) => r.status === 'reviewed').map((r) => r.milestoneId));
	const milestone = milestones.find((m) => !done.has(m.id)) ?? milestones.at(-1) ?? null;
	return {
		tasks,
		lesson: lessons.find((l) => l.scheduledDate != null && l.scheduledDate >= today) ?? null,
		milestone,
		review: milestone ? (reviews.find((r) => r.milestoneId === milestone.id) ?? null) : null,
		feedback,
		announcement: announcements[0] ?? null
	};
};
