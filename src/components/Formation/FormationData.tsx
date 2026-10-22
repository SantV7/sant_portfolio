import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import styles from './Formation.module.css'
import { useTranslation } from 'react-i18next'

export const FormationData = () => {
  const { t } = useTranslation()
  const componentRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      tl.fromTo(`.${styles.title_formation} h1`, 
        { opacity: 0, y: -30 }, 
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
      )
      
      .fromTo(`.${styles.about_my_course} h2`, 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      )

      .fromTo([`.${styles.about_my_course} h3`, `.${styles.about_my_course} p`], 
        { opacity: 0, x: -20 }, 
        { opacity: 1, x: 0, duration: 0.6, stagger: 0.15, ease: 'power2.out' },
        '-=0.4'
      )
    }, componentRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={componentRef} className={styles.sect_formation}>
      <header className={styles.title_formation}>
        <h1>{t('formation.title')}</h1>
      </header>

      <main className={styles.area_txt}>
        <article className={styles.about_my_course}>
          <h2>{t('formation.degree')}</h2>
          <h3>{t('formation.about_course')}</h3>
          <p>{t('formation.description')}</p>
        </article>
      </main>
    </section>
  )
}