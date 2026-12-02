import { ChevronRight, FileWarning, Globe2, Plane, Scale } from 'lucide-react';
import { book } from '../data';
import { messages } from '../i18n';
import { blockerIds, type BlockerId, type LanguageCode, type StatusId } from '../types/rules';

const icons = { mariage_france: Scale, mariage_etranger: Globe2, demande_consulat_origine: FileWarning, titre_voyage: Plane };

export default function BlockerSelector({ lang, status, onSelect }: { lang: LanguageCode; status: StatusId; onSelect: (id: BlockerId) => void }) {
  const t = messages(lang);
  return <section aria-labelledby="page-title">
    <h1 className="section-title" id="page-title" tabIndex={-1}>{t('blockerTitle')}</h1>
    <p className="section-hint">{t('blockerHint')}</p>
    <div className="choice-grid blocker-grid">
      {blockerIds.filter(id => Boolean(book.rules[status][id])).map(id => {
        const item = book.blockers[id];
        const Icon = icons[id];
        return <button type="button" className="choice-card" key={id} onClick={() => onSelect(id)}>
          <span className="choice-top"><span className="tile-icon sage"><Icon size={22} strokeWidth={1.8} /></span><ChevronRight className="direction-icon choice-chevron" size={19} /></span>
          <strong>{item.title[lang]}</strong><span className="choice-description">{item.description[lang]}</span>
        </button>;
      })}
    </div>
  </section>;
}
