import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';
import cx from 'classnames';

const IMAGES = [
    '/src/assets/img/2.png',
    '/src/assets/img/3.png',
    '/src/assets/img/1.png',
];

const Hero: React.FC = () => {
    const { t } = useLanguage();
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % IMAGES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % IMAGES.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + IMAGES.length) % IMAGES.length);

    return (
        <section id="home" className="hero-section">
            <div className="carousel-container">
                <div className="carousel">
                    {IMAGES.map((img, idx) => (
                        <div
                            key={idx}
                            className={cx('carousel-slide', { active: currentSlide === idx })}
                        >
                            <img src={img} alt={`Slide ${idx + 1}`} />
                        </div>
                    ))}
                </div>

                <button className="carousel-btn prev-btn" onClick={prevSlide}>
                    &lt;
                </button>
                <button className="carousel-btn next-btn" onClick={nextSlide}>
                    &gt;
                </button>

                <div className="carousel-dots">
                    {IMAGES.map((_, idx) => (
                        <span
                            key={idx}
                            className={cx('dot', { active: currentSlide === idx })}
                            onClick={() => setCurrentSlide(idx)}
                        />
                    ))}
                </div>
            </div>

            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <div className="hero-text">
                    <h1 dangerouslySetInnerHTML={{ __html: t('hero_title') }} />
                    <p>{t('hero_subtitle')}</p>
                    <div className="hero-buttons">
                        <a href="#contact" className="btn btn-primary">
                            {t('hero_btn_estimate')} <span className="icon-right">&#8250;</span>
                        </a>
                        <a href="#services" className="btn btn-secondary">
                            {t('hero_btn_services')}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
