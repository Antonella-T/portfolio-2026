import '../styles/components/_buttons.scss';
import '../styles/components/_about.scss';
import about from '../assets/illustrations/about-me.webp';
import {MapPin, Laptop} from 'lucide-react';

const About = () => {
    return (
        <section className="about container" id="about">
            <div className="about__container">
                <div className="about__content">
                    <h2 className="about__title">About Me</h2>
                    <p>I'm a Frontend Developer based in Ireland, passionate about creating accessible, intuitive and inclusive digital experiences.</p>
                    <p>I enjoy bringing designs to life through clean, maintainable code, combining attention to detail with a user-centred approach. I'm particularly interested in web accessibility, responsive design and building reusable components that make the web a better place for everyone.</p>
                    <p>Outside of coding, you'll usually find me travelling, taking photos, exploring new coffee shops or spending time with my three cats.</p>

                    <div className="pill-container">
                        <span className="pill">
                            <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />
                            Based in Ireland
                        </span>
                        <span className="pill pill--green">
                            <Laptop size={18} strokeWidth={1.5} aria-hidden="true" />
                            Open to work
                        </span>
                    </div>
                </div>

                <img src={about} className="about__img" alt=""/>
            </div>
        </section>
    );
};

export default About;
