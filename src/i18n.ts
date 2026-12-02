import type { LanguageCode } from './types/rules';

export const languageNames: Record<LanguageCode, string> = {
  fr: 'Français', en: 'English', ar: 'العربية', uk: 'Українська', fa: 'فارسی / دری',
};

const copy = {
  subtitle: ['Guide pratique & Mode Guichet — État civil et protection en France', 'Practical guide & Counter Mode — Civil status and protection in France', 'دليل عملي ووضع الشباك — الحالة المدنية والحماية في فرنسا', 'Практичний посібник і режим для установ — цивільний стан і захист у Франції', 'راهنمای عملی و حالت باجه — ثبت احوال و حمایت در فرانسه'],
  hero: ['Vos droits,\nà portée de main.', 'Your rights,\nwithin reach.', 'حقوقك\nفي متناول يدك.', 'Ваші права.\nЗавжди під рукою.', 'حقوق شما،\nدر دسترس شما.'],
  intro: ['Identifiez le bon interlocuteur, les pièces à présenter et les textes à montrer au guichet.', 'Find the right office, the documents to submit and the legal references to show at the counter.', 'تعرّف على الجهة المختصة والوثائق المطلوبة والنصوص التي يمكنك عرضها عند الشباك.', 'Дізнайтеся, куди звернутися, які документи подати та які правові норми показати в установі.', 'مرجع مسئول، مدارک لازم و متن‌های حقوقی قابل ارائه در باجه را پیدا کنید.'],
  status: ['Votre statut', 'Your status', 'وضعك الإداري', 'Ваш статус', 'وضعیت شما'],
  situation: ['Votre situation', 'Your situation', 'حالتك', 'Ваша ситуація', 'موضوع شما'],
  diagnosis: ['Votre diagnostic', 'Your guidance', 'نتيجة التوجيه', 'Ваші подальші дії', 'راهنمای شما'],
  statusTitle: ['Quel est votre statut ?', 'What is your status?', 'ما وضعك الإداري؟', 'Який у вас статус?', 'وضعیت اقامت شما چیست؟'],
  statusHint: ['Choisissez le statut qui correspond à votre document actuel.', 'Choose the status that matches your current document.', 'اختر الوضع الذي يتطابق مع وثيقتك الحالية.', 'Оберіть статус, який відповідає вашому чинному документу.', 'وضعیتی را انتخاب کنید که با مدرک فعلی شما مطابقت دارد.'],
  blockerTitle: ['Quelle démarche est bloquée ?', 'Which procedure is blocked?', 'ما المعاملة المتعطلة؟', 'З якою процедурою виникла проблема?', 'در کدام کار اداری به مشکل خورده‌اید؟'],
  blockerHint: ['Sélectionnez la situation qui vous concerne.', 'Select the situation that applies to you.', 'اختر الحالة التي تنطبق عليك.', 'Оберіть ситуацію, яка вас стосується.', 'موضوع مربوط به خود را انتخاب کنید.'],
  authority: ['Interlocuteur compétent', 'Who to contact', 'الجهة المختصة', 'Куди звернутися', 'مرجع مسئول'],
  alert: ['Point de vigilance', 'Important to know', 'تنبيه مهم', 'На що звернути увагу', 'نکتهٔ مهم'],
  actions: ['Pièces et marche à suivre', 'Documents and next steps', 'الوثائق والخطوات', 'Документи й подальші кроки', 'مدارک و مراحل اقدام'],
  counter: ['Afficher l’encadré juridique pour l’agent au guichet', 'Show the legal reference for the officer (in French)', 'اعرض المرجع القانوني للموظف (بالفرنسية)', 'Показати правові норми для працівника (французькою)', 'نمایش متن حقوقی برای کارمند باجه (به فرانسوی)'],
  back: ['Retour', 'Back', 'رجوع', 'Назад', 'بازگشت'],
  skip: ['Aller au contenu', 'Skip to content', 'انتقل إلى المحتوى', 'До основного вмісту', 'رفتن به محتوا'],
  progress: ['Étapes du parcours', 'Steps', 'خطوات الدليل', 'Кроки', 'مراحل راهنما'],
  language: ['Langue', 'Language', 'اللغة', 'Мова', 'زبان'],
  light: ['Activer le thème clair', 'Switch to light mode', 'تفعيل الوضع الفاتح', 'Увімкнути світлу тему', 'فعال‌کردن تم روشن'],
  dark: ['Activer le thème sombre', 'Switch to dark mode', 'تفعيل الوضع الداكن', 'Увімкнути темну тему', 'فعال‌کردن تم تیره'],
  about: ['À propos et sources juridiques', 'About and legal sources', 'حول التطبيق والمصادر القانونية', 'Про застосунок і правові джерела', 'دربارهٔ برنامه و منابع حقوقی'],
  sources: ['Sources juridiques', 'Legal sources', 'المصادر القانونية', 'Правові джерела', 'منابع حقوقی'],
  reviewed: ['Références consultées le', 'Sources consulted on', 'تاريخ الاطلاع على المراجع', 'Джерела перевірено', 'تاریخ بررسی منابع'],
  external: ['Ouvrir les sources officielles nécessite une connexion.', 'Opening the official sources requires an internet connection.', 'يتطلب فتح المصادر الرسمية اتصالاً بالإنترنت.', 'Щоб відкрити офіційні джерела, потрібен інтернет.', 'باز کردن منابع رسمی به اینترنت نیاز دارد.'],
  independent: [
    'Application indépendante d’information juridique sourcée (CESEDA / Code civil) — Non affiliée à l’OFPRA, à la CNDA ni à l’État français. Ne remplace pas un conseil d’avocat.',
    'Independent app providing sourced legal information (CESEDA / Civil Code). Unaffiliated with OFPRA, CNDA or the French state. It does not replace advice from a lawyer.',
    'تطبيق مستقل للمعلومات القانونية الموثقة (CESEDA / القانون المدني). لا يتبع OFPRA أو CNDA أو الدولة الفرنسية ولا يغني عن استشارة محامٍ.',
    'Незалежний застосунок із правовою інформацією та джерелами (CESEDA / Цивільний кодекс). Без зв’язку з OFPRA, CNDA або Французькою державою. Не замінює консультацію адвоката.',
    'برنامهٔ مستقل اطلاعات حقوقی مستند (CESEDA / قانون مدنی). وابسته به OFPRA، CNDA یا دولت فرانسه نیست و جای مشاورهٔ وکیل را نمی‌گیرد.',
  ],
  privacy: [
    '100 % hors-ligne — Aucune donnée personnelle collectée ni transmise sur Internet.',
    '100% offline — No personal data is collected or sent over the internet.',
    'يعمل دون اتصال بنسبة 100٪ — لا تُجمع بيانات شخصية ولا تُرسل عبر الإنترنت.',
    '100% офлайн — Персональні дані не збираються і не передаються через інтернет.',
    '۱۰۰٪ آفلاین — هیچ دادهٔ شخصی از طریق اینترنت جمع‌آوری یا ارسال نمی‌شود.',
  ],
  caching: ['Sur le web, le premier chargement prépare l’accès hors ligne.', 'On the web, the first load prepares offline access.', 'عند الاستخدام عبر الويب، يهيئ التحميل الأول الوصول دون اتصال.', 'У вебверсії перше завантаження готує доступ без інтернету.', 'در نسخهٔ وب، بارگذاری نخست دسترسی آفلاین را آماده می‌کند.'],
  close: ['Fermer', 'Close', 'إغلاق', 'Закрити', 'بستن'],
} satisfies Record<string, [string, string, string, string, string]>;

const indexes: Record<LanguageCode, number> = { fr: 0, en: 1, ar: 2, uk: 3, fa: 4 };
export const messages = (lang: LanguageCode) => (key: keyof typeof copy) => copy[key][indexes[lang]];
export const isRtl = (lang: LanguageCode) => lang === 'ar' || lang === 'fa';
