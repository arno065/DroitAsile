import { Moon, Scale, Sun } from 'lucide-react';
import { languageNames, messages } from '../i18n';
import { languages, type LanguageCode } from '../types/rules';

interface Props {
  lang: LanguageCode;
  dark: boolean;
  onLanguage: (lang: LanguageCode) => void;
  onTheme: () => void;
  onHome: () => void;
}

export default function Header({ lang, dark, onLanguage, onTheme, onHome }: Props) {
  const t = messages(lang);
  return (
    <header className="topbar">
      <div className="shell topbar-inner">
        <button className="brand" type="button" onClick={onHome} aria-label="DroitAsile">
          <span className="brand-mark"><Scale size={23} strokeWidth={1.8} /></span>
          <bdi>Droit<span>Asile</span></bdi>
        </button>
        <div className="topbar-tools">
          <div className="language-control" role="group" aria-label={t('language')} dir="ltr">
            {languages.map((option) => (
              <button type="button" key={option} title={languageNames[option]}
                aria-label={languageNames[option]} aria-pressed={option === lang}
                onClick={() => onLanguage(option)}>{option.toUpperCase()}</button>
            ))}
          </div>
          <button type="button" className="icon-button theme-toggle" onClick={onTheme}
            aria-label={t(dark ? 'light' : 'dark')} title={t(dark ? 'light' : 'dark')}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
