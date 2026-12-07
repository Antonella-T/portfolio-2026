import '../styles/components/_footer.scss';
import {FaArrowUp, FaEnvelope, FaGithub, FaLinkedin} from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="footer container">
            <div>
                <p className="footer__copyright">&copy; 2026 Antonella Testa. All rights reserved.</p>
            </div>

            <div className="footer__content">
                <a href="#" aria-label="LinkedIn profile" className="footer__icon-link">
                    <FaLinkedin size={22} aria-hidden="true" />
                </a>
                <a href="#" aria-label="GitHub profile" className="footer__icon-link">
                    <FaGithub size={22} aria-hidden="true" />
                </a>
                <a href="#" aria-label="Send me an email" className="footer__icon-link">
                    <FaEnvelope size={22} aria-hidden="true" />
                </a>

                <a href="#top" className="button-backToTop" aria-label="Back to top">
                    <FaArrowUp size={15} aria-hidden="true" />
                </a>
            </div>
        </footer>
    );
};

export default Footer;
