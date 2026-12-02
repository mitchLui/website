import { HomePage } from '../pages/HomePage/HomePage';
import { pageMeta, personSchema } from '../meta';
import { currentRole } from '../data/roles';

export const meta = () => [
  ...pageMeta({
    title: `Mitch Lui | ${currentRole.title}`,
    description: `Mitch Lui, ${currentRole.title} at Wise in London.`,
    path: '/'
  }),
  { 'script:ld+json': personSchema }
];

export default HomePage;
