import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..', '..');
const distDir = resolve(root, 'dist');

function collectHtmlFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...collectHtmlFiles(full));
    } else if (entry.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

describe('Built site shell and internal links', () => {
  it('generates all core pages and sitemap', () => {
    const requiredFiles = [
      'index.html',
      'about/index.html',
      'resume/index.html',
      'contact/index.html',
      'sitemap-index.xml',
    ];

    for (const rel of requiredFiles) {
      assert.equal(
        existsSync(join(distDir, rel)),
        true,
        `Expected built file dist/${rel} to exist`,
      );
    }
  });

  it('renders semantic landmarks, FOWT script, OpenGraph tags, and valid internal links on every HTML page', () => {
    const htmlFiles = collectHtmlFiles(distDir);
    assert.ok(htmlFiles.length >= 4, 'Expected at least 4 built HTML pages');

    const hrefRegex = /href="([^"]+)"/g;

    for (const file of htmlFiles) {
      const html = readFileSync(file, 'utf8');

      assert.match(html, /<header\b/, `${file} missing <header>`);
      assert.match(html, /<nav\b/, `${file} missing <nav>`);
      assert.match(html, /<main\b/, `${file} missing <main>`);
      assert.match(html, /<footer\b/, `${file} missing <footer>`);
      assert.match(html, /property="og:title"/, `${file} missing og:title`);
      assert.match(html, /rel="canonical"/, `${file} missing canonical link`);
      assert.match(html, /prefers-color-scheme: dark/, `${file} missing FOWT theme script`);
      assert.match(html, /id="theme-toggle"/, `${file} missing theme toggle button`);

      for (const match of html.matchAll(hrefRegex)) {
        const href = match[1];
        if (
          href.startsWith('http://') ||
          href.startsWith('https://') ||
          href.startsWith('mailto:') ||
          href.startsWith('#')
        ) {
          continue;
        }

        const cleanPath = href.split('#')[0].split('?')[0];
        if (!cleanPath || cleanPath === '/') {
          assert.equal(existsSync(join(distDir, 'index.html')), true);
          continue;
        }

        const stripped = cleanPath.replace(/^\/+/, '');
        const directPath = join(distDir, stripped);
        const indexPath = join(distDir, stripped, 'index.html');
        assert.equal(
          existsSync(directPath) || existsSync(indexPath),
          true,
          `Broken internal link "${href}" in ${file}`,
        );
      }
    }
  });

  it('renders a static, form-free contact page with GitHub, LinkedIn, and Email links', () => {
    const contactHtml = readFileSync(join(distDir, 'contact/index.html'), 'utf8');
    assert.doesNotMatch(contactHtml, /<form\b/i, 'Contact page must not include a form');
    assert.match(contactHtml, /class="contact-list"/);
    assert.match(contactHtml, /https:\/\/github\.com\/StevenDunn/);
    assert.match(contactHtml, /https:\/\/www\.linkedin\.com\/in\/stevendunn/);
    assert.match(contactHtml, /mailto:/);
  });

  it('renders the about page with background, technical focus, current projects, and internal links', () => {
    const aboutHtml = readFileSync(join(distDir, 'about/index.html'), 'utf8');
    assert.match(aboutHtml, /<h1[^>]*>About<\/h1>/);
    assert.match(aboutHtml, /<h2[^>]*>Technical Focus<\/h2>/);
    assert.match(aboutHtml, /<h2[^>]*>Current Projects<\/h2>/);
    assert.match(aboutHtml, /href="\/resume\/"/);
    assert.match(aboutHtml, /href="\/contact\/"/);
  });

  it('renders a print-friendly resume page with a working /resume.pdf download link', () => {
    const resumeHtml = readFileSync(join(distDir, 'resume/index.html'), 'utf8');
    assert.match(resumeHtml, /<h1[^>]*>Resume<\/h1>/);
    assert.match(resumeHtml, /class="resume-download[^"]*no-print[^"]*"/);
    assert.match(resumeHtml, /href="\/resume\.pdf"/);
    assert.match(resumeHtml, /<h2[^>]*>Experience<\/h2>/);
    assert.match(resumeHtml, /<h2[^>]*>Technical Skills<\/h2>/);
    assert.match(resumeHtml, /<h2[^>]*>Education<\/h2>/);

    const pdfPath = join(distDir, 'resume.pdf');
    assert.equal(existsSync(pdfPath), true, 'dist/resume.pdf should exist');
    const pdfHeader = readFileSync(pdfPath, 'utf8').slice(0, 5);
    assert.equal(pdfHeader, '%PDF-', 'dist/resume.pdf should be a valid PDF');
  });
});
