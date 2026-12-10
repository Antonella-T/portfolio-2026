import banner from '../assets/illustrations/banner.webp';
import '../styles/components/_heroBanner.scss';
import '../styles/components/_buttons.scss';
import { ArrowRight } from 'lucide-react';

const HeroBanner = () => {
    return (
        <section className="hero-banner" id="home">
            <div className="container hero-banner__container">
                <img className="hero-banner__img" src={banner} alt=""/>

                <div className="hero-banner__content">
                    <p className="hero-banner__subtext">HI I'M</p>
                    <h1 className="hero-banner__title">Antonella Testa</h1>
                    <p className="hero-banner__subtitle">Frontend & Accessibility Developer</p>
                    <p className="hero-banner__text">I build accessible, user-friendly and thoughtful web experiences, with a focus on clean code, usability and inclusive design</p>

                    <div className="hero-banner__ctas">
                        <a href="#projects"
                           className="button-primary button-primary--dark">
                            View Projects
                            <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
                        </a>
                        <a href="#about" className="button-primary">About Me</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroBanner;
