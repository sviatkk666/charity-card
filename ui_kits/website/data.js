/* Charity Card — website content (Ukrainian primary). Текст — з листівки фонду
   (uploads/«листівка повний ткст.docx») та листа ЛНМУ (docs/). Лічильники
   приходять із Google-таблиці; null — ще не завантажено або таблиця недоступна (показуємо «—»). */
window.CC_DATA = {
  lang: 'uk',
  locale: 'uk-UA',
  /* Перемикач мови: шлях до тієї ж сторінки іншою мовою (відносно сторінки збору) */
  altLang: { code: 'en', label: 'EN', title: 'English version', href: '../en/zbir-lnmu/' },
  fund: {
    name: 'Благодійний фонд',
    nameAccent: '«Освіта. Наука. Медицина»',
    short: 'Фонд «Освіта. Наука. Медицина»',
    edrpou: '46237538',
    email: 'co.cf.esm@gmail.com',
  },
  nav: [
    { id: 'home',       label: 'Усі збори', href: '../' },
    { id: 'collection', label: 'Про збір' },
    { id: 'contacts',   label: 'Контакти' },
    { id: 'docs',       label: 'Документи фонду', href: '../#documents' },
  ],
  campaign: {
    title: 'Клініка, яка повертає\nобличчя і майбутнє',
    lede: 'Збираємо кошти на сучасну гібридну операційну для розвитку нового напрямку — реконструктивно-пластичної хірургії в Університетській лікарні. Місця, де найскладніші випадки отримають сучасне, професійне та системне лікування в Україні.',
    pledge: 'Це інвестиція у життя. У відновлення. У майбутнє,',
    pledgeSub: 'де кожен захисник має шанс повернути себе.',
    goal: 20000000,
    raised: null,
    donors: null,
    partners: [
      'Львівська обласна військова адміністрація',
      'ДНТ «ЛНМУ імені Данила Галицького»',
      'Університетська лікарня ЛНМУ',
    ],
  },
  payment: {
    recipient: 'Благодійна організація «Благодійний Фонд «Освіта. Наука. Медицина»»',
    qrLink: 'https://bank.gov.ua/qr/QkNECjAwMgoxClVDVAoK0JHQu9Cw0LPQvtC00ZbQudC90LAg0L7RgNCz0LDQvdGW0LfQsNGG0ZbRjyDCq9CR0LvQsNCz0L7QtNGW0LnQvdC40Lkg0KTQvtC90LQgwqvQntGB0LLRltGC0LAuINCd0LDRg9C60LAuINCc0LXQtNC40YbQuNC90LDCu8K7ClVBNDYzMzk1MDAyNjAwNDAxODM2NzY5MDAwMDAxClVBSDAKNDYyMzc1MzgKCgrQkdC70LDQs9C-0LTRltC50L3QuNC5INCy0L3QtdGB0L7QuiDQtNC70Y8g0LfQtNGW0LnRgdC90LXQvdC90Y8g0YHRgtCw0YLRg9GC0L3QvtGXINC00ZbRj9C70YzQvdC-0YHRgtGWINCR0LvQsNCz0L7QtNGW0LnQvdC-0LPQviDRhNC-0L3QtNGDCgo',
    iban: 'UA46 3395 0026 0040 1836 7690 0000 1',
    purpose: 'Благодійний внесок для здійснення статутної діяльності Благодійного фонду',
    /* Перекази з-за кордону (SWIFT). Значення — з довідки банку, латиницею.
       Назва отримувача без лапок: набір символів SWIFT не містить « » і ", банк-відправник може відхилити переказ. */
    foreign: {
      beneficiary: 'Charity organization Charity Foundation Education. Science. Medicine',
      address: '8/60 Pid Goloskom str., Lviv, Ukraine',
      bank: 'TASCOMBANK JSC, 30 S.PETLYURY STR., KYIV, 01032, UKRAINE',
      swift: 'MUNIUA22XXX',
      purpose: 'Charitable donation for the implementation of statutory activities of the Charitable foundation',
      accounts: {
        usd: { iban: 'UA49 3395 0026 0030 1836 7690 0000 0', intermediaries: [
          { bank: 'The Bank of New York Mellon, New York, USA', swift: 'IRVTUS3NXXX' },
          { bank: 'Raiffeisen Bank International AG, Vienna, Austria', swift: 'RZBAATWWXXX' },
        ] },
        eur: { iban: 'UA43 3395 0026 0050 1836 7690 0000 2', intermediaries: [
          { bank: 'Raiffeisen Bank International AG, Vienna, Austria', swift: 'RZBAATWWXXX' },
          { bank: 'Deutsche Bank AG, Frankfurt am Main, Germany', swift: 'DEUTDEFFXXX' },
        ] },
      },
    },
  },
  event: {
    badge: 'Благодійний вечір «Простір світла, гідності та підтримки»',
    place: 'Митрополичі сади, Львів',
    items: ['Презентація проєкту', 'Тихий аукціон', 'Нетворкінг'],
  },
  why: [
    {
      h: 'Чому це потрібно зараз',
      p: 'Щодня в Україні зростає кількість пацієнтів, які потребують складних реконструктивних операцій після бойових травм, важких поранень обличчя та кінцівок, втрати тканин, ушкодження нервів і судин. Операцій, які повертають можливість говорити, їсти, ходити, обіймати дітей, дивитися у дзеркало без болю.',
    },
    {
      h: 'Що ми будуємо',
      p: 'Сучасну гібридну операційну — простір, де можна виконувати найскладніші мікросудинні операції, реконструкцію обличчя та кінцівок із використанням вільних клаптів тканин, відновлення нервів і судин.',
    },
    {
      h: 'Для кого',
      p: 'Для тих, хто після важкої травми має шанс не просто вижити — а повернутися до життя. Для багатьох наших пацієнтів боротьба не завершується після порятунку життя — вона лише починається.',
    },
  ],
  capabilities: [
    'Виконувати мікросудинні операції та реконструкції з використанням вільних клаптів із інших частин тіла',
    'Проводити відновлення нервів, судин, мʼяких тканин та кісткових структур',
    'Забезпечити сучасний інфекційний контроль і безпечні умови для надскладних втручань',
    'Використовувати високотехнологічне обладнання для операцій тривалістю у багато годин',
    'Сформувати мультидисциплінарну команду повного циклу допомоги — від гострої травми до функціонального й естетичного відновлення',
    'Залучати провідні іноземні хірургічні команди та проводити спільні операції й навчання в Україні',
  ],
  fundAbout: {
    mission: 'Підтримувати освіту, науку та медицину — щоб лікарі мали сучасні умови, а пацієнти — шанс на повне відновлення.',
    statutePoints: [
      'Неприбуткова організація — усі кошти спрямовуються на статутні цілі.',
      'Прозора звітність за кожним збором та закупівлею.',
      'Співпраця з ЛНМУ та Університетською лікарнею.',
    ],
  },
  /* Тексти інтерфейсу */
  ui: {
    brandTop: 'Благодійний фонд',
    brandName: 'Освіта · Наука · Медицина',
    donate: 'Підтримати збір',
    openMenu: 'Відкрити меню',
    closeMenu: 'Закрити меню',
    aboutBtn: 'Про збір',
    cardPayLine: 'Переказ за QR — у будь-якому банку',
    donors: (n) => {
      const a = Math.abs(n) % 100, b = a % 10;
      if (a > 10 && a < 20) return 'донорів';
      if (b === 1) return 'донор';
      return b >= 2 && b <= 4 ? 'донори' : 'донорів';
    },
    cardNote: 'Неприбуткова організація. Кошти спрямовуються виключно на створення клініки.',
    fundDocs: 'Документи фонду',
    currency: 'грн',
    money: (s) => s + ' грн',
    goal: (s) => 'мета ' + s + ' грн',
    underOnePct: 'менше 1%',
    aboutEyebrow: 'Про збір',
    premises: 'Поточний стан приміщення майбутньої клініки',
    fundsGo: { h: 'Куди підуть кошти', p: 'Високотехнологічне обладнання операційного блоку, мікрохірургічні системи, сучасний інфекційний контроль і безпечні умови для надскладних втручань.' },
    capabilitiesTitle: 'Це дозволить',
    contactsEyebrow: 'Контакти',
    contactsTitle: 'Маєте питання чи хочете долучитися?',
    contactsText: 'Напишіть нам — відповімо щодо збору, партнерства або звітності.',
    joinTitle: 'Долучитися до збору',
    joinText: 'Кожен внесок наближає мету',
    footerName: 'Благодійний фонд',
    footerNameAccent: '«Освіта. Наука. Медицина»',
    footerText: 'Підтримуємо освіту, науку та медицину задля сучасної допомоги пацієнтам і відновлення життя.',
    copyright: '© 2026 БФ «Освіта. Наука. Медицина». Неприбуткова організація. ЄДРПОУ 46237538.',
    pay: {
      title: 'Підтримати збір',
      close: 'Закрити',
      tabsLabel: 'Валюта переказу',
      tabs: ['uah', 'usd', 'eur'],
      tabNames: { uah: 'UAH', usd: 'USD', eur: 'EUR' },
      openBank: 'Відкрити в застосунку банку',
      qrAlt: 'QR-код для благодійного внеску',
      qrHint: 'Відскануйте QR камерою або в застосунку свого банку.',
      recipient: 'Одержувач',
      edrpou: 'ЄДРПОУ',
      purpose: 'Призначення платежу',
      foreignHint: 'Переказ з іноземного банку (SWIFT). Вводьте реквізити латиницею, як нижче.',
      beneficiary: 'Отримувач (Beneficiary)',
      address: 'Адреса отримувача',
      bank: 'Банк отримувача',
      swift: 'SWIFT банку отримувача',
      intermediary: 'Банк-посередник',
      intermediaryAlt: 'Або банк-посередник',
      copy: 'Скопіювати',
      copied: 'Скопійовано',
      copyFailed: 'Не вдалося',
      thanks: 'Дякуємо за підтримку!',
    },
  },
  documents: [
    { t: 'Статут фонду', m: 'PDF', file: 'statut-fondu.pdf' },
    { t: 'Виписка з ЄДР', m: 'PDF', file: 'vypyska-z-yedr.pdf' },
    { t: 'Витяг з Реєстру неприбуткових установ і організацій', m: 'PDF', file: 'vytiah-z-reiestru-neprybutkovykh.pdf' },
  ],
};
window.fmtUAH = (n) => {
  const s = n.toLocaleString(window.CC_DATA.locale);
  return window.CC_DATA.lang === 'uk' ? s.replace(/,/g, ' ') : s;
};
/* Живий лічильник: опублікована Google-таблиця (Файл → Поширити → Опублікувати
   в Інтернеті → CSV). Клієнт редагує клітинки — сайт підтягує цифри при кожному
   завантаженні. Рядки CSV: "зібрано,7000000" / "донорів,123" / "мета,20000000".
   Поки URL порожній або таблиця недоступна — лічильник показує «—». */
