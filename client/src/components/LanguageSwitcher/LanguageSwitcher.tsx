import { useTranslation } from 'react-i18next';
import { useState, useRef, useEffect } from 'react';
import './LanguageSwitcher.css';

const LANGUAGES = [
  { code: 'pt-BR', label: 'PT-BR', name: 'Português', flagUrl: 'https://flagcdn.com/w40/br.png' },
  { code: 'en', label: 'EN', name: 'English', flagUrl: 'https://flagcdn.com/w40/us.png' },
  { code: 'es', label: 'ES', name: 'Español', flagUrl: 'https://flagcdn.com/w40/es.png' },
  { code: 'de', label: 'DE', name: 'Deutsch', flagUrl: 'https://flagcdn.com/w40/de.png' },
  { code: 'fr', label: 'FR', name: 'Français', flagUrl: 'https://flagcdn.com/w40/fr.png' },
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const normalizedLangCode = i18n.language?.startsWith('pt') ? 'pt-BR' : (i18n.language?.split('-')[0] || 'pt-BR');
  const currentLang = LANGUAGES.find(lang => lang.code === i18n.language || lang.code === normalizedLangCode) || LANGUAGES[0];

  const handleLanguageChange = (code: string) => {
    i18n.changeLanguage(code);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="language-switcher" ref={dropdownRef}>
      <button
        className="language-switcher-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Trocar idioma"
        aria-expanded={isOpen}
      >
        <img src={currentLang.flagUrl} alt={currentLang.label} className="lang-flag-img" />
        <span className="lang-label">{currentLang.label}</span>
        <span className="lang-arrow" style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }}>▼</span>
      </button>

      {isOpen && (
        <div className="language-dropdown fade-in-up">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              className={`language-option ${currentLang.code === lang.code ? 'active' : ''}`}
              onClick={() => handleLanguageChange(lang.code)}
            >
              <img src={lang.flagUrl} alt={lang.label} className="lang-flag-img flex-shrink-0" />
              <div className="flex items-center gap-2 flex-1 whitespace-nowrap">
                <span className="font-bold tracking-wider">{lang.label}</span>
                <span className="text-[11px] text-paper-sand/60">({lang.name})</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
