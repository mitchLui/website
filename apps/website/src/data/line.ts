import type { ProjectTileProps } from '@mitchlui/components';
import { ProfessionalProject, Project, archivedProjects, kindTags, projects } from './projects';
import { formatMonth } from './dates';
import { projectHref } from './links';

const newestFirst = Object.entries(projects).sort(([, a], [, b]) => b.started.localeCompare(a.started));

export const previousProject = (id: string): [string, Project] | undefined => {
  const sameKind = newestFirst.filter(([, project]) => project.kind === projects[id]?.kind);
  return sameKind[sameKind.findIndex(([entryId]) => entryId === id) + 1];
};

export const internships = newestFirst.filter((entry): entry is [string, ProfessionalProject] =>
  entry[1].kind === 'professional' && entry[0] !== 'wise');

const highlighted = newestFirst.filter(([, project]) => project.highlight);

export const educationTiles: ProjectTileProps[] = [
  ...highlighted.map(([id, project]) => ({
    href: projectHref(id),
    eyebrow: `${kindTags[project.kind].label} · ${formatMonth(project.started)}`,
    title: project.title,
    detail: project.awards?.[0] ?? project.technologies.join(', ')
  })),
  { href: '/work/', eyebrow: `And ${archivedProjects.length - highlighted.length} more`, title: 'All projects', more: true }
];
