import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface Props {
  title: string;
  closeLabel: string;
  onClose: () => void;
  children: ReactNode;
  counter?: boolean;
}

export default function Modal({ title, closeLabel, onClose, children, counter = false }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const node = dialog.current;
    const previouslyFocused = document.activeElement;
    node?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      node?.close();
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, []);

  return <dialog ref={dialog} lang={counter ? 'fr' : undefined} dir={counter ? 'ltr' : undefined}
    className={counter ? 'modal counter-modal' : 'modal about-modal'} aria-labelledby="dialog-heading"
    onCancel={(event) => { event.preventDefault(); onClose(); }}>
    <div className="modal-top">
      <h2 id="dialog-heading">{title}</h2>
      <button type="button" className="icon-button modal-close" aria-label={closeLabel} title={closeLabel} onClick={onClose}><X size={23} /></button>
    </div>
    {children}
  </dialog>;
}
