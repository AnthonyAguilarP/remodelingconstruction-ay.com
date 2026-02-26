import React, { createContext, useContext, useState, useEffect } from 'react';
import { type Language, translations } from './translations';

interface LanguageContextProps {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: keyof typeof translations.en) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<Language>('en');

    useEffect(() => {
        const saved = localStorage.getItem('preferredLanguage') as Language;
        if (saved && (saved === 'en' || saved === 'es')) {
            setLanguageState(saved);
        }
    }, []);

    const setLanguage = (lang: Language) => {
        localStorage.setItem('preferredLanguage', lang);
        setLanguageState(lang);
    };

    const t = (key: keyof typeof translations.en) => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
