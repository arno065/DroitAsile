import { ChevronRight, Clock3, FileText, Fingerprint, ShieldCheck, ShieldHalf } from 'lucide-react';
import { book } from '../data';
import { messages } from '../i18n';
import { statusIds, type LanguageCode, type StatusId } from '../types/rules';

const icons = { refugie_statutaire: ShieldCheck, protection_subsidiaire: ShieldHalf, protection_temporaire: Clock3, demandeur_asile: FileText, naturalise_ex_refugie: Fingerprint };
const tones = ['sage', 'moss', 'amber', 'slate', 'olive'];

export default function StatusSelector({ lang, onSelect }: { lang: LanguageCode; onSelect: (id: StatusId) => void }) {
  const t = messages(lang);
  return <section aria-labelledby="page-title">
    <h2 className="section-title" id="page-title" tabIndex={-1}>{t('statusTitle')}</h2>
    <p className="section-hint">{t('statusHint')}</p>
    <div className="choice-grid">
      {statusIds.map((id, index) => {
        const Icon = icons[id];
        const item = book.statuses[id];
        return <button type="button" className="choice-card" key={id} onClick={() => onSelect(id)}>
          <span className="choice-top"><span className={'tile-icon ' + tones[index]}><Icon size={22} strokeWidth={1.8} /></span><ChevronRight className="direction-icon choice-chevron" size={19} /></span>
          <strong>{item.title[lang]}</strong><span className="choice-description">{item.description[lang]}</span>
        </button>;
      })}
    </div>
  </section>;
}
