import { Capacitor } from '@capacitor/core';
import { BookOpen, LockKeyhole, Scale } from 'lucide-react';
import { messages } from '../i18n';
import type { LanguageCode } from '../types/rules';

export default function Footer({ lang, onAbout }: { lang: LanguageCode; onAbout: () => void }) {
  const t = messages(lang);
  return <footer className="footer">
    <div className="shell footer-inner">
      <div className="footer-notices">
        <p><Scale size={16} /><span>{t('independent')}</span></p>
        <p><LockKeyhole size={15} /><span>{t('privacy')} {!Capacitor.isNativePlatform() && t('caching')}</span></p>
      </div>
      <button className="text-button" type="button" onClick={onAbout}><BookOpen size={16} />{t('about')}</button>
    </div>
  </footer>;
}
