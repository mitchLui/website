import { PropsWithChildren, ReactElement } from 'react';
import clsx from 'clsx';
import type { LineColor } from '../RouteLine/RouteLine';
import styles from './Heading.module.css';

export const PageTitle = ({ children }: PropsWithChildren): ReactElement =>
  <h1 className={styles.pageTitle}>{children}</h1>;

const stripe = (stops: LineColor[]) => stops.length === 0
  ? 'var(--color-text)'
  : `linear-gradient(to right, ${stops.map((line, stop) => `var(--color-line-${line}) ${stop / stops.length * 100}% ${(stop + 1) / stops.length * 100}%`).join(', ')})`;

type SectionTitleProps = PropsWithChildren<{
  id?: string;
  stops?: LineColor[];
  meta?: string;
  className?: string;
}>;

export const SectionTitle = ({ id, stops = [], meta, className, children }: SectionTitleProps): ReactElement =>
  <div className={clsx(styles.board, className)}>
    <div className={styles.stripe} style={{ background: stripe(stops) }} aria-hidden="true"/>
    <div className={styles.name}>
      <h2 id={id} className={styles.sectionTitle}>{children}</h2>
      {meta && <span className={styles.meta}>{meta}</span>}
    </div>
  </div>;
