import avatar from '../assets/illustrations/avatar.png';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import '../styles/components/_header.scss';
import '../styles/components/_buttons.scss';
import { useState } from 'react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(prev => !prev);
    };

    return (
        <header className="header">
            <div className="container header-container">
                <button type={"button"}
                        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        className="header-burger-menu"
                        aria-expanded={isMenuOpen}
                        aria-controls="main-navigation"
                        onClick={toggleMenu}>
                    {isMenuOpen ? (
                        <X size={25} strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                        <Menu size={25} strokeWidth={1.5} aria-hidden="true" />
                    )}
                </button>

                <a href="#home" className="header-logo">
                    <img src={avatar} alt="" />
                    <span>Antonella Testa</span>
                </a>

                <nav className={`header-navigation ${isMenuOpen ? 'is-open' : ''}`}
                     aria-label="Main navigation"
                     id="main-navigation">
                    <ul>
                        <li><a href="#home" aria-current="location">Home</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </nav>

                <a href="#" className="header-resume button-primary">
                    Resume
                    <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
            </div>
        </header>
    );
};

export default Header;