window.CC_COUNTER_URL = 'https://docs.google.com/spreadsheets/d/1jUE3GGPf1uSFrB3O_COGFaY2UTLOVXgA3bDTDiEaEQU/gviz/tq?tqx=out:csv';
window.ccLoadCounter = async () => {
  if (!window.CC_COUNTER_URL) return;
  try {
    const res = await fetch(window.CC_COUNTER_URL, { cache: 'no-store' });
    if (!res.ok) return;
    const text = await res.text();
    const c = window.CC_DATA.campaign;
    text.split(/\r?\n/).forEach((line) => {
      const cut = line.indexOf(',');
      if (cut < 0) return;
      const key = line.slice(0, cut).toLowerCase();
      /* решта рядка → лише цифри: "7 000 000", "7,000,000", «"0"» — все ок */
      const val = parseInt(line.slice(cut + 1).replace(/[^\d]/g, ''), 10);
      if (isNaN(val)) return;
      if (/зібрано|raised/.test(key)) c.raised = val;
      else if (/донор|donors/.test(key)) c.donors = val;
      else if (/мета|goal/.test(key)) { if (val > 0) c.goal = val; }
    });
    window.dispatchEvent(new Event('cc:data'));
  } catch (e) { /* офлайн або таблиця недоступна — лишаємо значення з data.js */ }
};
window.ccLoadCounter();
/* Resolve an asset: use the inlined blob (standalone bundle) when present,
   otherwise fall back to the relative path (live/dev). */
window.ccRes = (id, path) => (window.__resources && window.__resources[id]) || (window.CC_ROOT || '') + path;
/* Resolve a fund document in docs/ from the campaign page (one level below root) or the nested dev page. */
window.ccDoc = (file) => (window.CC_ROOT || (location.pathname.includes('/ui_kits/') ? '../../' : '../')) + 'docs/' + file;
