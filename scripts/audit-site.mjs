import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');

if (!fs.existsSync(dist)) {
  console.error('dist/ not found — run `npm run build` first.');
  process.exit(1);
}

function walkHtml(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkHtml(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

const htmlFiles = walkHtml(dist);
const brokenLinks = [];
const seoIssues = [];
const a11yIssues = [];
let netlifyMentions = 0;

for (const file of htmlFiles) {
  const rel = path.relative(dist, file);
  const html = fs.readFileSync(file, 'utf8');

  if (/netlify/i.test(html)) netlifyMentions++;

  // SEO checks
  if (!/<title>[^<]+<\/title>/i.test(html)) seoIssues.push(`${rel}: missing <title>`);
  if (!/<meta[^>]+name="description"[^>]+content="[^"]+"/i.test(html)) seoIssues.push(`${rel}: missing meta description`);
  if (!/<link[^>]+rel="canonical"[^>]+href="https:\/\/[^"]+"/i.test(html)) seoIssues.push(`${rel}: missing canonical URL`);
  if (!/application\/ld\+json/i.test(html)) seoIssues.push(`${rel}: missing JSON-LD`);

  // Baseline accessibility checks
  if (!/<html[^>]+lang="en"/i.test(html)) a11yIssues.push(`${rel}: missing lang="en"`);
  if (!/<h1[\s>]/i.test(html)) a11yIssues.push(`${rel}: missing <h1>`);
  if (!/<main[\s>]/i.test(html)) a11yIssues.push(`${rel}: missing <main> landmark`);
  if (/<img\b(?![^>]*\balt=)[^>]*>/i.test(html)) a11yIssues.push(`${rel}: <img> missing alt attribute`);

  // Internal broken-link check
  for (const m of html.matchAll(/href="(\/(?!\/)[^"]*)"/g)) {
    const raw = m[1].split('#')[0].split('?')[0] || '/';
    const p1 = path.join(dist, raw, 'index.html');
    const p2 = path.join(dist, raw);
    if (!fs.existsSync(p1) && !fs.existsSync(p2)) {
      brokenLinks.push({ from: rel, href: m[1] });
    }
  }
}

// Sitemap & robots check
const sitemapOk = fs.existsSync(path.join(dist, 'sitemap.xml')) &&
  (fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8').match(/<loc>/g) || []).length >= htmlFiles.length;
const robotsOk = fs.existsSync(path.join(dist, 'robots.txt')) &&
  fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8').includes('sitemap.xml');

// Data integrity checks (12 courses, repos, library, research, glossary)
const courseFiles = [
  'foundations-course.ts',
  'python-course.ts',
  'js-course.ts',
  'sql-course.ts',
  'math-course.ts',
  'fullstack-course.ts',
  'prompt-course.ts',
  'ai-course.ts',
  'ml-course.ts',
  'cyber-course.ts',
  'fde-course.ts',
  'free-video-course.ts',
];
const glossarySrc = fs.readFileSync(path.join(root, 'src/data/glossary.ts'), 'utf8');
const validGlossaryIds = new Set([...glossarySrc.matchAll(/^\s{4}id:\s*'([^']+)'/gm)].map((m) => m[1]));
const seenSlugs = new Set();
const dupSlugs = [];
const missingGlossary = [];
let totalLessons = 0;

for (const cf of courseFiles) {
  const src = fs.readFileSync(path.join(root, 'src/data', cf), 'utf8');
  for (const m of src.matchAll(/slug:\s*'([^']+)'/g)) {
    totalLessons++;
    if (seenSlugs.has(m[1])) dupSlugs.push(`${cf}: ${m[1]}`);
    seenSlugs.add(m[1]);
  }
  for (const gm of src.matchAll(/glossaryIds:\s*\[([^\]]+)\]/g)) {
    for (const idm of gm[1].matchAll(/'([^']+)'/g)) {
      if (!validGlossaryIds.has(idm[1])) missingGlossary.push(`${cf}: ${idm[1]}`);
    }
  }
}

const checkUniqueIds = (relFile) => {
  const src = fs.readFileSync(path.join(root, relFile), 'utf8');
  const ids = [...src.matchAll(/^\s{4}id:\s*'([^']+)'/gm)].map((m) => m[1]);
  const dups = ids.filter((id, i) => ids.indexOf(id) !== i);
  return { count: ids.length, dups };
};

const repos = checkUniqueIds('src/data/repos.ts');
const books = checkUniqueIds('src/data/library.ts');
const papers = checkUniqueIds('src/data/research-papers.ts');

console.log('=== Prompt Panda Site Audit ===');
console.log(`HTML pages: ${htmlFiles.length}`);
console.log(`Course hub lessons: ${totalLessons} (dup slugs: ${dupSlugs.length})`);
console.log(`Glossary IDs: ${validGlossaryIds.size} (missing refs: ${missingGlossary.length})`);
console.log(`Repos: ${repos.count} (dups: ${repos.dups.length}) | Books: ${books.count} (dups: ${books.dups.length}) | Papers: ${papers.count} (dups: ${papers.dups.length})`);
console.log(`Sitemap OK: ${sitemapOk} | Robots OK: ${robotsOk}`);
console.log(`Broken internal links: ${brokenLinks.length}`);
console.log(`SEO issues: ${seoIssues.length}`);
console.log(`Baseline a11y issues: ${a11yIssues.length}`);
console.log(`Legacy Netlify mentions: ${netlifyMentions}`);

const failed =
  brokenLinks.length ||
  seoIssues.length ||
  a11yIssues.length ||
  dupSlugs.length ||
  missingGlossary.length ||
  repos.dups.length ||
  books.dups.length ||
  papers.dups.length ||
  netlifyMentions ||
  !sitemapOk ||
  !robotsOk;

if (failed) {
  if (brokenLinks.length) console.error('Broken links:', brokenLinks.slice(0, 10));
  if (seoIssues.length) console.error('SEO issues:', seoIssues.slice(0, 10));
  if (a11yIssues.length) console.error('A11y issues:', a11yIssues.slice(0, 10));
  if (dupSlugs.length) console.error('Dup slugs:', dupSlugs);
  if (missingGlossary.length) console.error('Missing glossary refs:', missingGlossary);
  process.exit(1);
}
console.log('All quality checks PASSED.');
