import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import cx from 'classnames';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
    const { language, setLanguage, t } = useLanguage();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="header">
            <div className="container header-container">
                <div className="logo">
                    <a href="#home">
                        <img src="/src/assets/img/A&y (1).svg" alt="A&Y REMODELING CONSTRUCTION Logo" className="logo-image" />
                    </a>
                </div>

                <nav className="desktop-nav">
                    <div className="language-switcher">
                        <button
                            className={cx('language-btn', { active: language === 'en' })}
                            onClick={() => setLanguage('en')}
                        >
                            EN
                        </button>
                        <button
                            className={cx('language-btn', { active: language === 'es' })}
                            onClick={() => setLanguage('es')}
                        >
                            ES
                        </button>
                    </div>
                    <a href="#home" className="nav-link">
                        {t('nav_home')}
                    </a>
                    <a href="#about" className="nav-link">
                        {t('nav_about')}
                    </a>
                    <a href="#services" className="nav-link">
                        {t('nav_services')}
                    </a>
                    <a href="#gallery" className="nav-link">
                        {t('nav_gallery')}
                    </a>
                    <a href="#contact" className="nav-link">
                        {t('nav_contact')}
                    </a>
                </nav>

                <div className="mobile-controls">
                    <div className="language-switcher">
                        <button
                            className={cx('language-btn', { active: language === 'en' })}
                            onClick={() => setLanguage('en')}
                        >
                            EN
                        </button>
                        <button
                            className={cx('language-btn', { active: language === 'es' })}
                            onClick={() => setLanguage('es')}
                        >
                            ES
                        </button>
                    </div>
                    <button
                        className="mobile-menu-btn"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            <nav className={cx('mobile-nav', { hidden: !isMobileMenuOpen })}>
                <a href="#home" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    {t('nav_home')}
                </a>
                <a href="#about" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    {t('nav_about')}
                </a>
                <a href="#services" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    {t('nav_services')}
                </a>
                <a href="#gallery" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    {t('nav_gallery')}
                </a>
                <a href="#contact" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    {t('nav_contact')}
                </a>
            </nav>
        </header>
    );
};

export default Header;
