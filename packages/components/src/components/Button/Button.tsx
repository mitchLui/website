import { Link, LinkProps } from 'react-router';
import { ButtonHTMLAttributes, ReactElement } from 'react';
import clsx from 'clsx';
import type { LineColor } from '../RouteLine/RouteLine';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'route';

type Props = {
  variant?: ButtonVariant;
  line?: LineColor;
} & (({ as: 'a' } & LinkProps) | ({ as?: 'button' } & ButtonHTMLAttributes<HTMLButtonElement>));

const Track = (): ReactElement =>
  <span className={styles.track} aria-hidden="true">
    <span className={styles.stop}/>
    <span className={styles.rail}/>
    <span className={styles.head}/>
  </span>;

export const Button = ({ variant = 'primary', line, className, children, ...props }: Props): ReactElement => {
  const classes = clsx(styles.button, styles[variant], line && styles[line], className);
  const content = <>{children}{variant === 'route' && <Track/>}</>;
  if (props.as === 'a') {
    const { as: _as, ...link } = props;
    return <Link className={classes} {...link}>{content}</Link>;
  }
  const { as: _as, ...button } = props;
  return <button className={classes} {...button}>{content}</button>;
};

export const BackButton = ({ to, text }: { to: string, text: string }): ReactElement =>
  <Link to={to} className={clsx(styles.button, styles.route, styles.back)}>{text}<Track/></Link>;
