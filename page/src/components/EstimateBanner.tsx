import React from 'react';
import { useLanguage } from '../LanguageContext';
import { Phone } from 'lucide-react';

const EstimateBanner: React.FC = () => {
    const { t } = useLanguage();

    return (
        <section className="estimate-banner">
            <div className="container">
                <div className="estimate-content">
                    <h2>{t('estimate_title')}</h2>
                    <p>{t('estimate_subtitle')}</p>
                    <div className="estimate-phones">
                        <a href="tel:8043091766" className="phone-link">
                            <Phone size={18} /> (804) 309-1766
                        </a>
                        <a href="tel:5716662473" className="phone-link">
                            <Phone size={18} /> (571) 666-2473
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EstimateBanner;
