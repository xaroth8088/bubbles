// Check the project wiki without building the game or scanning ignored outputs.
import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync} from 'node:fs';
import {posix as path, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const listing = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'],
  {cwd: root, encoding: 'utf8'});
const files = new Set(listing.split('\0').filter(file => file && existsSync(resolve(root, file))));
const directories = new Set(['.']);
for (const file of files) {
  // Git uses forward slashes on every platform. Include parents with no files of their own.
  for (let dir = path.dirname(file); !directories.has(dir); dir = path.dirname(dir)) {
    directories.add(dir);
  }
}

const index = 'wiki/index.md';
const pages = [...files].filter(file => path.basename(file) === 'AGENTS.md'
  || (file.startsWith('wiki/') && file.endsWith('.md')));
const read = file => readFileSync(resolve(root, file), 'utf8');
const indexed = new Set();
const problems = [];
for (const dir of directories) {
  const guide = path.join(dir, 'AGENTS.md');
  if (!files.has(guide)) problems.push(`Missing ${guide}`);
}
for (const file of [index, 'wiki/log.md']) {
  if (!files.has(file)) problems.push(`Missing ${file}`);
}

// The wiki uses inline relative links and simple Markdown heading anchors.
for (const page of pages) {
  const body = read(page).replace(/^```[\s\S]*?^```/gm, '');
  if (!/^# \S/m.test(body)) problems.push(`${page} needs a title`);
  for (const [, link] of body.matchAll(/\[[^\]\n]*\]\(([^\s)]+)\)/g)) {
    if (/^[a-z]+:/i.test(link)) continue;
    const [file, anchor] = link.split('#');
    const target = file ? path.join(path.dirname(page), file) : page;
    if (!files.has(target) && !directories.has(target)) {
      problems.push(`${page} links to missing ${link}`);
      continue;
    }
    if (page === index) indexed.add(target);
    if (anchor && target.endsWith('.md')) {
      const headings = [...read(target).matchAll(/^#+ (.+)$/gm)];
      const slug = text => text.toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replaceAll(' ', '-');
      if (!headings.some(([, title]) => slug(title) === anchor)) {
        problems.push(`${page} links to missing heading ${link}`);
      }
    }
  }
}
for (const page of pages) {
  if (page !== index && !indexed.has(page)) problems.push(`Add ${page} to ${index}`);
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked ${directories.size} directory guides and ${pages.length} wiki pages in total.`);
}
