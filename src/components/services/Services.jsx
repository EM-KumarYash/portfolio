import React, { useEffect, useRef } from 'react';
import './Services.css';
import Image1 from '../../assets/service-1.svg';
import Image2 from '../../assets/service-2.svg';
import Image3 from '../../assets/service-3.svg';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const data = [
    {
        id: 1,
        image: Image1,
        title: "Backend Development",
        description: "Building production-grade REST APIs and microservices with Node.js, TypeScript and Express.js: secure authentication, background jobs, AWS (S3, SQS) and Docker, shipped through GitHub Actions CI",
    },
    {
        id: 2,
        image: Image2,
        title: "Database Design",
        description: "Designing efficient schemas, writing optimized queries, and managing migrations using PostgreSQL with Sequelize and Prisma ORM, plus Redis for caching and sessions",
    },
    {
        id: 3,
        image: Image3,
        title: "Frontend Development",
        description: "Building responsive and interactive UIs using React and TypeScript with clean component architecture and API integration",
    },
];

const Services = () => {
    const sectionRef = useRef();
    const cardsRef = useRef([]);

    useEffect(() => {
        cardsRef.current.forEach((card, i) => {
            gsap.fromTo(card,
                { opacity: 0, y: 80, scale: 0.85, rotateX: 20 },
                {
                    opacity: 1, y: 0, scale: 1, rotateX: 0,
                    duration: 0.7,
                    delay: i * 0.18,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
                }
            );
        });
    }, []);

    const handleMouseMove = (e, card) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        gsap.to(card, {
            rotateY: x * 15,
            rotateX: -y * 15,
            transformPerspective: 600,
            scale: 1.04,
            duration: 0.3,
            ease: 'power2.out',
        });
        const shimmer = card.querySelector('.services__shimmer');
        if (shimmer) {
            shimmer.style.background = `radial-gradient(circle at ${((e.clientX - rect.left) / rect.width) * 100}% ${((e.clientY - rect.top) / rect.height) * 100}%, rgba(255,255,255,0.18) 0%, transparent 60%)`;
            gsap.to(shimmer, { opacity: 1, duration: 0.2 });
        }
    };

    const handleMouseLeave = (card) => {
        gsap.to(card, {
            rotateY: 0, rotateX: 0, scale: 1,
            duration: 0.6, ease: 'elastic.out(1, 0.5)',
        });
        const shimmer = card.querySelector('.services__shimmer');
        if (shimmer) gsap.to(shimmer, { opacity: 0, duration: 0.3 });
    };

    return (
        <section ref={sectionRef} className="services container section" id="services">
            <h2 className="section__title">Services</h2>
            <div className="services__container grid">
                {data.map(({ id, image, title, description }, index) => (
                    <div
                        key={id}
                        className="services__card"
                        ref={el => cardsRef.current[index] = el}
                        style={{ opacity: 0, transformStyle: 'preserve-3d' }}
                        onMouseMove={e => handleMouseMove(e, cardsRef.current[index])}
                        onMouseLeave={() => handleMouseLeave(cardsRef.current[index])}
                    >
                        <div className="services__shimmer" />
                        <img src={image} alt='' className='services__img' width="80" />
                        <h3 className="services__title">{title}</h3>
                        <p className="services__description">{description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
