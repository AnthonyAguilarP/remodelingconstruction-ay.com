import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import cx from 'classnames';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const CATEGORIES = ['all', 'framing', 'decks', 'siding', 'windows', 'roofing'] as const;
type Category = typeof CATEGORIES[number];

const GALLERY_ITEMS = [
    { id: 1, category: 'framing', img: '/src/assets/img/15.png', titleKey: 'gallery_residential_framing' },
    { id: 2, category: 'decks', img: '/src/assets/img/16.png', titleKey: 'gallery_custom_deck' },
    { id: 3, category: 'siding', img: '/src/assets/img/17.png', titleKey: 'gallery_modern_siding' },
    { id: 4, category: 'windows', img: '/src/assets/img/18.png', titleKey: 'gallery_efficient_windows' },
    { id: 5, category: 'roofing', img: '/src/assets/img/19.png', titleKey: 'gallery_residential_roof' },
    { id: 6, category: 'framing', img: '/src/assets/img/20.png', titleKey: 'gallery_commercial_framing' },
    { id: 7, category: 'decks', img: '/src/assets/img/21.png', titleKey: 'gallery_deck_pergola' },
    { id: 8, category: 'siding', img: '/src/assets/img/22.png', titleKey: 'gallery_classic_siding' },
] as const;

const Gallery: React.FC = () => {
    const { t } = useLanguage();
    const [filter, setFilter] = useState<Category>('all');
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const filteredItems = filter === 'all'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === filter);

    const openLightbox = (id: number) => {
        const index = filteredItems.findIndex((i) => i.id === id);
        setLightboxIndex(index);
    };

    const closeLightbox = () => setLightboxIndex(null);

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (lightboxIndex !== null) {
            setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
        }
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (lightboxIndex !== null) {
            setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
        }
    };

    return (
        <section id="gallery" className="gallery-section">
            <div className="container">
                <div className="section-header">
                    <h2 dangerouslySetInnerHTML={{ __html: t('gallery_title') }} />
                    <div className="section-divider"></div>
                    <p>{t('gallery_subtitle')}</p>
                </div>

                <div className="gallery-filter">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            className={cx('filter-btn', { active: filter === cat })}
                            onClick={() => setFilter(cat)}
                        >
                            {t(`gallery_${cat}` as keyof typeof import('../translations').translations.en) !== `gallery_${cat}`
                                ? t(`gallery_${cat}` as keyof typeof import('../translations').translations.en)
                                : (cat === 'all' ? t('gallery_all') : t(`services_${cat}` as keyof typeof import('../translations').translations.en))}
                        </button>
                    ))}
                </div>

                <div className="gallery-grid">
                    {filteredItems.map((item) => (
                        <div
                            key={item.id}
                            className="gallery-item"
                            onClick={() => openLightbox(item.id)}
                        >
                            <img src={item.img} alt={t(item.titleKey as keyof typeof import('../translations').translations.en)} />
                            <div className="gallery-overlay">
                                <h3>{t(item.titleKey as keyof typeof import('../translations').translations.en)}</h3>
                                <p>{t('gallery_location')}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {lightboxIndex !== null && (
                    <div className="lightbox" style={{ display: 'block' }} onClick={closeLightbox}>
                        <span className="lightbox-close" onClick={closeLightbox}>
                            <X size={40} />
                        </span>
                        <img
                            className="lightbox-content"
                            src={filteredItems[lightboxIndex].img}
                            alt="Lightbox"
                            onClick={(e) => e.stopPropagation()}
                        />
                        <div className="lightbox-caption">
                            {t(filteredItems[lightboxIndex].titleKey as keyof typeof import('../translations').translations.en)}
                        </div>
                        <button className="lightbox-prev" onClick={prevImage}>
                            <ChevronLeft size={24} />
                        </button>
                        <button className="lightbox-next" onClick={nextImage}>
                            <ChevronRight size={24} />
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Gallery;
