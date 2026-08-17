import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const css = readFileSync('src/styles.css', 'utf8');
const required = [
  'Nova Bank Platform Status Report',
  'Live operations dashboard',
  'Service health',
  'No active incidents',
  'Reliability summary',
  'Final online platform',
  'Ready for Replit deployment.',
  'Measured from authenticated dashboard',
  'Login, balance views',
  'Coverage',
  'Threshold',
];
const missing = required.filter((token) => !html.includes(token));

if (missing.length > 0) {
  throw new Error(`Missing required report content: ${missing.join(', ')}`);
}

for (const breakpoint of ['@media (max-width: 900px)', '@media (max-width: 560px)']) {
  if (!css.includes(breakpoint)) {
    throw new Error(`Missing responsive CSS breakpoint: ${breakpoint}`);
  }
}

const externalLinks = [...html.matchAll(/href=["'](https?:\/\/[^"']+|\/\/[^"']+)["']/gi)].map((match) => match[1]);
if (externalLinks.length > 0) {
  throw new Error(`Unexpected external hrefs in dependency-free site: ${externalLinks.join(', ')}`);
}

console.log('Platform status report validation passed.');
