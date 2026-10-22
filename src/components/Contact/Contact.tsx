import { useState, useEffect, useRef } from 'react'
import styles from './Contact.module.css'
import { MapPin } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { 
  SiReact, SiTypescript, SiTailwindcss, SiHtml5, SiJavascript, SiCss, SiPostgresql, SiGit, SiGithub, SiFigma, SiVercel, SiSass, SiNodedotjs, SiExpress
} from 'react-icons/si';
import { DiSqllite } from 'react-icons/di';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

interface GitHubProps {
  id: number ;
  avatar_url: string ;
  login: string;
  public_repos: number ;
  followers: number ;
  following: number ;
  created_at: string ;
  name: string ;
}

const Contact = () => {
  const { t } = useTranslation()
  const [gitData, setGitData] = useState<GitHubProps | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const share_portfolio = useRef< HTMLParagraphElement | null>(null)

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const requestMyDataGithub = async () => {
      try {
        const response = await fetch('https://api.github.com/users/santv7', {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error(`Erro na requisição: ${response.status}`);
        }

        const data: GitHubProps = await response.json();
        
        if (isMounted) {
          setGitData(data);
        }
      } catch (err: unknown) {
        if (isMounted && (err as Error).name !== 'AbortError') {
          console.error('Erro ao buscar dados do GitHub:', err instanceof Error ? err.message : err);
        }
      }
    };

    requestMyDataGithub();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (containerRef.current) {
        const links = containerRef.current.querySelectorAll(`.${styles.my_links}`);
        
        gsap.fromTo(links, 
          { 
            opacity: 0, 
            y: -50 
          }, 
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.6, 
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 75%',
              end: 'bottom 80%',
              scrub: true
            }
          }
        );
      }

      gsap.fromTo(share_portfolio.current, {
        x: -100,
        opacity: 0
      }, {
        x: 0,
        opacity: 1,
        duration: 0.76,
        ease: "power2",
        scrollTrigger : {
          trigger: share_portfolio.current,
          start: 'top 98%' ,
          end: 'top 76%',
          scrub: 1.5
        }
      })
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
    <section id='contact_sect_href' className={styles.contact_sect}>
        <header className={styles.header_contact}>
                <span className={`${styles.link_orange} ${styles.link_span_d}`}>{t('contact.links')}</span>
                <h1>{t('contact.find_me')}</h1>
                <span className={`${styles.link_orange} ${styles.link_span_m}`}>{t('contact.links')}</span>
                <div className={styles.links_wrapper}>
                    <div className={styles.two_links}>
                        <a 
                          target='_blank'
                          rel="noreferrer" 
                          href="https://github.com/santv7">
                            Github
                        </a>

                        <a 
                          target='_blank' 
                          rel="noreferrer" 
                          href="https://linkedin.com/in/viniciussant07">
                            LinkedIn
                        </a>
                    </div>

                    <div className={styles.one_links}>
                        <a 
                          target='_blank' 
                          rel="noreferrer" 
                          href="mailto:3izuna@gmail.com">
                            E-mail 
                        </a>
                    </div>
                </div>
        </header>

        <main >
            <div className={styles.container_grid}>
              <div ref={containerRef} className={styles.all_links}>
                 <a
                    id='l_link'
                    className={styles.my_links}
                    target='_blank' 
                    rel="noreferrer"
                    href="https://linkedin.com/in/viniciussant07">
                      <header className={styles.h_click}> LinkedIn<div className={styles.show_links}>{t('contact.click')}</div></header>
                      <div className={styles.show_links}>  https://linkedin.com/in/viniciussant07</div> 
                </a>
     
                 <a 
                    id='g_link'
                    className={styles.my_links}
                    href="https://github.com/santv7"
                    target='_blank'
                    rel="noreferrer">
                      <header className={styles.h_click}>Github <div className={styles.show_links}>{t('contact.click')}</div></header>
                      <div className={styles.show_links}>  https://github.com/santv7</div>
                 </a>

                 <a 
                    id='e_link'
                    className={styles.my_links}
                    href="mailto:3izuna@gmail.com"
                    target='_blank'
                    rel="noreferrer">
                      <header className={styles.h_click}> E-mail<div className={styles.show_links}>{t('contact.click')}</div></header>
                 </a>

                 <a 
                    id='y_link'
                    className={styles.my_links}
                    href="https://www.youtube.com/@vy.S17"
                    target='_blank'
                    rel="noreferrer">
                      <header className={styles.h_click}> YouTube <div className={styles.show_links}>{t('contact.click')}</div></header>
                      <div className={styles.show_links}>  https://www.youtube.com/@vy.S17</div>
                 </a>                   

                 <a 
                    id='y_link'
                    className={styles.my_links}
                    href="https://www.instagram.com/__sant_v"
                    target='_blank'
                    rel="noreferrer">
                      <header className={styles.h_click}> Instagram <div className={styles.show_links}>{t('contact.click')}</div></header>
                      <div className={styles.show_links}>  https://www.instagram.com/__sant_v</div>
                 </a>  
              <div className={styles.share_this_portfolio}>
                <p>
                   {t('contact.share_portfolio')}
                </p>
                <p ref={share_portfolio}>
                   https://sant-portfolio.vercel.app/
                </p>            
               </div>
              </div>

              {gitData ? (
                  <div className={styles.card_data}>
                    <header className={styles.h_github_data}>
                      <img className={styles.img_logo_g} src={gitData.avatar_url} alt="Logo Github"  />
                      <div>
                        <MapPin color='black' size={20} /> {t('contact.location')}
                      </div>
                    </header>
                    
                    <main className={styles.main_github_data}>
                      <p><strong>{gitData.public_repos}</strong> {t('contact.repositories')}</p>
                      <p><strong>{gitData.followers}</strong> {t('contact.followers')}</p>
                      <p><strong>{gitData.following}</strong> {t('contact.following')}</p>
                      <br />
                      <p>{t('contact.full_name')}: {gitData.name}</p>

                      <div className={styles.icons_tech}>
                        <div className={styles.tech_icons}>
                           <SiJavascript title="JavaScript" color="#F7DF1E" size={43} className={styles.js_bg} />
                           <SiTypescript title="TypeScript" color="#3178C6" size={43} />
                           <SiReact title="React" color="#61DAFB" size={43} />
                           <SiNodedotjs title="Node.js" color="#339933" size={43} />
                           <SiExpress title="Express" color="#ffffff" size={43} />
                           <SiTailwindcss title="Tailwind CSS" color="#06B6D4" size={43} />
                           <SiSass title="Sass" color="#CC6699" size={43} />
                           <DiSqllite title="SQL" color="#003B57" size={43} />
                           <SiPostgresql title="PostgreSQL" color="#4169E1" size={43} />
                           <SiHtml5 title="HTML5" color="#E34F26" size={43} />
                           <SiCss title="CSS3" color="#1572B6" size={43} />
                           <SiGit title="Git" color="#F05032" size={43} />
                           <SiGithub title="GitHub" color="#fcfdff" size={43} />
                           <SiFigma title="Figma (UI/UX)" color="#f17908" size={43} />
                           <SiVercel title="Vercel" color="#000000" size={43} />
                          </div>
                      </div>
                    </main>

                    <footer className={`${styles.footer_g} ${styles.footer_g_border}`}>
                      <p>{t('contact.since')} {gitData.created_at.substring(0, 10)}</p>
                    </footer>
                  </div>
                   ) : (
                  <div className={styles.card_data}>
                    <header className={styles.h_github_data}>
                      <div>
                        <MapPin color='black' size={18} /> {t('contact.fallback_location')}
                      </div>
                    </header>
                    <p><strong>33</strong> {t('contact.repositories')}</p>
                    <p><strong>7</strong> {t('contact.followers')}</p>
                    <p><strong>5</strong> {t('contact.following')}</p>
                  </div>
                )}
            </div>
        </main>
    </section>
    </>
  )
}

export default Contact;