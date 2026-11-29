import { PropsWithChildren, ReactElement } from 'react';
import { LineColor, LineMarker } from '../RouteLine/RouteLine';
import styles from './Eyebrow.module.css';

type EyebrowProps = PropsWithChildren<{
  line?: LineColor;
  marker?: 'bar' | 'dot';
  live?: boolean;
}>;

export const Eyebrow = ({ line, marker = 'bar', live = false, children }: EyebrowProps): ReactElement =>
  <p className={styles.eyebrow}>
    {line && <LineMarker line={line} shape={marker} live={live}/>}
    <span>{children}</span>
  </p>;
