import { describe, expect, it } from 'vitest';
import { profile } from './profile';
import { hasCases, hasCv, hasLearning } from './visibility';

describe('hasCases', () => {
	it('es false sin casos', () => expect(hasCases({ ...profile, cases: [] })).toBe(false));
	it('es true con casos', () =>
		expect(
			hasCases({
				...profile,
				cases: [{ title: 't', problem: 'p', solution: 's', result: 'r', tech: [] }]
			})
		).toBe(true));
});

describe('hasCv', () => {
	it('es false si undefined', () => expect(hasCv({ ...profile, cvUrl: undefined })).toBe(false));
	it('es false si vacío', () => expect(hasCv({ ...profile, cvUrl: '' })).toBe(false));
	it('es false si solo espacios', () => expect(hasCv({ ...profile, cvUrl: '  ' })).toBe(false));
	it('es true con url', () => expect(hasCv({ ...profile, cvUrl: '/cv.pdf' })).toBe(true));
});

describe('hasLearning', () => {
	it('es false si undefined', () =>
		expect(hasLearning({ ...profile, learning: undefined })).toBe(false));
	it('es false si vacío', () => expect(hasLearning({ ...profile, learning: [] })).toBe(false));
	it('es true con datos', () => expect(hasLearning(profile)).toBe(true));
});

describe('profile', () => {
	it('no menciona ABAP en skills', () => {
		expect(JSON.stringify(profile.skills)).not.toMatch(/abap/i);
	});
});
