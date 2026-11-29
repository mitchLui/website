import { lexer } from 'marked';
import type { LineColor } from '@mitchlui/components';
import source from '../../content/cv.md?raw';

type CvRole = { title: string; period: string };
type CvGroup = { label?: string; points: string[] };
type CvEntry = { organisation: string; line: LineColor; roles: CvRole[]; groups: CvGroup[] };
type CvSection = { title: string; entries: CvEntry[] };

const role = /^(.+?)\s+\|\s+(.+)$/;

const [, frontMatter, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!;

const details = Object.fromEntries(frontMatter.split('\n').map(line => {
  const [key, ...value] = line.split(': ');
  return [key.trim(), value.join(': ').trim()];
}));

// Matches the home page route: the current Wise team rides the Wise line, earlier jobs the early line, study the education line.
const lineFor = (section: string, index: number): LineColor => {
  if (section === 'Education') {
    return 'education';
  }
  return index === 0 ? 'wise' : 'early';
};

const summary: string[] = [];
const sections: CvSection[] = [];

for (const token of lexer(body)) {
  const section = sections.at(-1);
  const entry = section?.entries.at(-1);
  if (token.type === 'heading' && token.depth === 2) {
    sections.push({ title: token.text, entries: [] });
  } else if (token.type === 'heading' && token.depth === 3 && section) {
    section.entries.push({ organisation: token.text, line: lineFor(section.title, section.entries.length), roles: [], groups: [] });
  } else if (token.type === 'paragraph') {
    if (entry) {
      entry.groups.push({ label: token.text, points: [] });
    } else {
      summary.push(token.text);
    }
  } else if (token.type === 'list' && entry) {
    for (const item of token.items) {
      const text = item.text.trim();
      const [, title, period] = text.match(role) ?? [];
      if (title && entry.groups.length === 0) {
        entry.roles.push({ title, period });
      } else {
        if (entry.groups.length === 0) {
          entry.groups.push({ points: [] });
        }
        entry.groups.at(-1)!.points.push(text);
      }
    }
  }
}

export const cv = {
  name: details.name,
  location: details.location,
  website: details.website,
  email: details.email,
  summary,
  sections
};
