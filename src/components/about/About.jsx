import React, { useEffect, useRef } from 'react';
import './About.css';
import Image from '../../assets/yash.jpg';
import Resume from '../../assets/resume.pdf';
import AboutBox from './AboutBox';
import TechBubbles from '../techbubbles/TechBubbles';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const sectionRef = useRef();
    const cardRef    = useRef();
    const dataRef    = useRef();

    const downloadResume = () => window.open(Resume, '_blank');

    // Scroll entrance
    useEffect(() => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } });
        tl.fromTo(cardRef.current,  { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' })
          .fromTo(dataRef.current,  { opacity: 0, x:  60 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5');
    }, []);

    // 3D tilt on mouse move
    useEffect(() => {
        const card = cardRef.current;
        const onMove = (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 2;
            const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 2;
            gsap.to(card, { rotateY: x * 14, rotateX: -y * 14, transformPerspective: 800, duration: 0.4, ease: 'power2.out' });
        };
        const onLeave = () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.7, ease: 'elastic.out(1,0.5)' });
        card.addEventListener('mousemove', onMove);
        card.addEventListener('mouseleave', onLeave);
        return () => { card.removeEventListener('mousemove', onMove); card.removeEventListener('mouseleave', onLeave); };
    }, []);

    return (
        <section ref={sectionRef} className="about container section" id="about">
            <h2 className="section__title">About Me</h2>

            <div className="about__container grid">

                {/* ── 3D Photo Card ── */}
                <div ref={cardRef} className="about__photo-card" style={{ opacity: 0 }}>
                    <div className="about__photo-inner">
                        <img src={Image} alt="Kumar Yash" className="about__photo" />
                        <div className="about__photo-overlay" />
                    </div>

                    {/* Floating badges — all 4 corners */}
                    <div className="about__badge about__badge--tl">
                        <span className="about__badge-num">1.5+</span>
                        <span className="about__badge-txt">Years Exp</span>
                    </div>
                    <div className="about__badge about__badge--tr">
                        <span className="about__badge-icon">⚡</span>
                        <span className="about__badge-txt">Node.js</span>
                    </div>
                    <div className="about__badge about__badge--bl">
                        <span className="about__badge-num">7.5</span>
                        <span className="about__badge-txt">CGPA</span>
                    </div>
                    <div className="about__badge about__badge--br">
                        <span className="about__badge-num">Health</span>
                        <span className="about__badge-txt">SaaS</span>
                    </div>

                    {/* Decorative corner dots */}
                    <div className="about__card-dot about__card-dot--1" />
                    <div className="about__card-dot about__card-dot--2" />
                </div>

                {/* ── Text Content ── */}
                <div ref={dataRef} className="about__data grid" style={{ opacity: 0 }}>
                    <div className="about__info">
                        <p className="about__description">
                            Hello! I'm Yash, a Software Engineer based in India. I completed my B.Tech in Computer Science from Gandhi Institute of Engineering and Technology, Gunupur in 2025.<br /><br />
                            I currently work at engineersmind on HealthBus, a multi-tenant healthcare benefits &amp; claims SaaS platform, where I've merged 180+ pull requests across its microservices, React frontend and data-model package. I built its authentication system from scratch, led the fixes from two security audits, and delivered the Group Data Intake product end to end, including AI-based document classification. Previously, on Revi, a B2B SaaS CRM platform, I built a multi-step email campaign scheduling engine, an audit trail system and a campaign condition engine in Node.js and TypeScript.<br /><br />
                            Here are a few technologies I've been working with recently:
                        </p>
                        <ul className="about__list">
                            <li>TypeScript</li>
                            <li>Node.js / Express.js</li>
                            <li>React</li>
                            <li>PostgreSQL / Sequelize &amp; Prisma ORM</li>
                            <li>Redis / JWT &amp; JWE Auth</li>
                            <li>REST APIs &amp; Microservices</li>
                            <li>AWS / Docker / GitHub Actions</li>
                            <li>Application Security (OWASP)</li>
                        </ul>
                        <button className="btn" onClick={downloadResume}>Download CV</button>
                        <TechBubbles />
                    </div>
                </div>
            </div>

            <AboutBox />
        </section>
    );
};

export default About;
