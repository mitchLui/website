import { Button, PageTitle, RouteLine, SectionTitle, Station } from '@mitchlui/components';
import { cv } from '../../data/cv';
import styles from './CvPage.module.css';

export const CvPage = () =>
  <article className={styles.cv}>
    <div className={styles.stripe} aria-hidden="true">
      <span className={styles.wise}/>
      <span className={styles.education}/>
      <span className={styles.early}/>
    </div>
    <header className={styles.header}>
      <div className={styles.identity}>
        <PageTitle>{cv.name}</PageTitle>
        <p className={styles.contact}>
          <span>{cv.location}</span>
          <a href={cv.website}>{cv.website.replace(/^https:\/\//, '')}</a>
          <a href={`mailto:${cv.email}`}>{cv.email}</a>
        </p>
      </div>
      <div className={styles.summary}>
        {cv.summary.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <div className={styles.actions}>
        <Button as="a" to="/cv.pdf" reloadDocument download="Mitch-Lui-CV.pdf">Download PDF</Button>
      </div>
    </header>
    {cv.sections.map(section =>
      <section key={section.title} className={styles.section}>
        <SectionTitle>{section.title}</SectionTitle>
        <RouteLine>
          {section.entries.map(entry =>
            <Station key={entry.organisation} line={entry.line}>
              <div className={styles.entry}>
                <h3>{entry.organisation}</h3>
                <ul className={styles.roles}>
                  {entry.roles.map(role =>
                    <li key={role.title}><span className={styles.role}>{role.title}</span><span className={styles.period}>{role.period}</span></li>
                  )}
                </ul>
                {entry.groups.map(group =>
                  <div key={group.label ?? group.points[0]} className={styles.group}>
                    {group.label && <p className={styles.label}>{group.label}</p>}
                    <ul className={styles.points}>
                      {group.points.map(point => <li key={point}>{point}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            </Station>
          )}
        </RouteLine>
      </section>
    )}
  </article>;
