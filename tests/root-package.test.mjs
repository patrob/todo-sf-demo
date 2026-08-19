import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const manifestPath = fileURLToPath(new URL('../package.json', import.meta.url));
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

test('the workspace root is private', () => {
  assert.equal(manifest.private, true);
});

test('the workspace root declares the apps and packages globs', () => {
  assert.ok(Array.isArray(manifest.workspaces), 'workspaces must be an array');
  assert.ok(manifest.workspaces.includes('apps/*'));
  assert.ok(manifest.workspaces.includes('packages/*'));
});

test('the workspace root carries the fields npm requires', () => {
  assert.equal(typeof manifest.name, 'string');
  assert.ok(manifest.name.length > 0);
  assert.equal(typeof manifest.version, 'string');
  assert.ok(manifest.version.length > 0);
});
