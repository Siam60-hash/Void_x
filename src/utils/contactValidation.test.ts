import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCommissionBrief } from './contactValidation';

test('validateCommissionBrief rejects empty or invalid inputs with clear field errors', () => {
  const empty = validateCommissionBrief({
    name: '',
    email: 'not-an-email',
    discipline: '',
    brief: 'too short',
  });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.discipline);
  assert.ok(empty.errors.brief);
});

test('validateCommissionBrief accepts valid commission inquiry payloads', () => {
  const valid = validateCommissionBrief({
    name: 'Elena Vance',
    email: 'elena@atelier-nord.ch',
    discipline: 'Branding',
    brief: 'Looking for a complete 3D kinetic identity and exhibition monograph for Q3.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
