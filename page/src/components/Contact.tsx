import React from 'react';
import { useLanguage } from '../LanguageContext';
import { Phone, Mail, MapPin, Clock, Facebook, MessageCircle, Banknote, ShieldCheck } from 'lucide-react';

const Contact: React.FC = () => {
    const { t } = useLanguage();

    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <div className="section-header light">
                    <h2 dangerouslySetInnerHTML={{ __html: t('contact_title') }} />
                    <div className="section-divider"></div>
                    <p>{t('contact_subtitle')}</p>
                </div>

                <div className="contact-content">
                    <div className="contact-info">
                        <h3>{t('contact_info')}</h3>
                        <div className="contact-item">
                            <div className="contact-icon">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4>{t('contact_phone')}</h4>
                                <p>(804) 309-1766</p>
                                <p>(571) 666-2473</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4>{t('contact_email')}</h4>
                                <p>calderongutierreznpdg12@gmail.com</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4>{t('contact_address')}</h4>
                                <p>3311 RITTER ST RICHMOND VA 23234</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon">
                                <Clock size={24} />
                            </div>
                            <div>
                                <h4>{t('contact_hours')}</h4>
                                <p>{t('contact_hours_value')}</p>
                            </div>
                        </div>

                        <h3>{t('contact_payment')}</h3>
                        <div className="payment-methods-large">
                            <div className="payment-method">
                                <Banknote size={24} />
                                <span>{t('about_cash')}</span>
                            </div>
                            <div className="payment-method">
                                <ShieldCheck size={24} />
                                <span>{t('about_check')}</span>
                            </div>
                            <div className="payment-method">
                                <Banknote size={24} />
                                <span>{t('about_zelle')}</span>
                            </div>
                        </div>

                        <h3>{t('contact_follow')}</h3>
                        <div className="social-links">
                            <a href="https://www.facebook.com/profile.php?id=61560234487839" target="_blank" rel="noreferrer" className="social-link">
                                <Facebook size={20} />
                            </a>
                            <a href="https://wa.me/18043091766" target="_blank" rel="noreferrer" className="social-link">
                                <MessageCircle size={20} />
                            </a>
                            <a href="https://wa.me/15716662473" target="_blank" rel="noreferrer" className="social-link">
                                <MessageCircle size={20} />
                            </a>
                        </div>
                    </div>

                    <div className="map-container">
                        <h3>{t('contact_find')}</h3>
                        <div className="map">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3164.1384499550384!2d-77.4463612!3d37.5209199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b111c81eb88fb9%3A0x7b4e3d9d2a2c5c0!2s3311%20Ritter%20St%2C%20Richmond%2C%20VA%2023234!5e0!3m2!1sen!2sus!4v1716151424000!5m2!1sen!2sus"
                                width="100%"
                                height="450"
                                style={{ border: 0 }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
