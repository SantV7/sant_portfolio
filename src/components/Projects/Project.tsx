import { useEffect, useState, useRef, useMemo } from "react"
import Card from "./Card/Card";
import pcProject from '../../assets/img/projects/pc_project.jpeg'
import styles from './Project.module.css'
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AboutProjects from "./AboutProjects/AboutProjects";
import dashboardImage from '../../assets/img/projects/dashboard_first.png'
import financialApiImage from '../../assets/img/projects/financial_api.jpg'
import kurioImage from '../../assets/img/projects/kurio.png'
import pizzeriaImage from '../../assets/img/projects/pizzaria.png'
import spacecomImage from '../../assets/img/projects/spacecom.svg'
import uploadManagerImage from '../../assets/img/projects/upload_picture.png'
import { useTranslation } from 'react-i18next'


gsap.registerPlugin(ScrollTrigger);

interface ProjectCaseStudy {
    overview: string;
    challenges: string;
    architecture: string;
    features: string;
    results: string;
}

interface ProjectProps {
    id: number;
    image: string;
    name: string;
    description: string;
    technologies: string[];
    caseStudy: ProjectCaseStudy;
    featured?: boolean;
    githubUrl?: string;
    liveDemoUrl?: string;
}

const Project = () => {
    const { t } = useTranslation()
    const [showAllProjects, setShowAllProjects] = useState(false)
    const projectAreaRef = useRef<HTMLDivElement>(null);
    const mainBoxRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const titleTxtRef = useRef<HTMLHeadingElement>(null);
    const paragraphRef = useRef<HTMLParagraphElement>(null);
    const imgCardRef = useRef<HTMLImageElement>(null);

    const myProjects = useMemo<ProjectProps[]>(() => [
        {
            id: 1,
            image: spacecomImage,
            name: t('projects.items.spacecom.name'),
            description: t('projects.items.spacecom.description'),
            technologies: ['TypeScript', 'Node.js', 'node:test', 'Spatial grid', 'Haversine'],
            caseStudy: {
                overview: t('projects.items.spacecom.case_study.overview'),
                challenges: t('projects.items.spacecom.case_study.challenges'),
                architecture: t('projects.items.spacecom.case_study.architecture'),
                features: t('projects.items.spacecom.case_study.features'),
                results: t('projects.items.spacecom.case_study.results')
            },
            featured: true,
            githubUrl: 'https://github.com/SantV7/spacecom-encounter-detection'
        },
        {
            id: 2,
            image: kurioImage,
            name: t('projects.items.kurio.name'),
            description: t('projects.items.kurio.description'),
            technologies: ['React', 'TypeScript', 'TanStack Router', 'TanStack Query', 'Axios', 'MSW', 'Socket.IO', 'Tailwind CSS', 'shadcn/ui', 'Playwright'],
            caseStudy: {
                overview: t('projects.items.kurio.case_study.overview'),
                challenges: t('projects.items.kurio.case_study.challenges'),
                architecture: t('projects.items.kurio.case_study.architecture'),
                features: t('projects.items.kurio.case_study.features'),
                results: t('projects.items.kurio.case_study.results')
            },
            featured: true,
            githubUrl: 'https://github.com/SantV7/marketplace_de_nfts',
            liveDemoUrl: 'https://marketplace-de-nfts-azure.vercel.app/'
        },
        {
            id: 3,
            image: financialApiImage,
            name: t('projects.items.financial_api.name'),
            description: t('projects.items.financial_api.description'),
            technologies: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'JWT', 'RBAC', 'bcrypt'],
            caseStudy: {
                overview: t('projects.items.financial_api.case_study.overview'),
                challenges: t('projects.items.financial_api.case_study.challenges'),
                architecture: t('projects.items.financial_api.case_study.architecture'),
                features: t('projects.items.financial_api.case_study.features'),
                results: t('projects.items.financial_api.case_study.results')
            },
            githubUrl: 'https://github.com/SantV7/financial_api'
        },
        {
            id: 4,
            image: uploadManagerImage,
            name: t('projects.items.upload_manager.name'),
            description: t('projects.items.upload_manager.description'),
            technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Multer'],
            caseStudy: {
                overview: t('projects.items.upload_manager.case_study.overview'),
                challenges: t('projects.items.upload_manager.case_study.challenges'),
                architecture: t('projects.items.upload_manager.case_study.architecture'),
                features: t('projects.items.upload_manager.case_study.features'),
                results: t('projects.items.upload_manager.case_study.results')
            },
            githubUrl: 'https://github.com/SantV7/upload_manager',
            liveDemoUrl: 'https://upload-maneger.vercel.app/'
        },
        {
            id: 5,
            image: dashboardImage,
            name: t('projects.items.dashboard.name'),
            description: t('projects.items.dashboard.description'),
            technologies: ['React', 'JavaScript', 'GSAP', 'REST APIs'],
            caseStudy: {
                overview: t('projects.items.dashboard.case_study.overview'),
                challenges: t('projects.items.dashboard.case_study.challenges'),
                architecture: t('projects.items.dashboard.case_study.architecture'),
                features: t('projects.items.dashboard.case_study.features'),
                results: t('projects.items.dashboard.case_study.results')
            },
            githubUrl: 'https://github.com/SantV7/dashboard-coins',
            liveDemoUrl: 'https://dashboard-coins.vercel.app/'
        },
        {
            id: 6,
            image: pizzeriaImage,
            name: t('projects.items.pizzeria.name'),
            description: t('projects.items.pizzeria.description'),
            technologies: ['React', 'Vite', 'CSS', 'React Icons'],
            caseStudy: {
                overview: t('projects.items.pizzeria.case_study.overview'),
                challenges: t('projects.items.pizzeria.case_study.challenges'),
                architecture: t('projects.items.pizzeria.case_study.architecture'),
                features: t('projects.items.pizzeria.case_study.features'),
                results: t('projects.items.pizzeria.case_study.results')
            },
            githubUrl: 'https://github.com/SantV7/pizzaria',
            liveDemoUrl: 'https://pizzaria-zeta-six.vercel.app/'
        }
    ], [t]);

    const [data, SetData] = useState<string>('') ;

    useEffect(() => {
        let animationFrameId: number ;
        let lastSecond = -1 ;

        const updateClock = () => {
            const newD = new Date() ;
            const seconds = newD.getSeconds() ;

            if (seconds !== lastSecond) {
                lastSecond = seconds ;
                const hour = newD.getHours() ;
                const minutes = newD.getMinutes() ;

                const hStr = hour.toString().padStart(2, '0') ;
                const mStr = minutes.toString().padStart(2, '0') ;
                const sStr = seconds.toString().padStart(2, '0') ;

                SetData(`${hStr}:${mStr}:${sStr}h`) ;
            }

            animationFrameId = requestAnimationFrame(updateClock) ;
        } ;

        animationFrameId = requestAnimationFrame(updateClock)
        return () => cancelAnimationFrame(animationFrameId)
    }, [])

    useEffect(() => {
        const ctx = gsap.context(() => {
            const commonScrollTrigger = {
                trigger: projectAreaRef.current,
                start: 'top 63%', 
                toggleActions: 'play none none none' 
            };

            gsap.fromTo(mainBoxRef.current, {
                opacity: 0,
                scale: 0.9,
                y: 20
            }, {
                ease: 'power2.out', 
                duration: 0.5,
                y: 0,
                opacity: 1,
                scale: 1,
                scrollTrigger: commonScrollTrigger
            })

            gsap.fromTo([listRef.current, titleTxtRef.current], {
                x: (index) => index === 0 ? -130 : -110,
                opacity: 0,
            }, {
                x: 0, 
                delay: (index) => index === 0 ? 0.2 : 0, 
                opacity: 1,
                duration: (index) => index === 0 ? 0.67 : 0.68,
                scrollTrigger: commonScrollTrigger
            })

            gsap.fromTo(paragraphRef.current, {
                x: -120,
                opacity: 0,
                scale: 0.9
            }, {
                x: 0, 
                opacity: 1,
                scale: 1,
                duration: 0.65,
                scrollTrigger: commonScrollTrigger
            })

            gsap.fromTo(imgCardRef.current, {
                x: 100,
                opacity: 0,
            }, {
                x: 0,
                opacity: 1,
                duration: 0.85,
                scrollTrigger: commonScrollTrigger
            })
        }, projectAreaRef);

        return () => ctx.revert();
    }, [])

  return (
    <>
    <section ref={projectAreaRef} id="project_area" className={styles.project_sect}>
        <div className={styles.card_intro}>
          <div ref={mainBoxRef}  className={styles.card_intro_flex}>
            <div className={styles.aten}>
              <div className={styles.box_info}>
                <header>
                  <div ref={listRef}>
                    <h3>{t('projects.badge_responsive')}</h3>
                    <h3>{t('projects.design')}</h3>
                    <h3>{t('projects.badge_functional')}</h3>
                  </div>
                  <div>
                    <h3 className={styles.font_orange}>{data}</h3>
                  </div>
                </header>
                <h3 ref={titleTxtRef} className={styles.main_title_card}>
                    {t('projects.title')}</h3>
                <div className={styles.context_paragraph}>
                  <p ref={paragraphRef}>{t('projects.description')}
                 </p>
                </div>
              </div>
              <div ref={imgCardRef} className={styles.img_older_pc}>
                <img src={pcProject} alt="old pc" />
              </div>
            </div>
          </div>
        </div>

        <div className={`${styles.sect_view_projects} ${showAllProjects ? styles.show_all : ''}`}>
            {myProjects.map((itemP) => (
              <Card
                 key={itemP.id}
                 id={itemP.id}
                 imgP={itemP.image}
                 nameP={itemP.name}
                 descP={itemP.description}
                 technologies={itemP.technologies}
                 caseStudy={itemP.caseStudy}
                 featured={itemP.featured ?? false}
                 githubUrl={itemP.githubUrl}
                 liveDemoUrl={itemP.liveDemoUrl}
              />
            ))}
        </div>
        <button
          type="button"
          className={styles.show_more_btn}
          aria-expanded={showAllProjects}
          onClick={() => setShowAllProjects(!showAllProjects)}
        >
          {showAllProjects ? t('projects.show_less') : t('projects.show_more')}
        </button>
        <AboutProjects />
    </section>
    </>
  )
}

export default Project;