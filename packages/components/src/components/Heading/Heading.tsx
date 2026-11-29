import { PropsWithChildren, ReactElement } from 'react';
import clsx from 'clsx';
import type { LineColor } from '../RouteLine/RouteLine';
import styles from './Heading.module.css';

export const PageTitle = ({ children }: PropsWithChildren): ReactElement =>
  <h1 className={styles.pageTitle}>{children}</h1>;

type SectionTitleProps = PropsWithChildren<{
  id?: string;
  stops?: LineColor[];
  meta?: string;
  className?: string;
}>;

export const SectionTitle = ({ id, stops = [], meta, className, children }: SectionTitleProps): ReactElement =>
  <div className={clsx(styles.board, className)}>
    <div className={styles.stripe} aria-hidden="true">
      {stops.length === 0 ? <span/> : stops.map((line, index) => <span key={index} className={styles[line]}/>)}
    </div>
    <div className={styles.name}>
      <h2 id={id} className={styles.sectionTitle}>{children}</h2>
      {meta && <span className={styles.meta}>{meta}</span>}
    </div>
  </div>;
