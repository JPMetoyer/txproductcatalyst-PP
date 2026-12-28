import { describe, expect, it } from 'vitest';
import { PRODUCT_SCHEMA } from './product-schema';

describe('product schema', () => {
	const fields = PRODUCT_SCHEMA.flatMap((s) => s.groups.flatMap((g) => g.fields));

	it('has unique field keys', () => {
		expect(new Set(fields.map((f) => f.key)).size).toBe(fields.length);
	});
	it('opens every section with a short set of core fields', () => {
		for (const s of PRODUCT_SCHEMA) {
			const core = s.groups.flatMap((g) => g.fields).filter((f) => !f.extra);
			expect(core.length, s.phase).toBeGreaterThan(2);
			expect(core.length, s.phase).toBeLessThanOrEqual(8);
		}
	});
});
