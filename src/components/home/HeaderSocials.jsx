import React from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiLinktree } from 'react-icons/si';
import './HeaderSocials.css';

const socials = [
    {
        icon: FaGithub,
        href: 'https://github.com/kumaryash-24',
        label: 'GitHub',
        color: '#fff',
    },
    {
        icon: FaLinkedinIn,
        href: 'https://www.linkedin.com/in/kumar-yash-592973227',
        label: 'LinkedIn',
        color: '#0a66c2',
    },
    {
        icon: SiLinktree,
        href: 'https://linktr.ee/kumaryash24',
        label: 'Linktree',
        color: '#43e55e',
    },
];

const HeaderSocials = () => {
    return (
        <div className='home__socials'>
            {socials.map(({ icon: Icon, href, label, color }) => (
                <a
                    key={label}
                    href={href}
                    className='home__social-link'
                    target='_blank'
                    rel='noreferrer'
                    aria-label={label}
                    style={{ '--social-color': color }}
                >
                    <Icon />
                    <span className='home__social-label'>{label}</span>
                </a>
            ))}
        </div>
    );
};

export default HeaderSocials;
