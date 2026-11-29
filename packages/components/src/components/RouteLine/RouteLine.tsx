import { PropsWithChildren, ReactElement } from 'react';
import clsx from 'clsx';
import styles from './RouteLine.module.css';

export type LineColor = 'wise' | 'education' | 'early';

type StationProps = PropsWithChildren<{
  line: LineColor;
  kind?: 'stop' | 'current' | 'interchange';
}>;

export const RouteLine = ({ children }: PropsWithChildren): ReactElement =>
  <ol className={styles.route}>{children}</ol>;

// `line` is the line leaving this station; the segment above it takes the previous station's line, so colours change exactly at stations.
export const Station = ({ line, kind = 'stop', children }: StationProps): ReactElement =>
  <li className={clsx(styles.station, styles[kind])} data-line={line} aria-current={kind === 'current' ? 'step' : undefined}>
    <div className={styles.rail} aria-hidden="true">
      <span className={clsx(styles.segment, styles.above)}/>
      <span className={clsx(styles.segment, styles.below, styles[line])}/>
      <span className={styles.dot}/>
    </div>
    <div className={styles.content}>{children}</div>
  </li>;

type LineMarkerProps = {
  line: LineColor;
  shape?: 'bar' | 'dot';
  live?: boolean;
};

export const LineMarker = ({ line, shape = 'bar', live = false }: LineMarkerProps): ReactElement =>
  <span className={clsx(styles.marker, shape === 'dot' && styles.markerDot, live && styles.live, styles[line])} data-line={line} aria-hidden="true"/>;

export const Terminus = ({ children }: PropsWithChildren): ReactElement =>
  <li className={clsx(styles.station, styles.terminus)}>
    <div className={styles.rail} aria-hidden="true">
      <span className={styles.bar}/>
    </div>
    <div className={styles.content}>{children}</div>
  </li>;
