import React from 'react';
import { useLanguage } from '../LanguageContext';
import { Languages, Banknote, ShieldCheck, BadgeCheck, Wrench, Handshake } from 'lucide-react';

const About: React.FC = () => {
    const { t } = useLanguage();

    return (
        <section id="about" className="about-section">
            <div className="container">
                <div className="section-header">
                    <h2 dangerouslySetInnerHTML={{ __html: t('about_title') }} />
                    <div className="section-divider"></div>
                </div>

                <div className="about-content">
                    <div className="about-image">
                        <img src="/src/assets/img/A&y (1).svg" alt="About our company" />
                    </div>
                    <div className="about-text">
                        <h3>{t('about_history')}</h3>
                        <p>{t('about_p1')}</p>
                        <p>{t('about_p2')}</p>

                        <div className="language-payment">
                            <div className="language">
                                <h4>{t('about_languages')}</h4>
                                <p>
                                    <Languages size={18} className="inline-block mr-2" />
                                    {t('about_languages_spoken')}
                                </p>
                            </div>
                            <div className="payment">
                                <h4>{t('about_payment')}</h4>
                                <div className="payment-methods">
                                    <span>
                                        <Banknote size={18} className="text-amber-500 mr-1" /> {t('about_cash')}
                                    </span>
                                    <span>
                                        <ShieldCheck size={18} className="text-amber-500 mr-1" /> {t('about_check')}
                                    </span>
                                    <span>
                                        <Banknote size={18} className="text-amber-500 mr-1" /> {t('about_zelle')}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="stats-container">
                            <div className="stat-item">
                                <h4>100%</h4>
                                <p>{t('about_satisfaction')}</p>
                            </div>
                            <div className="stat-item">
                                <h4><Wrench size={24} /></h4>
                                <p>{t('about_professionalism')}</p>
                            </div>
                            <div className="stat-item">
                                <h4><BadgeCheck size={24} /></h4>
                                <p>{t('about_quality')}</p>
                            </div>
                            <div className="stat-item">
                                <h4><Handshake size={24} /></h4>
                                <p>{t('about_trust')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
