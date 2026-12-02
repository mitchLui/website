import { ReactElement } from 'react';
import { Eyebrow, TextLink } from '@mitchlui/components';
import { currentRole } from '../../data/roles';
import styles from './Intro.module.css';

export const Intro = (): ReactElement =>
  <section className={styles.intro}>
    <Eyebrow line="wise" marker="dot" live>Now at Wise · London</Eyebrow>
    <h1 className={styles.headline}>Building the one account for businesses to thrive everywhere.</h1>
    <p className={styles.lede}>
      Born and raised in Hong Kong, now based in London. {`I'm the ${currentRole.title} of `}<TextLink to="https://www.wise.com" external>Wise&apos;s</TextLink> Business Account Management team.
    </p>
  </section>;
