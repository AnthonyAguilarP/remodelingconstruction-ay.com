import React from 'react';
import { useLanguage } from '../LanguageContext';

const Footer: React.FC = () => {
    const { t } = useLanguage();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-logo">
                        <h2><span className="gold-text">A&Y</span> REMODELING CONSTRUCTION</h2>
                        <p>{t('footer_slogan')}</p>
                    </div>
                    <div className="footer-copyright">
                        <p>&copy; {currentYear} A&Y REMODELING CONSTRUCTION. {t('footer_rights')}</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
