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

      const footerMatch = html.match(/<footer\b[\s\S]*?<\/footer>/);
      assert.ok(footerMatch, `${file} missing footer block`);
      assert.doesNotMatch(
        footerMatch[0],
        /href="\/contact\/"/,
        `${file} footer must not duplicate the Contact link from top nav`,
      );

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

  it('renders a static, form-free contact page with GitHub, LinkedIn, X, and Email links', () => {
    const contactHtml = readFileSync(join(distDir, 'contact/index.html'), 'utf8');
    assert.doesNotMatch(contactHtml, /<form\b/i, 'Contact page must not include a form');
    assert.match(contactHtml, /class="contact-list"/);
    assert.match(contactHtml, /https:\/\/github\.com\/StevenDunn/);
    assert.match(contactHtml, /https:\/\/www\.linkedin\.com\/in\/stevenadunn/);
    assert.match(contactHtml, /https:\/\/x\.com\/steven_a_dunn/);
    assert.match(contactHtml, /mailto:stevendunn@gmail\.com/);
  });

  it('renders the about page with background, technical focus, current projects, and internal links', () => {
    const aboutHtml = readFileSync(join(distDir, 'about/index.html'), 'utf8');
    assert.match(aboutHtml, /<h1[^>]*>About<\/h1>/);
    assert.match(aboutHtml, /Madison, Wisconsin/);
    assert.match(aboutHtml, /Wingra Works, LLC/);
    assert.match(aboutHtml, /<h2[^>]*>Technical Focus<\/h2>/);
    assert.match(aboutHtml, /Build Infrastructure &amp; Release Engineering/);
    assert.match(aboutHtml, /Cloud Infrastructure &amp; IaC/);
    assert.match(aboutHtml, /Developer Tooling &amp; Bottleneck Removal/);
    assert.match(aboutHtml, /Python Automation &amp; AI-Assisted Workflows/);
    assert.match(aboutHtml, /<h2[^>]*>Current Projects<\/h2>/);
    assert.doesNotMatch(aboutHtml, /Systems Engineering Notes/);
    assert.doesNotMatch(aboutHtml, />stevendunn\.github\.io</);
    assert.match(aboutHtml, /Independent technical consulting/);
    assert.match(aboutHtml, /href="\/resume\/"/);
    assert.match(aboutHtml, /href="\/contact\/"/);
  });

  it('renders a print-friendly resume page with a working /resume.pdf download link', () => {
    const resumeHtml = readFileSync(join(distDir, 'resume/index.html'), 'utf8');
    assert.match(resumeHtml, /<h1[^>]*>Resume<\/h1>/);
    assert.match(resumeHtml, /class="resume-download[^"]*no-print[^"]*"/);
    assert.match(resumeHtml, /href="\/resume\.pdf"/);
    assert.match(resumeHtml, /<h2[^>]*>Technical Skills<\/h2>/);
    assert.match(resumeHtml, /<h2[^>]*>Professional Experience<\/h2>/);
    assert.match(resumeHtml, /<h2[^>]*>Earlier Experience<\/h2>/);
    assert.match(resumeHtml, /<h2[^>]*>Certifications<\/h2>/);
    assert.match(resumeHtml, /<h2[^>]*>Education<\/h2>/);
    assert.match(resumeHtml, /Wingra Works, LLC/);
    assert.match(resumeHtml, /Raven Software/);
    assert.match(resumeHtml, /Terraform Associate \(004\)/);
    assert.match(resumeHtml, /University of Iowa/);

    const pdfPath = join(distDir, 'resume.pdf');
    assert.equal(existsSync(pdfPath), true, 'dist/resume.pdf should exist');
    const pdfHeader = readFileSync(pdfPath, 'utf8').slice(0, 5);
    assert.equal(pdfHeader, '%PDF-', 'dist/resume.pdf should be a valid PDF');
    assert.ok(statSync(pdfPath).size > 10_000, 'dist/resume.pdf should be the full resume PDF');
  });

  it('renders blog index and published posts while excluding drafts from production output', () => {
    const blogDir = resolve(root, 'src', 'content', 'blog');
    const entries = readdirSync(blogDir)
      .filter((file) => file.endsWith('.md'))
      .map((file) => {
        const raw = readFileSync(join(blogDir, file), 'utf8');
        const fm = raw.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
        const title = fm.match(/^title:\s*"?([^"\n]+)"?/m)?.[1] ?? '';
        const draft = /^draft:\s*true$/m.test(fm);
        return { id: file.replace(/\.md$/, ''), title, draft };
      });

    const published = entries.filter((entry) => !entry.draft);
    const drafts = entries.filter((entry) => entry.draft);

    const homeHtml = readFileSync(join(distDir, 'index.html'), 'utf8');
    assert.match(homeHtml, /<title>Release Notes<\/title>/);
    assert.match(
      homeHtml,
      /Release Notes by Steven Dunn — writing on platform engineering, CI\/CD, cloud infrastructure, and developer tooling\./,
    );
    assert.match(homeHtml, /class="site-title"[^>]*>Release Notes<\/a>/);
    assert.match(homeHtml, /Wingra Works, LLC/);

    for (const draft of drafts) {
      assert.doesNotMatch(homeHtml, new RegExp(draft.id), `Draft ${draft.id} must not be linked on home page`);
      if (draft.title) {
        assert.doesNotMatch(homeHtml, new RegExp(draft.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
      }
      assert.equal(
        existsSync(join(distDir, 'blog', draft.id, 'index.html')),
        false,
        `Draft post ${draft.id} must not be built in production`,
      );
    }

    if (published.length === 0) {
      assert.match(homeHtml, /No posts published yet\./);
    } else {
      for (const post of published) {
        const postPath = join(distDir, 'blog', post.id, 'index.html');
        assert.equal(existsSync(postPath), true, `Expected published post ${post.id} to be built`);
        assert.match(homeHtml, new RegExp(`/blog/${post.id}/`));
        const postHtml = readFileSync(postPath, 'utf8');
        assert.match(postHtml, /<article\b/);
      }
    }
  });

  it('generates tag archive pages and RSS feed while excluding draft posts and draft-only tags', () => {
    const tagsIndexPath = join(distDir, 'tags/index.html');
    assert.equal(existsSync(tagsIndexPath), true);
    assert.equal(
      existsSync(join(distDir, 'tags/python/index.html')),
      false,
      'Tag used only on draft _style-guide.md must not be built in production',
    );

    const rssPath = join(distDir, 'rss.xml');
    assert.equal(existsSync(rssPath), true, 'dist/rss.xml should exist');
    const rssXml = readFileSync(rssPath, 'utf8');
    assert.match(rssXml, /<rss\b/);
    assert.match(rssXml, /<channel>/);
    assert.match(rssXml, /<title>Release Notes<\/title>/);
    assert.match(
      rssXml,
      /<description>Release Notes by Steven Dunn — writing on platform engineering, CI\/CD, cloud infrastructure, and developer tooling\.<\/description>/,
    );
    assert.doesNotMatch(rssXml, /_style-guide/, 'RSS feed must exclude draft posts');
    assert.doesNotMatch(rssXml, /Editorial Style Guide/, 'RSS feed must exclude draft titles');
  });
});
