#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';

const outputPath = process.argv[2] ?? 'README.md';
const catalog = parse(readFileSync('catalog.yaml', 'utf8'));

const byName = (a, b) => {
  const left = a.name.toLowerCase();
  const right = b.name.toLowerCase();
  return left < right ? -1 : left > right ? 1 : 0;
};
const anchor = (name) => name.toLowerCase().replaceAll(' ', '-');

const itemLines = (items) => [...items].sort(byName).map((item) =>
  `- [${item.name}](${item.project_url}) - ${item.description}`,
);

const categories = [...catalog.categories].sort(byName);
const lines = [
  '<!-- Generated from catalog.yaml by .github/scripts/render-readme.mjs. CI refreshes this file; edit catalog.yaml instead. -->',
  '# Awesome SkyCD',
  '',
  'SkyCD plugins are distributed by their publishers as NuGet feeds described by a manifest. This list links to publisher-owned manifests; it does not host, mirror or review plugin binaries.',
  '',
  '## Contents',
  '',
];

for (const category of categories) {
  lines.push(`- [${category.name}](#${anchor(category.name)})`);
  for (const subsection of category.subsections ?? []) {
    lines.push(`  - [${subsection.name}](#${anchor(subsection.name)})`);
  }
}

lines.push('', '');

for (const category of categories) {
  lines.push(`## ${category.name}`, '', category.description, '');
  if (category.items) {
    lines.push(...itemLines(category.items), '');
  }
  for (const subsection of category.subsections ?? []) {
    lines.push(`### ${subsection.name}`, '', subsection.description, '', ...itemLines(subsection.items), '');
  }
  lines.push('');
}

lines.push(
  '## How this list works',
  '',
  "Every entry links to the publisher who makes the plugin. SkyCD reads that publisher's manifest, shows the plugin in its built-in browser, and installs it from the publisher's own NuGet feed. Nothing is hosted, mirrored or reviewed here, and a listing is not an endorsement of what a plugin does.",
  '',
  'Publishers ship updates through their own feed, not through this list. The list changes only when a plugin is added, moves to a new manifest address, or is removed.',
  '',
  '## Reading the list from an app',
  '',
  'SkyCD and other clients read the same entries as JSON, published alongside this page:',
  '',
  '```text',
  'https://skycd.github.io/awesome-skycd/plugins.json',
  '```',
  '',
  'The response is an open, anonymous list of manifest URLs that matches the plugins shown here; an empty list is valid. How a plugin gets listed is described in [CONTRIBUTING.md](https://github.com/SkyCD/awesome-skycd/blob/main/CONTRIBUTING.md).',
  '',
  '## Contributing',
  '',
  'Read [CONTRIBUTING.md](https://github.com/SkyCD/awesome-skycd/blob/main/CONTRIBUTING.md) for inclusion criteria, the submission and review process, source moves, removal policy and the contribution checklist. Delisting affects only this list; it never uninstalls anything from a user\'s machine.',
);

writeFileSync(outputPath, `${lines.join('\n')}\n`);