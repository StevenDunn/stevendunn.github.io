import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { isActivePath, normalizePath, withBase } from '../src/utils/paths.ts';

describe('withBase', () => {
  it('joins paths cleanly against root base "/"', () => {
    assert.equal(withBase('', '/'), '/');
    assert.equal(withBase('/', '/'), '/');
    assert.equal(withBase('about/', '/'), '/about/');
    assert.equal(withBase('/about/', '/'), '/about/');
    assert.equal(withBase('/resume.pdf', '/'), '/resume.pdf');
  });

  it('joins paths cleanly against a project subpath base', () => {
    assert.equal(withBase('/', '/github_blog/'), '/github_blog/');
    assert.equal(withBase('/about/', '/github_blog'), '/github_blog/about/');
    assert.equal(withBase('resume.pdf', '/github_blog/'), '/github_blog/resume.pdf');
  });

  it('leaves external URLs, mailto links, and hash fragments unchanged', () => {
    assert.equal(withBase('https://github.com/StevenDunn', '/github_blog/'), 'https://github.com/StevenDunn');
    assert.equal(withBase('mailto:hello@example.com', '/github_blog/'), 'mailto:hello@example.com');
    assert.equal(withBase('#section', '/github_blog/'), '#section');
  });
});

describe('normalizePath', () => {
  it('normalizes trailing slashes and base prefixes', () => {
    assert.equal(normalizePath('/', '/'), '/');
    assert.equal(normalizePath('/about/', '/'), '/about');
    assert.equal(normalizePath('/github_blog/', '/github_blog/'), '/');
    assert.equal(normalizePath('/github_blog/resume/', '/github_blog/'), '/resume');
  });
});

describe('isActivePath', () => {
  it('marks Blog ("/") active for home, posts, and tags', () => {
    assert.equal(isActivePath('/', '/', '/'), true);
    assert.equal(isActivePath('/blog/hello-world/', '/', '/'), true);
    assert.equal(isActivePath('/tags/devops/', '/', '/'), true);
    assert.equal(isActivePath('/about/', '/', '/'), false);
  });

  it('marks section pages active under both root and subpath bases', () => {
    assert.equal(isActivePath('/about/', '/about/', '/'), true);
    assert.equal(isActivePath('/github_blog/contact/', '/contact/', '/github_blog/'), true);
    assert.equal(isActivePath('/github_blog/resume/', '/about/', '/github_blog/'), false);
  });
});
