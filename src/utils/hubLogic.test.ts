import assert from 'node:assert/strict';
import test from 'node:test';
import {SEED_PROJECTS} from '../data/seedProjects';
import {
  buildGitCloneCommand,
  filterAndSortItems,
  generateChromeManifest,
  generateGitHubPagesWorkflow,
  generateHubReadme,
  getHubStats,
  mergeGitHubRepos,
  parseHubImportJson,
  validateProjectInput,
} from './hubLogic';

test('seed projects contain all 5 requested MixalooD public repositories', () => {
  assert.equal(SEED_PROJECTS.length, 5);
  const urls = new Set(SEED_PROJECTS.map((p) => p.repoUrl));
  for (const expected of [
    'https://github.com/MixalooD/-',
    'https://github.com/MixalooD/book-mixa-3',
    'https://github.com/MixalooD/HRL',
    'https://github.com/MixalooD/RP',
    'https://github.com/MixalooD/SSL',
  ]) {
    assert.ok(urls.has(expected), `Missing seed repo ${expected}`);
  }
});

test('filterAndSortItems filters by search query, category, and pinned state', () => {
  const byQuery = filterAndSortItems(SEED_PROJECTS, {
    query: 'book',
    filter: 'all',
    sort: 'pinned',
  });
  assert.equal(byQuery.length, 1);
  assert.equal(byQuery[0].name, 'book-mixa-3');

  const pinnedOnly = filterAndSortItems(SEED_PROJECTS, {
    query: '',
    filter: 'pinned',
    sort: 'name',
  });
  assert.equal(pinnedOnly.length, 2);
  assert.deepEqual(
    pinnedOnly.map((item) => item.name),
    ['-', 'book-mixa-3'],
  );

  const byUpdated = filterAndSortItems(SEED_PROJECTS, {
    query: '',
    filter: 'all',
    sort: 'updated',
  });
  assert.equal(byUpdated[0].name, 'RP');
});

test('validateProjectInput enforces required title and valid http(s) URLs', () => {
  const emptyResult = validateProjectInput({
    name: '',
    repoUrl: '',
    appUrl: '',
    description: '',
    category: 'repository',
    language: '',
    notes: '',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.links);

  const badUrlResult = validateProjectInput({
    name: 'Test App',
    repoUrl: 'ftp://github.com/MixalooD/test',
    appUrl: 'not-a-url',
    description: '',
    category: 'app',
    language: 'TypeScript',
    notes: '',
  });
  assert.equal(badUrlResult.valid, false);
  assert.ok(badUrlResult.errors.repoUrl);
  assert.ok(badUrlResult.errors.appUrl);

  const validResult = validateProjectInput({
    name: 'Chrome Notes',
    repoUrl: 'https://github.com/MixalooD/chrome-notes',
    appUrl: 'https://mixalood.github.io/chrome-notes/',
    description: 'Заметки в новой вкладке',
    category: 'app',
    language: 'TypeScript',
    notes: '',
  });
  assert.equal(validResult.valid, true);
});

test('mergeGitHubRepos updates matching seed items, preserves pins, and derives GitHub Pages URLs', () => {
  const merged = mergeGitHubRepos(SEED_PROJECTS, [
    {
      id: 101,
      name: 'HRL',
      html_url: 'https://github.com/MixalooD/HRL',
      homepage: 'https://hrl.example.com',
      description: 'Updated HRL description from GitHub',
      language: 'TypeScript',
      stargazers_count: 12,
      updated_at: '2026-12-09T10:00:00Z',
    },
    {
      id: 202,
      name: 'new-chrome-ext',
      html_url: 'https://github.com/MixalooD/new-chrome-ext',
      homepage: null,
      has_pages: true,
      description: 'New Chrome extension repo',
      language: 'JavaScript',
      stargazers_count: 3,
      updated_at: '2026-12-10T08:00:00Z',
    },
  ]);

  assert.equal(merged.length, 6);
  const hrl = merged.find((item) => item.repoSlug === 'HRL');
  assert.ok(hrl);
  assert.equal(hrl.description, 'Updated HRL description from GitHub');
  assert.equal(hrl.language, 'TypeScript');
  assert.equal(hrl.stars, 12);
  assert.equal(hrl.appUrl, 'https://hrl.example.com');

  const newExt = merged.find((item) => item.repoSlug === 'new-chrome-ext');
  assert.equal(newExt?.appUrl, 'https://mixalood.github.io/new-chrome-ext/');

  const dash = merged.find((item) => item.repoSlug === '-');
  assert.equal(dash?.pinned, true);
});

test('generateChromeManifest and generateGitHubPagesWorkflow output valid configs', () => {
  const raw = generateChromeManifest({
    extensionName: 'MixalooD Hub',
    shortName: 'MixalooD',
    description: 'Главная страница MixalooD',
    version: '1.2.0',
    overrideNewTab: true,
    enableActionPopup: true,
  });

  const parsed = JSON.parse(raw);
  assert.equal(parsed.manifest_version, 3);
  assert.equal(parsed.chrome_url_overrides.newtab, 'index.html');
  assert.equal(parsed.action.default_popup, 'index.html');
  assert.equal(parsed.version, '1.2.0');

  const workflow = generateGitHubPagesWorkflow();
  assert.ok(workflow.includes('npm install --no-audit --no-fund'));
  assert.ok(workflow.includes('actions/configure-pages@v5'));
  assert.ok(!workflow.includes('npm ci'));
});

test('generateHubReadme includes every item URL and buildGitCloneCommand formats clone URL', () => {
  const readme = generateHubReadme(SEED_PROJECTS, 'MixalooD');
  assert.ok(readme.includes('https://github.com/MixalooD/book-mixa-3'));
  assert.ok(readme.includes('https://github.com/MixalooD/SSL'));
  assert.equal(
    buildGitCloneCommand('https://github.com/MixalooD/HRL/'),
    'git clone https://github.com/MixalooD/HRL.git',
  );
});

test('parseHubImportJson validates JSON backup payloads safely', () => {
  const invalid = parseHubImportJson('{broken');
  assert.equal(invalid.ok, false);

  const valid = parseHubImportJson(JSON.stringify({items: SEED_PROJECTS}));
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.items.length, 5);
    assert.equal(getHubStats(valid.items).publicRepos, 5);
  }
});
