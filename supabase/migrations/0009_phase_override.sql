-- A team's phase now comes from the GM calendar. `phase_override` is null unless an admin holds a
-- team at a specific phase (e.g. it is behind or pivoting). Admins write it through the existing
-- "admin teams" policy; nobody else can.
alter table public.teams add column if not exists phase_override public.journey_phase;

-- Mentors no longer set phases. (teams.current_phase is no longer read or written by the app.)
drop function if exists public.set_team_phase(uuid, public.journey_phase);
