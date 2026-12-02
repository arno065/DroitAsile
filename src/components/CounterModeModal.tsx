import { useRef, useState } from 'react';
import { Clipboard } from '@capacitor/clipboard';
import { Check, Copy, Scale } from 'lucide-react';
import { book } from '../data';
import { messages } from '../i18n';
import type { RuleEntry } from '../types/rules';
import Modal from './Modal';
import Sources from './Sources';

export default function CounterModeModal({ rule, onClose }: { rule: RuleEntry; onClose: () => void }) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'manual'>('idle');
  const manual = useRef<HTMLTextAreaElement>(null);
  const title = 'Référence juridique — Mode Guichet';
  const notice = messages('fr')('independent');
  const text = [
    title.toUpperCase(), rule.counter.title, ...rule.counter.paragraphs,
    rule.sources.map(id => { const { title, url } = book.sources[id]; return title + ' — ' + url; }).join('\n'),
    notice,
  ].join('\n\n');

  async function copy() {
    try {
      await Clipboard.write({ string: text });
      setCopyState('copied');
    } catch {
      setCopyState('manual');
      requestAnimationFrame(() => { manual.current?.focus(); manual.current?.select(); });
    }
  }

  return <Modal title={title} closeLabel="Fermer le Mode Guichet" onClose={onClose} counter>
    <div className="counter-content">
      <span className="tile-icon sage"><Scale size={24} /></span>
      <h3>{rule.counter.title}</h3>
      {rule.counter.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <h4>Sources juridiques</h4>
      <Sources ids={rule.sources} />
      <p className="counter-notice">{notice}</p>
      {copyState === 'manual' && <label className="manual-copy">Sélectionnez et copiez le texte ci-dessous.<textarea ref={manual} readOnly value={text} rows={6} /></label>}
    </div>
    <div className="counter-actions">
      <button className="primary-button" type="button" onClick={() => void copy()}>
        {copyState === 'copied' ? <Check size={19} /> : <Copy size={19} />}
        {copyState === 'copied' ? 'Copié' : 'Copier le texte juridique'}
      </button>
      <span className="sr-only" role="status">{copyState === 'copied' ? 'Texte copié dans le presse-papiers' : ''}</span>
    </div>
  </Modal>;
}
