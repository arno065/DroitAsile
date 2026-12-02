import { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { ChevronLeft, ChevronRight, Check, FileText, Scale } from 'lucide-react';
import { book } from './data';
import { isRtl, messages } from './i18n';
import { languages, type BlockerId, type LanguageCode, type StatusId } from './types/rules';
import Header from './components/Header';
import StatusSelector from './components/StatusSelector';
import BlockerSelector from './components/BlockerSelector';
import DiagnosisView from './components/DiagnosisView';
import CounterModeModal from './components/CounterModeModal';
import Modal from './components/Modal';
import Footer from './components/Footer';
import Sources from './components/Sources';

const read = (key: string) => {
  try { return localStorage.getItem('droitasile-' + key); } catch { return null; }
};
const save = (key: string, value: string) => {
  try { localStorage.setItem('droitasile-' + key, value); } catch { /* Storage is optional. */ }
};

type Route = { status?: StatusId; blocker?: BlockerId };
const routeKey = 'droitasileRoute';
const routes = new Map<string, Route>();
let nextRoute = 0;
const session = Date.now().toString(36);

function getRoute(): Route {
  return routes.get(window.history.state?.[routeKey]) ?? {};
}

function focusPage() {
  window.scrollTo(0, 0);
  requestAnimationFrame(() => document.getElementById('page-title')?.focus({ preventScroll: true }));
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => languages.find(item => item === read('lang')) ?? 'fr');
  const [dark, setDark] = useState(() => {
    const theme = read('theme');
    return theme ? theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [{ status, blocker }, setRoute] = useState<Route>(getRoute);
  const [modal, setModal] = useState<'about' | 'counter' | null>(null);
  const t = messages(lang);
  const rule = status && blocker ? book.rules[status][blocker] : undefined;
  const stage = rule ? 2 : status ? 1 : 0;
  const steps = ['status', 'situation', 'diagnosis'] as const;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl(lang) ? 'rtl' : 'ltr';
    save('lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    save('theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    function restore() {
      setModal(null);
      setRoute(getRoute());
      focusPage();
    }
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);

  function go(next: Route) {
    const id = session + '-' + ++nextRoute;
    routes.set(id, next);
    history.pushState({ [routeKey]: id }, '');
    setRoute(next);
    focusPage();
  }

  function goBackTo(step: number) {
    if (step < stage) history.go(step - stage);
  }

  const isNative = Capacitor.isNativePlatform();
  return <div className="app" lang={lang} dir={isRtl(lang) ? 'rtl' : 'ltr'}>
    <a className="skip-link" href="#content">{t('skip')}</a>
    <Header lang={lang} dark={dark} onLanguage={setLang} onTheme={() => setDark(!dark)} onHome={() => goBackTo(0)} />
    <main className="shell main-content" id="content">
      {!status && <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="hero-kicker">{t('subtitle')}</p>
          <h1 id="hero-title">{t('hero').split('\n').map((line, index) => index ? <em key={line}>{line}</em> : <span key={line}>{line} </span>)}</h1>
          <p className="hero-intro">{t('intro')}</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-outer" /><div className="orbit orbit-inner" />
          <div className="art-file"><FileText size={31} strokeWidth={1.25} /></div>
          <div className="art-scale"><Scale size={83} strokeWidth={1.15} /></div>
          <div className="art-check"><Check size={26} strokeWidth={1.8} /></div>
        </div>
      </section>}
      <nav className="progress" aria-label={t('progress')}>
        <ol>{steps.map((key, index) => (
          <li key={key} aria-current={index === stage ? 'step' : undefined} data-completed={index < stage}>
            {index < stage
              ? <button type="button" onClick={() => goBackTo(index)}><span><Check size={15} /></span>{t(key)}</button>
              : <div><span>{(index + 1).toLocaleString(lang)}</span>{t(key)}</div>}
          </li>
        ))}</ol>
      </nav>
      {status && <nav className="breadcrumb" aria-label={t('situation')}>
        <button type="button" className="text-button" onClick={() => goBackTo(stage - 1)}><ChevronLeft className="direction-icon" size={17} />{t('back')}</button>
        {blocker ? <><button type="button" onClick={() => goBackTo(1)}>{book.statuses[status].title[lang]}</button><ChevronRight className="direction-icon" size={14} /><span>{book.blockers[blocker].title[lang]}</span></> : <span>{book.statuses[status].title[lang]}</span>}
      </nav>}
      {!status && <>
        <StatusSelector lang={lang} onSelect={selection => go({ status: selection })} />
        <aside className="home-notice">
          <p>{t('independent')}</p>
          <p>{t('privacy')} {!isNative && t('caching')}</p>
        </aside>
      </>}
      {status && !rule && <BlockerSelector lang={lang} status={status} onSelect={selection => go({ status, blocker: selection })} />}
      {blocker && rule && <DiagnosisView lang={lang} blocker={blocker} rule={rule} onCounter={() => setModal('counter')} />}
    </main>
    <Footer lang={lang} onAbout={() => setModal('about')} />
    {modal === 'about' && <Modal title={t('about')} closeLabel={t('close')} onClose={() => setModal(null)}>
      <div className="about-content">
        <p>{t('independent')}</p><p>{t('privacy')} {!isNative && t('caching')}</p>
        <p>{t('reviewed')} {new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(book.reviewed))}.</p>
        <p>{t('external')}</p><Sources />
      </div>
    </Modal>}
    {modal === 'counter' && rule && <CounterModeModal rule={rule} onClose={() => setModal(null)} />}
  </div>;
}
