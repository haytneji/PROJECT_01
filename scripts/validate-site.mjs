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

if (!css.includes('@media (max-width: 900px)') || !css.includes('@media (max-width: 560px)')) {
  throw new Error('Missing responsive CSS breakpoints.');
}

console.log('Platform status report validation passed.');
