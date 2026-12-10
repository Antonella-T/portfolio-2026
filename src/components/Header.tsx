import avatar from '../assets/illustrations/avatar.webp';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import '../styles/components/_header.scss';
import '../styles/components/_buttons.scss';
import { useState, useRef, useEffect } from 'react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!isMenuOpen) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isMenuOpen]);

    const toggleMenu = () => {
        setIsMenuOpen(prev => !prev);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const closeMenuAndRestoreFocus = () => {
        closeMenu();
        menuButtonRef.current?.focus();
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
        if (event.key === 'Escape' && isMenuOpen) {
            closeMenuAndRestoreFocus();
        }
    };

    return (
        <>
            {isMenuOpen && (
                <div
                    className="header-overlay"
                    onClick={closeMenuAndRestoreFocus}
                    aria-hidden="true"
                />
            )}

            <header className="header" onKeyDown={handleKeyDown} id="top" tabIndex={-1}>
                <div className="container header-container">
                    <button type={"button"}
                            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                            className="header-burger-menu"
                            aria-expanded={isMenuOpen}
                            aria-controls="main-navigation"
                            onClick={toggleMenu}
                            ref={menuButtonRef}>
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
                            <li>
                                <a href="#home"
                                   aria-current="location"
                                   onClick={closeMenu}>
                                   Home
                                </a>
                            </li>
                            <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
                            <li><a href="#about" onClick={closeMenu}>About</a></li>
                            <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
                        </ul>
                    </nav>

                    <a href="#" className="header-resume button-primary">
                        Resume
                        <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                </div>
            </header>
        </>
    );
};

export default Header;
