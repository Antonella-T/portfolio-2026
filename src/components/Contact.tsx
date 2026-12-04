import '../styles/components/_contact.scss';
import { FaEnvelope } from 'react-icons/fa';

const Contact = () => {
    return (
        <section className="contact" id="contact">
            <h2 className="contact__title">Let's Connect</h2>

            <div className="contact__content">
                <p>Have a project, opportunity or just want to say hi!</p>

                <a href="#" className="button-primary button-primary--dark contact__btn">
                    Get in touch
                    <FaEnvelope size={18} aria-hidden="true" />
                </a>
            </div>
        </section>
    );
};

export default Contact;
