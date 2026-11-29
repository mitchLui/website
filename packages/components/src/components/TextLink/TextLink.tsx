import { ReactElement } from 'react';
import { Link, LinkProps } from 'react-router';
import clsx from 'clsx';
import { NewTabHint, externalLink } from '../NewTabHint/NewTabHint';
import styles from './TextLink.module.css';

type TextLinkProps = LinkProps & {
  quiet?: boolean;
  external?: boolean;
};

export const TextLink = ({ quiet = false, external = false, className, children, ...props }: TextLinkProps): ReactElement =>
  <Link className={clsx(quiet ? styles.quiet : styles.inline, className)} {...(external && externalLink)} {...props}>
    {children}
    {external && <NewTabHint/>}
  </Link>;
