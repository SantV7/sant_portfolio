import { useState, useEffect, useRef } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import styles from './Card.module.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

interface ProjectCaseStudy {
  overview: string;
  challenges: string;
  architecture: string;
  features: string;
  results: string;
}

interface CardProps {
  id: number;
  imgP: string;
  nameP: string;
  descP: string;
  technologies: string[];
  caseStudy: ProjectCaseStudy;
  featured: boolean;
  githubUrl?: string;
  liveDemoUrl?: string;
}

const Card = ({
  id,
  imgP,
  nameP,
  descP,
  technologies,
  caseStudy,
  featured,
  githubUrl,
  liveDemoUrl
}: CardProps) => {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const caseStudyId = `project-case-study-${id}`;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%', 
            toggleActions: 'play none none reverse',
            scrub: true
          },
        }
      );
    }, cardRef);

    return () => ctx.revert();
  }, []);

  return (
    <article ref={cardRef} className={`${styles.card_interface} ${featured ? styles.featured : ''}`}>
      <header className={styles.card_header}>
        <div className={styles.title_row}>
          <div className={styles.title_group}>
            <div className={styles.flex_circle} aria-hidden="true">
              <span className={`${styles.circle_project} ${styles.orange_circle}`}></span>
              <span className={`${styles.circle_project} ${styles.orange_yellow}`}></span>
              <span className={`${styles.circle_project} ${styles.orange_green}`}></span>
            </div>
            <h3 id={`project-title-${id}`}>{nameP}</h3>
          </div>
          {featured && <span className={styles.featured_badge}>{t('projects.featured')}</span>}
        </div>
      </header>

      <div className={styles.area_img_project}>
        <img src={imgP} alt={nameP} loading="lazy" />
      </div>

      <div className={`${styles.info_project} ${isOpen ? styles.open : ''}`}>
        <p className={styles.description_project}>{descP}</p>
        <section className={styles.tech_section} aria-label={t('projects.case_study.technologies')}>
          <h4>{t('projects.case_study.technologies')}</h4>
          <div className={styles.tech_container}>
            {technologies.map(technology => (
              <span key={technology} className={styles.tech_badge}>{technology}</span>
            ))}
          </div>
        </section>

        <div className={styles.case_study} id={caseStudyId} hidden={!isOpen}>
          <section>
            <h4>{t('projects.case_study.project_overview')}</h4>
            <p>{caseStudy.overview}</p>
          </section>
          <section>
            <h4>{t('projects.case_study.technical_challenges')}</h4>
            <p>{caseStudy.challenges}</p>
          </section>
          <section>
            <h4>{t('projects.case_study.architecture')}</h4>
            <p>{caseStudy.architecture}</p>
          </section>
          <section>
            <h4>{t('projects.case_study.key_features')}</h4>
            <p>{caseStudy.features}</p>
          </section>
          <section>
            <h4>{t('projects.case_study.results')}</h4>
            <p>{caseStudy.results}</p>
          </section>
        </div>

        <div className={styles.actions_project}>
          <button
            type="button"
            className={styles.btn_toggle}
            aria-expanded={isOpen}
            aria-controls={caseStudyId}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? t('projects.close') : t('projects.read_more')}
            <ChevronDown className={isOpen ? styles.chevron_open : ''} aria-hidden="true" size={18} />
          </button>
          {githubUrl && (
            <a className={styles.btn_github} target="_blank" rel="noopener noreferrer" href={githubUrl}>
              <ExternalLink aria-hidden="true" size={16} />
              {t('projects.github')}
            </a>
          )}
          {liveDemoUrl && (
            <a className={styles.btn_project} target="_blank" rel="noopener noreferrer" href={liveDemoUrl}>
              {t('projects.live_demo')}
              <ExternalLink aria-hidden="true" size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default Card;