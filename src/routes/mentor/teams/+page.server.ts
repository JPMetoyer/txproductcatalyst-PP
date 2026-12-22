import { redirect } from '@sveltejs/kit';

// Folded into the mentor home page. Kept so old links and bookmarks still work.
export const load = () => redirect(308, '/mentor');
