import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  computeSceneTargets,
  getSectionFromProgress,
  SECTIONS,
} from './choreography';

test('clamp01 clamps out-of-range and non-finite inputs safely', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
});

test('getSectionFromProgress maps scroll progress cleanly across all 6 chapters', () => {
  assert.equal(getSectionFromProgress(0.0).id, 'hero');
  assert.equal(getSectionFromProgress(0.2).id, 'about');
  assert.equal(getSectionFromProgress(0.45).id, 'portfolio');
  assert.equal(getSectionFromProgress(0.65).id, 'services');
  assert.equal(getSectionFromProgress(0.8).id, 'gallery');
  assert.equal(getSectionFromProgress(0.95).id, 'contact');
  assert.equal(getSectionFromProgress(1.0).id, 'contact');
  assert.equal(SECTIONS.length, 6);
});

test('computeSceneTargets transitions from hero X-sculpture to exploded about to converged contact', () => {
  const hero = computeSceneTargets(0);
  assert.equal(hero.sectionId, 'hero');
  assert.ok(hero.sculpturePos.x > 1.5, 'Hero sculpture floats on the right side');
  assert.equal(hero.explodeFactor, 0);
  assert.equal(hero.convergenceWeight, 0);

  const about = computeSceneTargets(0.24);
  assert.equal(about.sectionId, 'about');
  assert.ok(about.explodeFactor > 0.8, 'About section separates sculpture components');
  assert.ok(about.sculpturePos.x < 0, 'About section moves sculpture left');

  const services = computeSceneTargets(0.65, 3, 0);
  assert.equal(services.sectionId, 'services');
  assert.ok(services.servicesClusterWeight > 0.9, 'Services artifacts activate in section 04');

  const gallery = computeSceneTargets(0.82, 0, 2);
  assert.equal(gallery.sectionId, 'gallery');
  assert.ok(gallery.galleryClusterWeight > 0.9, 'Gallery exhibits activate in section 05');

  const contact = computeSceneTargets(1.0);
  assert.equal(contact.sectionId, 'contact');
  assert.equal(contact.explodeFactor, 0);
  assert.equal(contact.convergenceWeight, 1);
  assert.ok(contact.greenLightIntensity > 4, 'Contact stage intensifies green rim lighting');
});
