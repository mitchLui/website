import { HomePage } from '../pages/HomePage/HomePage';
import { pageMeta, personSchema } from '../meta';

export const meta = () => [
  ...pageMeta({
    title: 'Mitch Lui | Engineering Lead',
    description: 'Mitch Lui, Engineering Lead at Wise in London.',
    path: '/'
  }),
  { 'script:ld+json': personSchema }
];

export default HomePage;
