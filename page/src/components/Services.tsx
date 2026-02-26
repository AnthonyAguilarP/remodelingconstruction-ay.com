import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import cx from 'classnames';

type Tab = 'framing' | 'decks' | 'siding' | 'windows' | 'roofing';

interface ServiceTab {
    id: Tab;
    img: string;
}

const TABS: ServiceTab[] = [
    { id: 'framing', img: '/src/assets/img/4.jpg' },
    { id: 'decks', img: '/src/assets/img/5.png' },
    { id: 'siding', img: '/src/assets/img/6.png' },
    { id: 'windows', img: '/src/assets/img/7.png' },
    { id: 'roofing', img: '/src/assets/img/8.png' },
];

const CARDS = [
    { id: 'framing', img: '/src/assets/img/9.png' },
    { id: 'decks', img: '/src/assets/img/10.png' },
    { id: 'siding', img: '/src/assets/img/11.png' },
    { id: 'windows', img: '/src/assets/img/12.png' },
    { id: 'construction', img: '/src/assets/img/13.png' },
    { id: 'roofing', img: '/src/assets/img/14.jpg' },
] as const;

const Services: React.FC = () => {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState<Tab>('framing');

    return (
        <section id="services" className="services-section">
            <div className="container">
                <div className="section-header">
                    <h2 dangerouslySetInnerHTML={{ __html: t('services_title') }} />
                    <div className="section-divider"></div>
                    <p>{t('services_subtitle')}</p>
                </div>

                <div className="services-tabs">
                    <div className="tabs-nav">
                        {TABS.map((tab) => (
                            <button
                                key={tab.id}
                                className={cx('tab-btn', { active: activeTab === tab.id })}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {t(`services_${tab.id}` as keyof typeof import('../translations').translations.en)}
                            </button>
                        ))}
                    </div>

                    <div className="tab-content">
                        {TABS.map((tab) => (
                            <div
                                key={tab.id}
                                className={cx('tab-pane', { active: activeTab === tab.id })}
                            >
                                <div className="service-detail">
                                    <div className="service-image">
                                        <img src={tab.img} alt={t(`services_${tab.id}` as keyof typeof import('../translations').translations.en)} />
                                    </div>
                                    <div className="service-text">
                                        <h3>{t(`service_${tab.id}_title` as keyof typeof import('../translations').translations.en)}</h3>
                                        <p>{t(`service_${tab.id}_p1` as keyof typeof import('../translations').translations.en)}</p>
                                        <p>{t(`service_${tab.id}_p2` as keyof typeof import('../translations').translations.en)}</p>
                                        <p>{t(`service_${tab.id}_p3` as keyof typeof import('../translations').translations.en)}</p>
                                        {/* Add p4 and p5 conditionally if they exist in translations */}
                                        {['p4', 'p5'].map((pid) => {
                                            const key = `service_${tab.id}_${pid}` as keyof typeof import('../translations').translations.en;
                                            const text = t(key);
                                            return text !== key ? <p key={pid}>{text}</p> : null;
                                        })}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="services-grid">
                    {CARDS.map((card) => (
                        <div key={card.id} className="service-card">
                            <div className="service-image">
                                <img src={card.img} alt={t(`services_${card.id}` as keyof typeof import('../translations').translations.en)} />
                            </div>
                            <div className="service-content">
                                <h3>{t(`services_${card.id}` as keyof typeof import('../translations').translations.en)}</h3>
                                <p>{t(`services_${card.id}_desc` as keyof typeof import('../translations').translations.en)}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-40">
                    <a href="#contact" className="btn btn-primary" dangerouslySetInnerHTML={{ __html: `${t('services_request')} <span class="icon-right">&#8250;</span>` }} />
                </div>
            </div>
        </section>
    );
};

export default Services;
