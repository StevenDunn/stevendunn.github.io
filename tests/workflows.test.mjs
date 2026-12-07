import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');

describe('CI/CD workflow configuration', () => {
  it('defines PR verification workflow running tests, astro check, and build', () => {
    const ciPath = resolve(root, '.github/workflows/ci.yml');
    assert.equal(existsSync(ciPath), true, 'ci.yml should exist');

    const ci = readFileSync(ciPath, 'utf8');
    assert.match(ci, /pull_request:/);
    assert.match(ci, /actions\/checkout@v7/);
    assert.match(ci, /npm test/);
    assert.match(ci, /npx astro check/);
    assert.match(ci, /npm run build/);
  });

  it('defines GitHub Pages deployment workflow using required action versions', () => {
    const deployPath = resolve(root, '.github/workflows/deploy.yml');
    assert.equal(existsSync(deployPath), true, 'deploy.yml should exist');

    const deploy = readFileSync(deployPath, 'utf8');
    assert.match(deploy, /branches:\s*\[main\]/);
    assert.match(deploy, /actions\/checkout@v7/);
    assert.match(deploy, /withastro\/action@v6/);
    assert.match(deploy, /actions\/deploy-pages@v5/);
  });

  it('removes legacy Jekyll config and includes Astro gitignore entries', () => {
    assert.equal(existsSync(resolve(root, '_config.yml')), false, 'legacy _config.yml should be removed');

    const gitignore = readFileSync(resolve(root, '.gitignore'), 'utf8');
    assert.match(gitignore, /^dist\/$/m);
    assert.match(gitignore, /^\.astro\/$/m);
    assert.match(gitignore, /^node_modules\/$/m);
  });
});
