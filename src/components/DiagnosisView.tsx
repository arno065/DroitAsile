import { BookOpen, Building2, ClipboardList, TriangleAlert } from 'lucide-react';
import { book } from '../data';
import { messages } from '../i18n';
import type { BlockerId, LanguageCode, RuleEntry } from '../types/rules';
import Sources from './Sources';

export default function DiagnosisView({ lang, blocker, rule, onCounter }: { lang: LanguageCode; blocker: BlockerId; rule: RuleEntry; onCounter: () => void }) {
  const t = messages(lang);
  return <section className="diagnosis" aria-labelledby="page-title">
    <h1 className="section-title" id="page-title" tabIndex={-1}>{book.blockers[blocker].title[lang]}</h1>
    <div className="diagnosis-grid">
      <section className="result-card"><h2><Building2 size={20} />{t('authority')}</h2><p>{rule.authority[lang]}</p></section>
      <section className="result-card caution"><h2><TriangleAlert size={20} />{t('alert')}</h2><p>{rule.alert[lang]}</p></section>
    </div>
    <section className="result-card steps"><h2><ClipboardList size={20} />{t('actions')}</h2>
      <ol>{rule.steps.map((step, index) => <li key={step.fr}><span aria-hidden="true">{(index + 1).toLocaleString(lang)}</span>{step[lang]}</li>)}</ol>
    </section>
    <button type="button" className="primary-button" onClick={onCounter}><BookOpen size={20} /><span>{t('counter')}</span></button>
    <details className="diagnosis-sources"><summary>{t('sources')}</summary><Sources ids={rule.sources} /></details>
  </section>;
}
