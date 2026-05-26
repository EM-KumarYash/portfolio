import React from 'react';
import './Home.css';
import Me from '../../assets/yash.jpg';
import HeaderSocials from './HeaderSocials';
import ScrollDown from './ScrollDown';
import Shapes from './Shapes';

const Home = () => {
    return (
        <section className="home container" id='home'>
            <div className="intro">
                <img src={Me} alt="Kumar Yash" className='home__img' width='120' style={{ borderRadius: '50%', objectFit: 'cover', height: '120px', objectPosition: 'center 10%' }} />
                <h1 className="home__name">Kumar Yash</h1>
                <span className="home__education">Associate Software Engineer</span>

                <HeaderSocials />

                <a href="#contact" className="btn"> Contact Me</a>

                <ScrollDown />
            </div>

            <Shapes />
        </section>
    )
}

export default Home