import { ReactElement } from 'react';
import text from '../../styles/text.module.css';

export const externalLink = { target: '_blank', rel: 'noreferrer' } as const;

export const NewTabHint = (): ReactElement =>
  <span className={text.visuallyHidden}> (opens in a new tab)</span>;
