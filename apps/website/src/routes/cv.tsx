import { CvPage } from '../pages/CvPage/CvPage';
import { pageMeta } from '../meta';
import { currentRole } from '../data/roles';

export const meta = () => pageMeta({
  title: 'CV | Mitch Lui',
  description: `Experience and education of Mitch Lui, ${currentRole.title} at Wise.`,
  path: '/cv/'
});

export default CvPage;
