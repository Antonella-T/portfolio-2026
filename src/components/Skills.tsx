import '../styles/components/_skills.scss';
import { FaReact, FaUniversalAccess, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaFigma } from 'react-icons/fa';

const Skills = () => {
    return (
        <section className="skills" id="skills">
            <h2 className="skills__title">Skills</h2>

            <ul className="skills__content">
                <li className="skills__item">
                    <FaReact size={30} aria-hidden="true" color="#61DAFB"/>
                    React
                </li>
                <li className="skills__item">
                    <FaHtml5 size={30} aria-hidden="true" color="#E34F26" />
                    HTML
                </li>
                <li className="skills__item">
                    <FaCss3Alt size={30} aria-hidden="true" color="#1572B6" />
                    CSS
                </li>
                <li className="skills__item">
                    <FaGitAlt size={30} aria-hidden="true" color="#F05032" />
                    Git
                </li>
                <li className="skills__item">
                    <FaGithub size={30} aria-hidden="true" color="#181717" />
                    GitHub
                </li>
                <li className="skills__item">
                    <FaFigma size={30} aria-hidden="true" color="#61DAFB" />
                    Figma
                </li>
                <li className="skills__item">
                    <FaUniversalAccess size={30} aria-hidden="true" color="#0066CC" />
                    Accessibility
                </li>
            </ul>
        </section>
    );
};

export default Skills;
