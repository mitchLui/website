import { lineFor, projectEyebrow, projects } from './projects';
import { imageFor } from './cards';

export const shareCardPath = (id: string) => `/share/${id}.jpg`;

export const shareCards = () => Object.entries(projects).map(([id, project]) => ({
  path: shareCardPath(id),
  title: project.title,
  eyebrow: projectEyebrow(project),
  line: lineFor(id, project),
  screenshot: imageFor(project).src
}));
