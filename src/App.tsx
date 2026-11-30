import Welcome from './components/Welcome/Welcome'
import './style/global.css'
import introBg from './assets/video/pixel_intro.mp4'
import { useEffect, useState } from 'react';
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AboutMe from './components/AboutMe/AboutMe'
import styles from './components/Welcome/welcome.module.css'
import Error404 from './components/error/Error404'
import Lenis from '@studio-freight/lenis'
import Project from './components/Projects/Project'
import Github from './components/github/Github';
import { FormationData } from './components/Formation/FormationData';
import Contact from './components/Contact/Contact';
import { animate, scrambleText } from 'animejs';
import { useTranslation } from 'react-i18next';
import { Trans } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const { t, i18n } = useTranslation()
  const [isPageNotFound, setIsPageNotFound] = useState<boolean>(false)
  const [showMenu, setShowMenu] = useState<boolean>(false)
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const language = i18n.resolvedLanguage

  useEffect(() => {
    if (window.location.pathname !== '/') {
      setIsPageNotFound(true)
    }
  }, [])

  useEffect(() => {
    const scrambleAnimation = animate('.scramble-target', {
      innerHTML: scrambleText({
        chars: 'uppercase',
        from: 'left',
      }),
      duration: 4000,
      delay: 1050,
      easing: 'linear',
    })

    return () => {
      scrambleAnimation.cancel()
    }
  }, [language])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
    })

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    const ctx = gsap.context(() => {
      gsap.fromTo('#welcome_msg_gsap', {
        y: -125,
        opacity: 0
      }, {
        duration: 1.35,
        opacity: 1,
        y: 0,
        ease: 'sine.out'
      })

      gsap.fromTo('#hi_there', {
        opacity: 0
      }, {
        delay: 1.45,
        duration: 1.21,
        opacity: 1,
        ease: 'power2.out',
      })        

      gsap.fromTo('.welcome_apresentation', {
        x: -110,
        opacity: 0
      }, {
        duration: 1.44,
        opacity: 1,
        x: 0,
        ease: 'power2.out'
      })    

      gsap.to("#bg-video", {
        scrollTrigger: {
          trigger: "#intro-video", 
          start: "top top",
          end: "bottom top", 
          scrub: true
        },
        y: 150,
        ease: "none"
      });

      const timeLine = gsap.timeline();

      timeLine.fromTo('#scroll_wellcome_gsap', 
        { y: -50, opacity: 0, scale: 1.5 }, 
        { y: 0, delay: 0.85, opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" }
      )
      
      timeLine.to('#scroll_wellcome_gsap', {
        y: 25,
        duration: 1.12, 
        repeat: -1,
        yoyo: true, 
        ease: 'power1.inOut'
      })
    })


    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      ctx.revert(); 
    }
  }, [])
  
  const toolTipActive = () => { if (!showMenu) setIsHovered(true) }
  const toolTipAllowed = () => { setIsHovered(false) }

  return (
    <div>
      {isPageNotFound ? (
        <Error404 />
      ) : (
        <>
          <Welcome showMenu={showMenu} setShowMenu={setShowMenu} />
          
          <section id='intro-video'>
            <video preload='auto' autoPlay muted loop playsInline id='bg-video'>
              <source type='video/mp4' src={introBg}/>
            </video>
            
            <div id='welcome_msg'>
              <div className='intro_tag' id='hi_there'>👾 {t('welcome.greeting')}</div>
              <h1 id='welcome_msg_gsap'>{t('welcome.title_welcome')} <span id='port_shadow' className="portfolio">{t('welcome.title_portfolio')}</span></h1>

              <p className='welcome_apresentation' id='max_msg_ap'> 
                <Trans
                  key={language}
                  i18nKey="welcome.description"
                  components={[
                    <span className="portfolio scramble-target" />,
                    <span style={{color: "orange"}} />,
                    <span className="portfolio scramble-target" />,
                    <span id="opp" className="scramble-target" />,
                    <span id="opp" />
                  ]}
                />
              </p>
          
              <p className='welcome_apresentation' id='created_date'>{t('welcome.created_in')}</p>
            </div>

            <div className={styles.scroller_indicator}>
              <div className={`${styles['tooltip-message']} ${isHovered ? styles.visible : ''}`}>  
                {t('welcome.tooltip')}
              </div>

              <h1 id='scroll_wellcome_gsap' className={styles.scroll_wellcome} 
                onMouseEnter={() => toolTipActive()} 
                onMouseLeave={() => toolTipAllowed()}>
                {t('welcome.scroll_down')}
              </h1>
            </div>
          </section>

          <AboutMe />
          <Project />
          <Github />
          <FormationData />
          <Contact />
        </>
      )}
    </div>
  )
}

export default App