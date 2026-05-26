import React from 'react';
import './Services.css';
import Image1 from '../../assets/service-1.svg'
import Image2 from '../../assets/service-2.svg'
import Image3 from '../../assets/service-3.svg'

const data = [
    {
        id: 1,
        image: Image1,
        title: "Backend Development",
        description:
            "Building production-grade REST APIs, cron-based scheduling systems, and service layers using Node.js, TypeScript, and Express.js",
    },
    {
        id: 2,
        image: Image2,
        title: "Database Design",
        description:
            "Designing efficient schemas, writing optimized queries, and managing migrations using PostgreSQL and Prisma ORM",
    },
    {
        id: 3,
        image: Image3,
        title: "Frontend Development",
        description:
            "Building responsive and interactive UIs using React and TypeScript with clean component architecture and API integration",
    },
];

const Services = () => {
    return (
        <section className="services container section" id="services">
            <h2 className="section__title">Services</h2>

            <div className="services__container grid">
                {data.map(({ id, image, title, description }) => {
                    return (
                        <div className="services__card" key={id}>
                            <img src={image} alt='' className='services__img' width="80" />

                            <h3 className="services__title">{title}</h3>
                            <p className="services__description">{description}</p>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default Services