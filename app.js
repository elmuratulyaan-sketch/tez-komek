{
/* ============================ Негізгі баптаулар ============================ */
const cfg = window.SITE_CONFIG || {};
const DEMO = !cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY || !window.supabase;
const sb = DEMO ? null : window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => (Number(n) || 0).toLocaleString('ru-RU').replace(/,/g, ' ') + ' ₸';

/* ============================ Тілдер ============================ */
const T = {
  kk: {
    catalog: 'Бағалар', cabinet: 'Кабинет', admin: 'Админ', login: 'Кіру', logout: 'Шығу', register: 'Тіркелу',
    heroT: 'Презентация, реферат, сабақ жоспары — жасап береміз',
    heroP: 'Мұғалімдерге, оқушыларға, студенттерге және магистранттарға сапалы жұмыс. WhatsApp-қа жазасыз, Kaspi арқылы төлейсіз — дайын жұмыс жеке кабинетіңізде ашылады.',
    toCatalog: 'Бағаларды көру', order: 'Тапсырыс беру', pricesP: 'Тапсырыс WhatsApp арқылы қабылданады. Тақырыбын, мерзімін жазыңыз — бәрін келісеміз.', deal: 'Келісім бойынша', calcQ: 'Неше керек?', promo: 'Промокод', promoOk: 'Промокод қабылданды', promoBad: 'Мұндай промокод жоқ', urgentW: 'Шұғыл', total: 'Барлығы', pfT: 'Жұмыс мысалдары', pfP: 'Біз жасаған жұмыстардан үлгі — ашып көріңіз.', pfOpen: 'Ашып көру', offT: 'Акциялар', promoUse: 'промокод:', act: 'Белсенділік', online: 'Онлайн', lastSeen: 'Соңғы рет', nowOpen: 'Қазір ашық', devices: 'Құрылғылар', opens: 'Ашылымдар', block: 'Бұғаттау', unblock: 'Ашу', kick: 'Шығару', blockedL: 'Бұғатталған', events: 'Соңғы оқиғалар', ev_login: 'кірді', ev_open: 'ашты', ev_kicked: 'шығарылды (басқа құрылғы)', kickedMsg: 'Аккаунтыңызға басқа құрылғыдан кірді. Бір аккаунт бір уақытта тек бір құрылғыда жұмыс істейді. Бұл сіз болмасаңыз, құпиясөзді ауыстырыңыз.', blockedMsg: 'Аккаунтыңыз уақытша бұғатталды. Сұрақ болса, WhatsApp-қа жазыңыз.', viewFull: 'Толық экран', toCab: 'Кабинет', manyDev: 'Көп құрылғы!', never: 'ешқашан', revT: 'Клиенттер пікірлері', revHint: 'Клиенттің скриншотын жүктеңіз немесе пікір мәтінін жазыңыз. Суреттің бұрышына Tez Kömek белгісі өзі қойылады.', revImg: 'Скриншот (міндетті емес)', revName: 'Аты (міндетті емес)', revText: 'Пікір мәтіні (міндетті емес)', revP: 'Нақты клиенттеріміздің пікірлері.', prjT: 'Клиенттер жобалары', prjP: 'Жасаған жұмыстарымыздан үзінділер. Толық нұсқасы тек тапсырыс иесінде.', aboutT: 'Біз туралы', privT: 'Құпиялылық саясаты', consent: 'Тіркелу арқылы сіз келісесіз:', contactsT: 'Байланыс', needLogin: 'Тапсырыс беру үшін аккаунтқа кіріңіз немесе тіркеліңіз', loginHint: 'Тапсырыс беру үшін тіркелу керек — 1 минут', promoFirst: 'Промокод тек алғашқы тапсырысқа жарамды', orders: 'Тапсырыстар', myOrders: 'Менің тапсырыстарым', noOrders: 'Әзірге тапсырыс жоқ.', st_new: 'Жаңа', st_in_work: 'Жұмыста', st_done: 'Дайын', st_cancelled: 'Бас тартылды', orderSent: 'Тапсырыс жіберілді! WhatsApp-та хабарламаны жіберіңіз.', orderNo: 'Тапсырыс', client: 'Клиент', waOrder: 'Сәлеметсіз бе! Жаңа тапсырыс', askWa: 'WhatsApp-қа жазу', waHi: 'Сәлеметсіз бе! Тапсырыс бергім келеді:', start: 'Тіркелу — тегін',
    whoT: 'Сіз кімсіз?', whoP: 'Таңдаңыз — сізге лайықты жұмыс жасауға көмектеседі.', from: 'бастап',
    newT: 'Бағалар', all: 'Толығырақ',
    s1T: 'WhatsApp-қа жазыңыз', s1P: 'Не керек екенін, тақырыбын және мерзімін айтыңыз.',
    s2T: 'Kaspi-ге төлеңіз', s2P: 'Бағасын келісіп, Kaspi арқылы аударым жасайсыз.',
    s3T: 'Кабинеттен ашыңыз', s3P: 'Сайтқа тіркеліңіз — дайын жұмыс жеке кабинетіңізде ашылады.',
    search: 'Іздеу: тақырып, пән…', anyKind: 'Барлық түрі', anyLevel: 'Барлық деңгей', anySubject: 'Барлық пән',
    sortNew: 'Алдымен жаңалары', sortCheap: 'Арзанынан', sortExp: 'Қымбатынан',
    nothing: 'Ештеңе табылмады', back: 'Артқа',
    buy: 'Сатып алу', open: 'Ашу', pending: 'Төлем тексерілуде', paid: 'Ашық', rejected: 'Қабылданбады',
    pages: 'бет', pagesL: 'Бет саны', forWhom: 'Кімге арналған', subject: 'Пән',
    email: 'Email', password: 'Құпиясөз', name: 'Аты-жөніңіз', phone: 'Телефон (міндетті емес)',
    noAcc: 'Аккаунтыңыз жоқ па?', haveAcc: 'Аккаунтыңыз бар ма?', forgot: 'Құпиясөзді ұмыттыңыз ба?',
    checkMail: 'Поштаңызды тексеріңіз — растау сілтемесі жіберілді.', resetSent: 'Құпиясөзді қалпына келтіру сілтемесі жіберілді.',
    welcome: 'Қош келдіңіз!', saved: 'Сақталды', err: 'Қате шықты',
    roleT: 'Сіз кімсіз?', roleP: 'Бір рет таңдаңыз — кейін кабинетте өзгертуге болады.',
    payT: 'Kaspi арқылы төлеу', payP: 'Осы нөмірге аударым жасаңыз:', payNote: 'Аударымдағы атыңыз (тексеру үшін)',
    payDone: 'Төледім', payAfter: 'Рахмет! Төлем тексерілген соң жұмыс кабинетіңізде ашылады.',
    myWorks: 'Менің жұмыстарым', noWorks: 'Әзірге жұмыс жоқ. Тапсырыс берсеңіз, дайын жұмыс осында ашылады.', profile: 'Профиль', save: 'Сақтау', role: 'Мәртебе',
    reqs: 'Өтінімдер', works: 'Жұмыстар', users: 'Қолданушылар', add: 'Жаңа жұмыс', edit: 'Өзгерту', del: 'Өшіру',
    approve: 'Төленді', reject: 'Бас тарту', grant: 'Доступ беру', choose: 'Жұмысты таңдаңыз',
    tKk: 'Атауы (қазақша)', tRu: 'Атауы (орысша)', dKk: 'Сипаттама (қазақша)', dRu: 'Сипаттама (орысша)',
    kind: 'Түрі', price: 'Бағасы, ₸', levels: 'Кімге', cover: 'Мұқаба суреті', link: 'Жұмыс сілтемесі (Canva, Google Drive, т.б.)',
    file: 'немесе файл (HTML-презентация, PDF, PPTX, DOCX)', published: 'Каталогта көрінеді', hidden: 'Жасырын',
    confirmDel: 'Шынымен өшіресіз бе?', newPw: 'Жаңа құпиясөз', setPw: 'Құпиясөзді жаңарту',
    demo: 'Демо режим: база әлі қосылмаған. Кез келген email-мен кіріңіз; «admin» деп басталса — админ панель ашылады.', works2: 'Тапсырыс жұмыстары', worksHint: 'Мұнда клиенттерге арналған дайын жұмыстарды қосасыз. Олар ешкімге көрінбейді — тек «Қолданушылар» бөлімінде доступ берген адамның кабинетінде ашылады.',
    foot: 'Сұрақтар бойынша WhatsApp:', loginFirst: 'Алдымен аккаунтқа кіріңіз', noContent: 'Жұмыс әлі жүктелмеген, админге жазыңыз.',
    date: 'Күні', who: 'Кім', work: 'Жұмыс', status: 'Күйі', bought: 'Сатып алғаны'
  },
  ru: {
    catalog: 'Цены', cabinet: 'Кабинет', admin: 'Админ', login: 'Войти', logout: 'Выйти', register: 'Регистрация',
    heroT: 'Презентации, рефераты, планы уроков — сделаем для вас',
    heroP: 'Качественные работы для учителей, школьников, студентов и магистрантов. Пишете в WhatsApp, оплачиваете через Kaspi — готовая работа откроется в личном кабинете.',
    toCatalog: 'Посмотреть цены', order: 'Заказать', pricesP: 'Заказы принимаем в WhatsApp. Напишите тему и срок — всё обсудим.', deal: 'Договорная', calcQ: 'Сколько нужно?', promo: 'Промокод', promoOk: 'Промокод принят', promoBad: 'Такого промокода нет', urgentW: 'Срочно', total: 'Итого', pfT: 'Примеры работ', pfP: 'Образцы наших работ — откройте и посмотрите.', pfOpen: 'Открыть', offT: 'Акции', promoUse: 'промокод:', act: 'Активность', online: 'Онлайн', lastSeen: 'Был(а)', nowOpen: 'Сейчас открыто', devices: 'Устройства', opens: 'Открытия', block: 'Заблокировать', unblock: 'Разблокировать', kick: 'Выкинуть', blockedL: 'Заблокирован', events: 'Последние события', ev_login: 'вошёл(ла)', ev_open: 'открыл(а)', ev_kicked: 'выкинут(а) (другое устройство)', kickedMsg: 'В ваш аккаунт вошли с другого устройства. Один аккаунт работает только на одном устройстве одновременно. Если это не вы — смените пароль.', blockedMsg: 'Ваш аккаунт временно заблокирован. По вопросам пишите в WhatsApp.', viewFull: 'Полный экран', toCab: 'Кабинет', manyDev: 'Много устройств!', never: 'никогда', revT: 'Отзывы клиентов', revHint: 'Загрузите скриншот клиента или напишите текст отзыва. Знак Tez Kömek в углу поставится автоматически.', revImg: 'Скриншот (необязательно)', revName: 'Имя (необязательно)', revText: 'Текст отзыва (необязательно)', revP: 'Настоящие отзывы наших клиентов.', prjT: 'Проекты клиентов', prjP: 'Фрагменты наших работ. Полная версия — только у заказчика.', aboutT: 'О нас', privT: 'Политика конфиденциальности', consent: 'Регистрируясь, вы соглашаетесь с документом:', contactsT: 'Контакты', needLogin: 'Чтобы заказать, войдите или зарегистрируйтесь', loginHint: 'Для заказа нужна регистрация — 1 минута', promoFirst: 'Промокод действует только на первый заказ', orders: 'Заказы', myOrders: 'Мои заказы', noOrders: 'Пока нет заказов.', st_new: 'Новый', st_in_work: 'В работе', st_done: 'Готов', st_cancelled: 'Отменён', orderSent: 'Заказ создан! Отправьте сообщение в WhatsApp.', orderNo: 'Заказ', client: 'Клиент', waOrder: 'Здравствуйте! Новый заказ', askWa: 'Написать в WhatsApp', waHi: 'Здравствуйте! Хочу заказать:', start: 'Регистрация — бесплатно',
    whoT: 'Кто вы?', whoP: 'Выберите — так мы сделаем работу под ваш уровень.', from: 'от',
    newT: 'Цены', all: 'Подробнее',
    s1T: 'Напишите в WhatsApp', s1P: 'Расскажите, что нужно: тема и срок.',
    s2T: 'Оплатите через Kaspi', s2P: 'Согласуем цену, вы переводите на Kaspi.',
    s3T: 'Откройте в кабинете', s3P: 'Зарегистрируйтесь — готовая работа откроется в личном кабинете.',
    search: 'Поиск: тема, предмет…', anyKind: 'Все типы', anyLevel: 'Все уровни', anySubject: 'Все предметы',
    sortNew: 'Сначала новые', sortCheap: 'Сначала дешёвые', sortExp: 'Сначала дорогие',
    nothing: 'Ничего не найдено', back: 'Назад',
    buy: 'Купить', open: 'Открыть', pending: 'Оплата проверяется', paid: 'Открыто', rejected: 'Отклонено',
    pages: 'стр.', pagesL: 'Кол-во страниц', forWhom: 'Для кого', subject: 'Предмет',
    email: 'Email', password: 'Пароль', name: 'Имя и фамилия', phone: 'Телефон (необязательно)',
    noAcc: 'Нет аккаунта?', haveAcc: 'Уже есть аккаунт?', forgot: 'Забыли пароль?',
    checkMail: 'Проверьте почту — мы отправили ссылку для подтверждения.', resetSent: 'Ссылка для восстановления пароля отправлена.',
    welcome: 'Добро пожаловать!', saved: 'Сохранено', err: 'Произошла ошибка',
    roleT: 'Кто вы?', roleP: 'Выберите один раз — потом можно изменить в кабинете.',
    payT: 'Оплата через Kaspi', payP: 'Переведите на этот номер:', payNote: 'Ваше имя в переводе (для проверки)',
    payDone: 'Я оплатил(а)', payAfter: 'Спасибо! После проверки оплаты работа откроется в кабинете.',
    myWorks: 'Мои работы', noWorks: 'Пока нет работ. Когда закажете, готовая работа появится здесь.', profile: 'Профиль', save: 'Сохранить', role: 'Статус',
    reqs: 'Заявки', works: 'Работы', users: 'Пользователи', add: 'Новая работа', edit: 'Изменить', del: 'Удалить',
    approve: 'Оплачено', reject: 'Отклонить', grant: 'Дать доступ', choose: 'Выберите работу',
    tKk: 'Название (на казахском)', tRu: 'Название (на русском)', dKk: 'Описание (на казахском)', dRu: 'Описание (на русском)',
    kind: 'Тип', price: 'Цена, ₸', levels: 'Для кого', cover: 'Обложка', link: 'Ссылка на работу (Canva, Google Drive и т.д.)',
    file: 'или файл (PDF, PPTX, DOCX)', published: 'Видно в каталоге', hidden: 'Скрыто',
    confirmDel: 'Точно удалить?', newPw: 'Новый пароль', setPw: 'Обновить пароль',
    demo: 'Демо-режим: база ещё не подключена. Войдите с любым email; если он начинается с «admin» — откроется админ-панель.', works2: 'Работы клиентов', worksHint: 'Здесь вы добавляете готовые работы для клиентов. Их никто не видит — работа открывается только в кабинете того, кому вы дали доступ во вкладке «Пользователи».',
    foot: 'Вопросы в WhatsApp:', loginFirst: 'Сначала войдите в аккаунт', noContent: 'Работа ещё не загружена, напишите админу.',
    date: 'Дата', who: 'Кто', work: 'Работа', status: 'Статус', bought: 'Покупки'
  }
};
const ROLES = [
  { k: 'teacher', kk: 'Мұғалім', ru: 'Учитель', ic: 'board' },
  { k: 'school', kk: 'Мектеп оқушысы', ru: 'Школьник', ic: 'book' },
  { k: 'college', kk: 'Колледж студенті', ru: 'Студент колледжа', ic: 'pen' },
  { k: 'university', kk: 'ЖОО студенті', ru: 'Студент вуза', ic: 'cap' },
  { k: 'master', kk: 'Магистрант', ru: 'Магистрант', ic: 'scroll' },
  { k: 'phd', kk: 'Докторант', ru: 'Докторант', ic: 'star' }
];
const KINDS = [
  { k: 'presentation', kk: 'Презентация', ru: 'Презентация', c: ['#0a9fbf', '#36c3d9'] },
  { k: 'essay', kk: 'Реферат', ru: 'Реферат', c: ['#3157d5', '#6f8ff0'] },
  { k: 'lesson', kk: 'Сабақ жоспары', ru: 'План урока', c: ['#1f9d6b', '#55c793'] },
  { k: 'other', kk: 'Басқа', ru: 'Другое', c: ['#d9822b', '#f6b51e'] }
];
const ICONS = {
  board: '<path d="M3 4h18v12H3z"/><path d="M8 20l4-4 4 4"/>',
  book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a3 3 0 0 0-3 3"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
  scroll: '<path d="M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a3 3 0 0 1-3-3V5"/><path d="M9 8h6M9 12h6"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  cart: '<path d="M3 4h2l2 12h11l2-8H7"/><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/>',
  open: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v6H4V6h6"/>'
};
const icon = (n, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;

let lang = 'kk';
try { lang = localStorage.getItem('lang') || 'kk' } catch (e) {}
const t = k => (T[lang] && T[lang][k]) || T.kk[k] || k;
const L = o => (o && (o[lang] || o.kk)) || '';
const titleOf = p => (lang === 'ru' && p.title_ru) ? p.title_ru : p.title_kk;
const descOf = p => (lang === 'ru' && p.desc_ru) ? p.desc_ru : (p.desc_kk || '');
const kindOf = k => KINDS.find(x => x.k === k) || KINDS[3];
const roleOf = k => ROLES.find(x => x.k === k);

/* ============================ Деректер қабаты ============================ */
function raise(r) { if (r.error) throw r.error; return r.data }
const real = {
  async user() { const { data } = await sb.auth.getSession(); return data.session ? data.session.user : null },
  async profile(id) { return raise(await sb.from('profiles').select('*').eq('id', id).maybeSingle()) },
  async updateProfile(id, patch) { raise(await sb.from('profiles').update(patch).eq('id', id)) },
  async signIn(email, password) { return raise(await sb.auth.signInWithPassword({ email, password })).user },
  async signUp(email, password, full_name) {
    return raise(await sb.auth.signUp({ email, password, options: { data: { full_name }, emailRedirectTo: location.origin + location.pathname } }));
  },
  async signOut() { await sb.auth.signOut() },
  async reset(email) { raise(await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname })) },
  async setPassword(password) { raise(await sb.auth.updateUser({ password })) },
  async products() { return raise(await sb.from('products').select('*').order('created_at', { ascending: false })) },
  async myPurchases(uid) { return raise(await sb.from('purchases').select('*, products(*)').eq('user_id', uid).order('created_at', { ascending: false })) },
  async request(uid, pid, note) { raise(await sb.from('purchases').insert({ user_id: uid, product_id: pid, payer_note: note })) },
  async content(pid) { return raise(await sb.from('product_content').select('*').eq('product_id', pid).maybeSingle()) },
  async fileUrl(path) { return raise(await sb.storage.from('works').createSignedUrl(path, 3600)).signedUrl },
  async allPurchases() { return raise(await sb.from('purchases').select('*, products(title_kk,title_ru,price), profiles(email,full_name,phone)').order('created_at', { ascending: false })) },
  async setStatus(id, status) { raise(await sb.from('purchases').update({ status }).eq('id', id)) },
  async users() { return raise(await sb.from('profiles').select('*').order('created_at', { ascending: false })) },
  async reviews() { return raise(await sb.from('reviews').select('*').order('created_at', { ascending: false })) },
  async addReview(r) { raise(await sb.from('reviews').insert(r)) },
  async delReview(id) { raise(await sb.from('reviews').delete().eq('id', id)) },
  async grant(uid, pid) { raise(await sb.from('purchases').upsert({ user_id: uid, product_id: pid, status: 'paid' }, { onConflict: 'user_id,product_id' })) },
  async upload(bucket, path, file) { raise(await sb.storage.from(bucket).upload(path, file, { upsert: true })); return bucket === 'covers' ? sb.storage.from(bucket).getPublicUrl(path).data.publicUrl : path },
  async saveProduct(p) {
    if (p.id) { const id = p.id; const rest = Object.assign({}, p); delete rest.id; raise(await sb.from('products').update(rest).eq('id', id)); return id }
    return raise(await sb.from('products').insert(p).select('id').single()).id;
  },
  async saveContent(c) { raise(await sb.from('product_content').upsert(c)) },
  async deleteProduct(id) { raise(await sb.from('products').delete().eq('id', id)) },
  async myOrders(uid) { return raise(await sb.from('orders').select('*').eq('user_id', uid).order('created_at', { ascending: false })) },
  async createOrder(o) { return raise(await sb.from('orders').insert(o).select('id,num').single()) },
  async allOrders() { return raise(await sb.from('orders').select('*, profiles(email,full_name,phone)').order('created_at', { ascending: false })) },
  async setOrderStatus(id, status) { raise(await sb.from('orders').update({ status }).eq('id', id)) },
  async claim(dev, label) { return raise(await sb.rpc('claim_session', { p_device: dev, p_label: label })) },
  async ping(dev, pid) { return raise(await sb.rpc('ping', { p_device: dev, p_product: pid || null })) },
  async logOpen(dev, pid) { raise(await sb.rpc('log_open', { p_device: dev, p_product: pid })) },
  async fileText(path) { const b = raise(await sb.storage.from('works').download(path)); return await b.text() },
  async activity() {
    const [users, sess, devs, evs] = await Promise.all([
      sb.from('profiles').select('*').order('last_seen', { ascending: false, nullsFirst: false }).then(raise),
      sb.from('active_session').select('*').then(raise),
      sb.from('devices').select('*').then(raise),
      sb.from('activity').select('*').order('created_at', { ascending: false }).limit(300).then(raise)]);
    return { users, sess, devs, evs };
  },
  async setBlocked(uid, v) { raise(await sb.from('profiles').update({ blocked: v }).eq('id', uid)) },
  async kick(uid) { raise(await sb.from('active_session').upsert({ user_id: uid, device_id: 'admin-kick', updated_at: new Date().toISOString() })) }
};

const demoDb = {
  products: [],
  content: {},
  purchases: [], users: [], me: null, orders: [], onum: 0, sess: {}, devs: [], evs: []
};
const demo = {
  async user() { return demoDb.me },
  async profile(id) { return demoDb.users.find(u => u.id === id) || null },
  async updateProfile(id, patch) { Object.assign(demoDb.users.find(u => u.id === id), patch) },
  async signIn(email) { let u = demoDb.users.find(x => x.email === email); if (!u) { u = { id: 'u' + Date.now(), email, full_name: email.split('@')[0], role: null, is_admin: /^admin/i.test(email), created_at: new Date().toISOString() }; demoDb.users.push(u) } demoDb.me = { id: u.id, email }; return demoDb.me },
  async signUp(email, pw, name) { const u = await demo.signIn(email); demoDb.users.find(x => x.id === u.id).full_name = name; return { session: true } },
  async signOut() { demoDb.me = null },
  async reset() {}, async setPassword() {},
  async products() { return demoDb.products.slice() },
  async myPurchases(uid) { return demoDb.purchases.filter(p => p.user_id === uid).map(p => Object.assign({}, p, { products: demoDb.products.find(x => x.id === p.product_id) })) },
  async request(uid, pid, note) { if (demoDb.purchases.some(p => p.user_id === uid && p.product_id === pid)) throw new Error('duplicate'); demoDb.purchases.unshift({ id: 'p' + Date.now(), user_id: uid, product_id: pid, payer_note: note, status: 'pending', created_at: new Date().toISOString() }) },
  async content(pid) { return demoDb.content[pid] || null },
  async fileUrl() { return 'https://example.com' },
  async allPurchases() { return demoDb.purchases.map(p => Object.assign({}, p, { products: demoDb.products.find(x => x.id === p.product_id), profiles: demoDb.users.find(u => u.id === p.user_id) })) },
  async setStatus(id, status) { demoDb.purchases.find(p => p.id === id).status = status },
  async users() { return demoDb.users.slice() },
  async reviews() { return [] }, async addReview() {}, async delReview() {},
  async grant(uid, pid) { const e = demoDb.purchases.find(p => p.user_id === uid && p.product_id === pid); if (e) e.status = 'paid'; else demoDb.purchases.unshift({ id: 'p' + Date.now(), user_id: uid, product_id: pid, status: 'paid', created_at: new Date().toISOString() }) },
  async upload(bucket, path, file) { return bucket === 'covers' ? URL.createObjectURL(file) : path },
  async saveProduct(p) { if (p.id) { Object.assign(demoDb.products.find(x => x.id === p.id), p); return p.id } const id = 'd' + Date.now(); demoDb.products.unshift(Object.assign({ id, created_at: new Date().toISOString() }, p)); return id },
  async saveContent(c) { demoDb.content[c.product_id] = c },
  async deleteProduct(id) { demoDb.products = demoDb.products.filter(p => p.id !== id) },
  async myOrders(uid) { return demoDb.orders.filter(o => o.user_id === uid) },
  async createOrder(o) {
    const uid = demoDb.me && demoDb.me.id;
    if (o.promo_code && demoDb.orders.some(x => x.user_id === uid && x.status !== 'cancelled')) throw new Error('PROMO_FIRST_ONLY');
    const rec = Object.assign({ id: 'o' + Date.now(), num: ++demoDb.onum, user_id: uid, status: 'new', created_at: new Date().toISOString() }, o);
    demoDb.orders.unshift(rec); return { id: rec.id, num: rec.num };
  },
  async allOrders() { return demoDb.orders.map(o => Object.assign({}, o, { profiles: demoDb.users.find(u => u.id === o.user_id) })) },
  async setOrderStatus(id, status) { demoDb.orders.find(o => o.id === id).status = status },
  async claim(dev, label) { const u = demoDb.me.id; demoDb.sess[u] = { user_id: u, device_id: dev, updated_at: new Date().toISOString() }; demoDb.devs.push({ user_id: u, device_id: dev, label, last_seen: new Date().toISOString() }); demoDb.evs.unshift({ user_id: u, device_id: dev, event: 'login', created_at: new Date().toISOString() }); return { blocked: false } },
  async ping(dev, pid) { const s = demoDb.sess[demoDb.me && demoDb.me.id]; if (!s) return { active: true }; if (s.device_id !== dev) return { active: false }; s.updated_at = new Date().toISOString(); s.product_id = pid; return { active: true } },
  async logOpen(dev, pid) { demoDb.evs.unshift({ user_id: demoDb.me.id, device_id: dev, event: 'open', product_id: pid, created_at: new Date().toISOString() }) },
  async fileText() { return '<!DOCTYPE html><html><body style="margin:0;display:grid;place-items:center;height:100vh;font:700 40px sans-serif;background:#00AFCA;color:#fff">Демо презентация</body></html>' },
  async activity() { return { users: demoDb.users, sess: Object.values(demoDb.sess), devs: demoDb.devs, evs: demoDb.evs } },
  async setBlocked(uid, v) { demoDb.users.find(u => u.id === uid).blocked = v },
  async kick(uid) { if (demoDb.sess[uid]) demoDb.sess[uid].device_id = 'admin-kick' }
};
const api = DEMO ? demo : real;

/* ============================ Күй ============================ */
const S = { user: null, profile: null, products: null, mine: [], orders: [], filter: { q: '', kind: '', level: '', subject: '', sort: 'new' } };
const myStatus = pid => { const p = S.mine.find(x => x.product_id === pid); return p ? p.status : null };

async function loadMe() {
  S.user = await api.user();
  S.profile = S.user ? await api.profile(S.user.id) : null;
  S.mine = S.user ? await api.myPurchases(S.user.id) : [];
  S.orders = S.user ? await api.myOrders(S.user.id) : [];
  if (S.profile && !S.filter.level && S.profile.role) S.filter.level = S.profile.role;
}
/* Бір аккаунт — бір құрылғы */
function deviceId() {
  let d = null;
  try { d = localStorage.getItem('tk_device') } catch (e) {}
  if (!d) { d = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()); try { localStorage.setItem('tk_device', d) } catch (e) {} }
  return d;
}
function deviceLabel() {
  const u = navigator.userAgent;
  const os = /Android/.test(u) ? 'Android' : /iPhone|iPad/.test(u) ? 'iPhone/iPad' : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : /Linux/.test(u) ? 'Linux' : 'Құрылғы';
  const br = /Edg\//.test(u) ? 'Edge' : /YaBrowser/.test(u) ? 'Yandex' : /OPR\//.test(u) ? 'Opera' : /Chrome\//.test(u) ? 'Chrome' : /Firefox\//.test(u) ? 'Firefox' : /Safari\//.test(u) ? 'Safari' : '';
  return os + (br ? ' · ' + br : '');
}
const G = { claimed: false, timer: null, viewing: null };
async function guardStart() {
  if (!S.user || G.claimed) return;
  G.claimed = true;
  try {
    const r = await api.claim(deviceId(), deviceLabel());
    if (r && r.blocked) return forceOut('blockedMsg');
  } catch (e) { console.warn(e) }
  clearInterval(G.timer);
  G.timer = setInterval(guardPing, 45000);
}
async function guardPing() {
  if (!S.user) return;
  try {
    const r = await api.ping(deviceId(), G.viewing);
    if (r && r.blocked) forceOut('blockedMsg');
    else if (r && r.active === false) forceOut('kickedMsg');
  } catch (e) { console.warn(e) }
}
async function forceOut(key) {
  clearInterval(G.timer); G.claimed = false; G.viewing = null;
  try { await api.signOut() } catch (e) {}
  S.user = null; S.profile = null; S.mine = []; S.orders = [];
  closeViewer();
  location.hash = '#/login';
  openModal(`<h2>Tez Kömek</h2><p>${esc(t(key))}</p><button class="btn" data-close>OK</button>`);
}

async function loadProducts(force) { if (!S.products || force) S.products = await api.products(); return S.products }

/* ============================ Көмекші UI ============================ */
function toast(msg, err) {
  const d = document.createElement('div'); d.className = 'toast' + (err ? ' err' : ''); d.textContent = msg;
  $('#toasts').appendChild(d); setTimeout(() => { d.style.transition = 'opacity .4s'; d.style.opacity = 0; setTimeout(() => d.remove(), 400) }, 3200);
}
function fail(e) { console.error(e); toast((e && e.message) ? e.message : t('err'), true) }
function openModal(html, onMount) {
  $('#modalCard').innerHTML = '<button class="x" data-close aria-label="×">×</button>' + html;
  $('#modal').hidden = false; document.body.style.overflow = 'hidden';
  if (onMount) onMount($('#modalCard'));
  const f = $('#modalCard input, #modalCard button:not(.x)'); if (f) f.focus();
}
function closeModal() { $('#modal').hidden = true; $('#modalCard').classList.remove('wide'); document.body.style.overflow = '' }
$('#modal').addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal() });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) closeModal() });

function cover(p) {
  if (p.cover_url) return `<img src="${esc(p.cover_url)}" alt="" loading="lazy">`;
  const k = kindOf(p.kind);
  return `<div class="gcover" style="background:linear-gradient(135deg,${k.c[0]},${k.c[1]})"><small>${esc(L(k))}${p.subject ? ' · ' + esc(p.subject) : ''}</small><b>${esc(titleOf(p))}</b></div>`;
}
function statusTag(st) {
  if (st === 'paid') return `<span class="tag ok">${t('paid')}</span>`;
  if (st === 'pending') return `<span class="tag wait">${t('pending')}</span>`;
  if (st === 'rejected') return `<span class="tag no">${t('rejected')}</span>`;
  return '';
}
function ostTag(st) {
  const cls = { new: 'wait', in_work: 'sky', done: 'ok', cancelled: 'no' }[st] || '';
  return `<span class="tag ${cls}">${esc(t('st_' + st))}</span>`;
}
function card(p) {
  const st = myStatus(p.id);
  return `<a class="card rise" href="#/p/${encodeURIComponent(p.id)}">
    <div class="cv">${cover(p)}</div>
    <div class="bd">
      <div class="tags"><span class="tag sky">${esc(L(kindOf(p.kind)))}</span>${p.subject ? `<span class="tag">${esc(p.subject)}</span>` : ''}${p.published === false ? `<span class="tag no">${t('hidden')}</span>` : ''}</div>
      <h3>${esc(titleOf(p))}</h3>
      <div class="ft"><span class="price">${money(p.price)}</span>${statusTag(st) || `<span class="muted">${p.pages ? esc(p.pages) + ' ' + t('pages') : ''}</span>`}</div>
    </div></a>`;
}
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .08 }) : null;
function reveal() { $$('.rise:not(.in)').forEach((el, i) => { el.style.transitionDelay = Math.min(i, 8) * 60 + 'ms'; io ? io.observe(el) : el.classList.add('in') }) }
function mount(html) { const v = $('#view'); v.classList.remove('enter'); void v.offsetWidth; v.innerHTML = html; v.classList.add('enter'); window.scrollTo({ top: 0, behavior: 'smooth' }); reveal() }

/* ============================ Шапка ============================ */
function renderChrome() {
  document.documentElement.lang = lang;
  const name = cfg.SITE_NAME || 'Tez Kömek';
  const sp = name.indexOf(' ');
  $('#siteName').innerHTML = sp > 0 ? `<span class="tz">${esc(name.slice(0, sp))}</span>${esc(name.slice(sp))}` : esc(name); $('#footName').textContent = '© ' + new Date().getFullYear() + ' ' + name; document.title = name;
  $('#footText').innerHTML = `<a href="#/about">${t('aboutT')}</a> · <a href="#/privacy">${t('privT')}</a>` + (cfg.WHATSAPP ? ` · ${t('foot')} <a href="https://wa.me/${esc(cfg.WHATSAPP)}" target="_blank" rel="noopener">${esc(cfg.WHATSAPP_SHOW || '+' + cfg.WHATSAPP)}</a>` : '');
  $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  const r = location.hash || '#/';
  const links = [['#/prices', t('catalog')]];
  if (S.user) links.push(['#/cabinet', t('cabinet')]);
  if (S.profile && S.profile.is_admin) links.push(['#/admin', t('admin')]);
  const nav = links.map(([h, l]) => `<a href="${h}" class="${r.startsWith(h) ? 'act' : ''}">${esc(l)}</a>`).join('');
  $('#nav').innerHTML = nav;
  let m = $('.mnav'); if (!m) { m = document.createElement('nav'); m.className = 'mnav'; document.body.appendChild(m) }
  m.innerHTML = `<a href="#/" class="${r === '#/' ? 'act' : ''}">⌂</a>` + nav;
  $('#authBox').innerHTML = S.user
    ? `<a class="av" href="#/cabinet" title="${esc(S.profile && S.profile.full_name || S.user.email)}">${esc(((S.profile && S.profile.full_name) || S.user.email || '?').trim().charAt(0).toUpperCase())}</a> <button class="btn ghost sm" id="outBtn">${t('logout')}</button>`
    : `<a class="btn sm" href="#/login">${t('login')}</a>`;
  const ob = $('#outBtn'); if (ob) ob.onclick = async () => { clearInterval(G.timer); G.claimed = false; await api.signOut(); S.user = null; S.profile = null; S.mine = []; S.orders = []; renderChrome(); location.hash = '#/' };
  const bar = $('#demoBar'); bar.hidden = !DEMO; bar.textContent = DEMO ? t('demo') : '';
}
$$('.lang button').forEach(b => b.onclick = () => { lang = b.dataset.lang; try { localStorage.setItem('lang', lang) } catch (e) {} route() });

/* ============================ Беттер ============================ */

const waLink = text => `https://wa.me/${encodeURIComponent(cfg.WHATSAPP || '')}?text=${encodeURIComponent(text)}`;
function priceBlocks() {
  return `<div class="prices">${(cfg.PRICES || []).map(g => `
    <div class="pblock rise">
      <div class="ph"><span class="pic">${icon(g.ic || 'book', 24)}</span><h3>${esc(L(g))}</h3></div>
      <ul>${(g.rows || []).map(r => `<li>
        <span class="pn">${esc(L(r))}${r.hot ? ` <span class="tag hot">${esc(L(r.hot))}</span>` : ''}</span>
        <b class="pp">${typeof r.price === 'number' ? money(r.price) : t('deal')}</b>
        ${typeof r.price === 'number' ? `<button class="btn sm ghost" data-row data-item="${esc(L(g) + ' — ' + L(r))}" data-total="${esc(r.price)}">${t('order')}</button>` : `<a class="btn sm ghost" href="${esc(waLink(t('waHi') + ' ' + L(g) + ' — ' + L(r)))}" target="_blank" rel="noopener">${t('order')}</a>`}
      </li>`).join('')}</ul>
      ${g.unit ? `<div class="calc" data-unit="${esc(g.unit)}" data-g="${esc(L(g))}" data-u="${esc(lang === 'ru' ? (g.unitRu || '') : (g.unitKk || ''))}">
        <label>${t('calcQ')} <input class="input cq" type="number" min="1" max="500" value="${esc(g.calcDefault || 1)}"></label>
        <b class="calc-sum">${money((g.calcDefault || 1) * g.unit)}</b>
        <div class="calc-opts">
          ${cfg.URGENT ? `<label class="tog"><input type="checkbox" class="cu"> ${esc(L(cfg.URGENT))} <span class="muted">+${esc(cfg.URGENT.percent)}%</span></label>` : ''}
          ${(cfg.PROMOS || []).length ? `<input class="input cp" placeholder="${esc(t('promo'))}" maxlength="20" autocomplete="off">` : ''}
        </div>
        <span class="calc-msg"></span>
        <button class="btn sm calc-go">${t('order')}</button>
        ${S.user ? '' : `<span class="calc-hint muted">${t('loginHint')}</span>`}
      </div>` : ''}
      ${g.note ? `<p class="muted pnote">${esc(L(g.note))}</p>` : ''}
    </div>`).join('')}</div>`;
}

function bindCalc() {
  $$('.calc').forEach(box => {
    const q = $('.cq', box), u = $('.cu', box), p = $('.cp', box), sum = $('.calc-sum', box), go = $('.calc-go', box), msg = $('.calc-msg', box);
    const unit = Number(box.dataset.unit);
    const upd = () => {
      const n = Math.max(1, Math.min(500, parseInt(q.value, 10) || 1));
      let total = n * unit;
      const urgent = u && u.checked;
      if (urgent) total = Math.round(total * (1 + cfg.URGENT.percent / 100));
      const code = p ? p.value.trim().toUpperCase() : '';
      const found = code ? (cfg.PROMOS || []).find(x => x.code.toUpperCase() === code) : null;
      const used = S.orders.some(o => o.status !== 'cancelled');
      const promo = found && !used ? found : null;
      if (promo) total = Math.round(total * (1 - promo.percent / 100));
      msg.textContent = code ? (promo ? '✓ ' + t('promoOk') + ' (−' + promo.percent + '%)' : (found ? t('promoFirst') : t('promoBad'))) : '';
      msg.className = 'calc-msg ' + (code ? (promo ? 'ok' : 'bad') : '');
      sum.textContent = money(total);
      sum.animate([{ transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 250, easing: 'ease-out' });
      let text = `${t('waHi')} ${box.dataset.g} — ${n} ${box.dataset.u}`;
      if (urgent) text += `, ${L(cfg.URGENT)}`;
      if (promo) text += `, ${t('promoUse')} ${promo.code}`;
      box._order = { item: `${box.dataset.g} — ${n} ${box.dataset.u}`, qty: n, urgent: !!urgent, promo_code: promo ? promo.code : null, total };
    };
    go.onclick = () => placeOrder(box._order);
    q.oninput = upd; if (u) u.onchange = upd; if (p) p.oninput = upd; upd();
  });
  $$('[data-row]').forEach(b => b.onclick = () => placeOrder({ item: b.dataset.item, qty: 1, urgent: false, promo_code: null, total: Number(b.dataset.total) }));
}

async function placeOrder(o) {
  if (!S.user) {
    toast(t('needLogin'));
    try { sessionStorage.setItem('after', location.hash || '#/prices') } catch (e) {}
    location.hash = '#/register'; return;
  }
  const w = window.open('', '_blank');
  try {
    const r = await api.createOrder(o);
    S.orders = await api.myOrders(S.user.id);
    const who = [(S.profile && S.profile.full_name) || '', S.user.email || '', (S.profile && S.profile.phone) || ''].filter(Boolean).join(', ');
    let text = `${t('waOrder')} №${r.num}\n${o.item}`;
    if (o.urgent) text += `\n${L(cfg.URGENT)}`;
    if (o.promo_code) text += `\n${t('promo')}: ${o.promo_code}`;
    text += `\n${t('total')}: ${money(o.total)}\n${t('client')}: ${who}`;
    const url = waLink(text);
    if (w && !w.closed) w.location.href = url; else location.href = url;
    toast(t('orderSent'));
    route();
  } catch (e) {
    if (w && !w.closed) w.close();
    if (String(e && e.message).includes('PROMO_FIRST_ONLY')) { toast(t('promoFirst'), true); S.orders = await api.myOrders(S.user.id); route() }
    else fail(e);
  }
}


function shots(list, kind) {
  return list.map((r, i) => `<button class="shot rise ${kind}" data-shot="${esc(r.img)}" data-cap="${esc(L(r.cap || r))}" style="--r:${(i % 3 - 1) * 1.2}deg">
      <span class="pin" aria-hidden="true"></span>
      ${r.img ? `<img src="${esc(r.img)}" alt="${esc(L(r.cap || r))}" loading="lazy" draggable="false">` : ''}${r.text ? `<span class="rtext">“${esc(r.text)}”</span>` : ''}
      ${L(r.cap || r) ? `<span class="cap">${esc(L(r.cap || r))}</span>` : ''}
    </button>`).join('');
}
function reviewsSec() {
  const list = (S.reviews || []).map(r => ({ img: r.img_url, kk: r.name || '', ru: r.name || '', text: r.text_kk || '' })).concat(cfg.REVIEWS || []);
  if (!list.length) return '';
  return `<section class="rv"><div class="sec-h"><div><h2>${t('revT')}</h2><p class="muted" style="margin:8px 0 0">${t('revP')}</p></div></div>
    <div class="shots rev">${shots(list, 'r')}</div></section>`;
}
function projectsSec() {
  const list = cfg.PROJECTS || [];
  if (!list.length) return '';
  return `<section class="rv"><div class="sec-h"><div><h2>${t('prjT')}</h2><p class="muted" style="margin:8px 0 0">${t('prjP')}</p></div></div>
    <div class="shots prj">${shots(list, 'p')}</div></section>`;
}
async function loadReviews() { if (S.reviews) return; try { S.reviews = await api.reviews() } catch (e) { S.reviews = [] } }
function bindShots() {
  $$('.shot').forEach(b => b.onclick = () => b.dataset.shot && openModal(`<div class="lb"><img src="${esc(b.dataset.shot)}" alt="" draggable="false"><div class="lb-shield"></div></div>${b.dataset.cap ? `<p class="muted" style="margin:12px 0 0">${esc(b.dataset.cap)}</p>` : ''}`, c => c.classList.add('wide')));
}
document.addEventListener('contextmenu', e => { if (e.target.closest('.shot, .lb')) e.preventDefault() });

function offers() {
  const items = [];
  (cfg.PROMOS || []).forEach(pr => items.push(`<div class="offer rise"><span class="ob">${esc(pr.code)}</span><b>${esc(L(pr))}</b><span class="muted">${t('promo')}: ${esc(pr.code)}</span></div>`));
  if (cfg.REFERRAL) items.push(`<div class="offer rise"><span class="ob">${icon('user', 20)}</span><b>${esc(L(cfg.REFERRAL))}</b></div>`);
  if (cfg.URGENT) items.push(`<div class="offer rise"><span class="ob">⚡</span><b>${esc(L(cfg.URGENT))}</b><span class="muted">+${esc(cfg.URGENT.percent)}%</span></div>`);
  return items.length ? `<section class="offers"><h2>${t('offT')}</h2><div class="offer-row">${items.join('')}</div></section>` : '';
}

function portfolio() {
  const list = cfg.PORTFOLIO || [];
  if (!list.length) return '';
  return `<section class="pf"><div class="sec-h"><div><h2>${t('pfT')}</h2><p class="muted" style="margin:8px 0 0">${t('pfP')}</p></div></div>
  <div class="grid">${list.map(w => {
    const k = kindOf(w.kind);
    const cv = w.cover ? `<img src="${esc(w.cover)}" alt="" loading="lazy">` : `<div class="gcover pf-cv" style="background:linear-gradient(135deg,#071426,${k.c[0]})"><small>${esc(lang === 'ru' ? (w.tagRu || '') : (w.tagKk || ''))}</small><b>${esc(L(w))}</b></div>`;
    return `<a class="card rise" href="${esc(w.url || '#')}" target="_blank" rel="noopener"><div class="cv">${cv}</div><div class="bd"><h3>${esc(L(w))}</h3><div class="ft"><span class="tag sky">${esc(L(k))}</span><span class="pf-open">${t('pfOpen')} →</span></div></div></a>`;
  }).join('')}</div></section>`;
}

async function pageHome() {
  await loadReviews();
  const sel = S.filter.level;
  const three = (cfg.PRICES || []).slice(0, 3).map((g, i) => {
    const k = KINDS[i] || KINDS[3], nums = (g.rows || []).map(r => r.price).filter(n => typeof n === 'number');
    return `<div class="gcover" style="background:linear-gradient(135deg,${k.c[0]},${k.c[1]})"><small>${nums.length ? (lang === 'kk' ? money(Math.min(...nums)) + ' ' + t('from') : t('from') + ' ' + money(Math.min(...nums))) : t('deal')}</small><b>${esc(L(g))}</b></div>`;
  });
  mount(`
  <section class="hero">
    <div>
      <h1>${t('heroT')}</h1>
      <p>${t('heroP')}</p>
      <div class="badges">${cfg.DELIVERY ? `<span class="bdg">⚡ ${esc(L(cfg.DELIVERY))}</span>` : ''}${cfg.GUARANTEE ? `<span class="bdg">✓ ${esc(L(cfg.GUARANTEE))}</span>` : ''}${(cfg.PROMOS || [])[0] ? `<span class="bdg gold">${esc(L(cfg.PROMOS[0]))} · ${esc(cfg.PROMOS[0].code)}</span>` : ''}</div>
      <div class="cta"><a class="btn" href="#/prices">${t('toCatalog')}</a><a class="btn ghost" href="${esc(waLink(t('waHi')))}" target="_blank" rel="noopener">${t('askWa')}</a></div>
    </div>
    <div class="stack3" aria-hidden="true">${three.map(h => `<div class="cover">${h}</div>`).join('')}</div>
  </section>
  <section class="who rise">
    <h2>${t('whoT')}</h2><p class="muted" style="margin:0 0 16px">${t('whoP')}</p>
    <div class="chips">${ROLES.map(r => `<button class="chip ${sel === r.k ? 'on' : ''}" data-role="${r.k}">${icon(r.ic, 18)} ${esc(L(r))}</button>`).join('')}</div>
  </section>
  <section>
    <div class="sec-h"><h2>${t('newT')}</h2><a class="btn ghost sm" href="#/prices">${t('all')} →</a></div>
    ${priceBlocks()}
  </section>
  ${reviewsSec()}
  ${offers()}
  <section class="steps">
    ${[['user', 's1'], ['cart', 's2'], ['open', 's3']].map(([ic, k]) => `<div class="step rise"><div class="ic">${icon(ic)}</div><h3>${t(k + 'T')}</h3><p>${t(k + 'P')}</p></div>`).join('')}
  </section>`);
  bindCalc(); bindShots();
  $$('[data-role]').forEach(b => b.onclick = async () => {
    S.filter.level = S.filter.level === b.dataset.role ? '' : b.dataset.role;
    if (S.user && S.filter.level) { try { await api.updateProfile(S.user.id, { role: S.filter.level }); S.profile.role = S.filter.level } catch (e) {} }
    pageHome();
  });
}

async function pagePrices() {
  await loadReviews();
  mount(`
  <div class="sec-h"><div><h1>${t('catalog')}</h1><p class="muted" style="margin:10px 0 0;max-width:60ch">${t('pricesP')}</p></div>
  <a class="btn" href="${esc(waLink(t('waHi')))}" target="_blank" rel="noopener">${t('askWa')}</a></div>
  ${priceBlocks()}
  ${offers()}
  ${reviewsSec()}
`);
  bindCalc(); bindShots();
}

async function pageItem(id) {
  const p = (await loadProducts()).find(x => String(x.id) === id);
  if (!p) { mount(`<a class="back" href="#/cabinet">← ${t('back')}</a><div class="empty">${t('nothing')}</div>`); return }
  const st = myStatus(p.id);
  const isAdmin = S.profile && S.profile.is_admin;
  let action = `<button class="btn sun" id="buy">${icon('cart', 18)} ${t('buy')} · ${money(p.price)}</button>`;
  if (st === 'paid' || isAdmin) action = `<button class="btn" id="openW">${icon('open', 18)} ${t('open')}</button>`;
  else if (st === 'pending') action = `<span class="tag wait" style="align-self:flex-start;padding:10px 14px">${t('pending')}</span>`;
  mount(`
  <a class="back" href="#/cabinet">← ${t('back')}</a>
  <div class="item">
    <div class="big-cv">${cover(p)}</div>
    <div class="panel">
      <div class="tags"><span class="tag sky">${esc(L(kindOf(p.kind)))}</span>${p.subject ? `<span class="tag">${esc(p.subject)}</span>` : ''}${p.pages ? `<span class="tag">${esc(p.pages)} ${t('pages')}</span>` : ''}</div>
      <h1 style="font-size:clamp(26px,3.4vw,40px)">${esc(titleOf(p))}</h1>
      <div class="price">${money(p.price)}</div>
      ${action}
      ${descOf(p) ? `<p class="desc">${esc(descOf(p))}</p>` : ''}
      ${(p.levels || []).length ? `<div><div class="muted" style="font-size:14px;margin-bottom:6px">${t('forWhom')}</div><div class="tags">${p.levels.map(l => roleOf(l) ? `<span class="tag">${esc(L(roleOf(l)))}</span>` : '').join('')}</div></div>` : ''}
    </div>
  </div>`);
  const b = $('#buy'); if (b) b.onclick = () => buy(p);
  const o = $('#openW'); if (o) o.onclick = () => openWork(p.id);
}

function buy(p) {
  if (!S.user) { toast(t('loginFirst')); try { sessionStorage.setItem('after', location.hash) } catch (e) {} location.hash = '#/login'; return }
  openModal(`
    <h2>${t('payT')}</h2>
    <p class="muted">${esc(titleOf(p))}</p>
    <div class="paybox"><span>${t('payP')}</span><b>${esc(cfg.KASPI_PHONE || '')}</b><span>${esc(cfg.KASPI_NAME || '')} · <strong>${money(p.price)}</strong></span></div>
    <form class="form" id="payF">
      <label>${t('payNote')}<input class="input" name="note" required maxlength="120" value="${esc(S.profile && S.profile.full_name || '')}"></label>
      <button class="btn sun" type="submit">${t('payDone')}</button>
    </form>`, c => {
    $('#payF', c).onsubmit = async e => {
      e.preventDefault(); const btn = $('button[type=submit]', c); btn.disabled = true;
      try { await api.request(S.user.id, p.id, e.target.note.value.trim()); S.mine = await api.myPurchases(S.user.id); closeModal(); toast(t('payAfter')); pageItem(String(p.id)) }
      catch (er) { btn.disabled = false; fail(er) }
    };
  });
}


async function pageView(pid) {
  if (!S.user) { try { sessionStorage.setItem('after', location.hash) } catch (e) {} location.hash = '#/login'; return }
  mount(`<div class="empty">…</div>`);
  const c = await api.content(pid);
  if (!c || !c.file_path) { toast(t('noContent'), true); location.hash = '#/cabinet'; return }
  const html = await api.fileText(c.file_path);
  const p = (await loadProducts()).find(x => String(x.id) === pid) || (S.mine.find(m => m.product_id === pid) || {}).products || {};
  closeViewer();
  document.body.insertAdjacentHTML('beforeend', `<div id="viewer" class="viewer">
    <div class="vbar"><a class="btn ghost sm" href="#/cabinet">← ${t('toCab')}</a><b>${esc(titleOf(p) || '')}</b><button class="btn sm" id="vfs">⛶ ${t('viewFull')}</button></div>
    <div class="vstage" id="vstage"><iframe id="vframe" title="" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation" allow="fullscreen; autoplay; encrypted-media" allowfullscreen></iframe><div class="wm" aria-hidden="true"><img src="brand/mark.svg" alt=""><span>Tez Kömek</span></div></div>
  </div>`);
  document.body.style.overflow = 'hidden';
  $('#vframe').srcdoc = html;
  $('#vfs').onclick = () => { const s = $('#vstage'); try { document.fullscreenElement ? document.exitFullscreen() : s.requestFullscreen().catch(() => {}) } catch (e) {} };
  G.viewing = pid;
  api.logOpen(deviceId(), pid).catch(() => {});
  guardPing();
}

function closeViewer() {
  const v = $('#viewer'); if (v) v.remove();
  G.viewing = null; document.body.style.overflow = '';
}
async function openWork(pid) {
  try {
    const c0 = await api.content(pid);
    if (c0 && c0.file_path && /\.html?$/i.test(c0.file_path)) { location.hash = '#/view/' + encodeURIComponent(pid); return }
    api.logOpen(deviceId(), pid).catch(() => {});
    const c = await api.content(pid);
    if (!c || (!c.link_url && !c.file_path)) { toast(t('noContent'), true); return }
    const url = c.link_url || await api.fileUrl(c.file_path);
    window.open(url, '_blank', 'noopener') || (location.href = url);
  } catch (e) { fail(e) }
}

function pageLogin(mode) {
  if (S.user) { location.hash = '#/cabinet'; return }
  const reg = mode === 'register';
  mount(`
  <div class="auth panel">
    <h1 style="font-size:32px">${reg ? t('register') : t('login')}</h1>
    <form class="form" id="authF">
      ${reg ? `<label>${t('name')}<input class="input" name="name" required autocomplete="name"></label>` : ''}
      <label>${t('email')}<input class="input" name="email" type="email" required autocomplete="email"></label>
      <label>${t('password')}<input class="input" name="pw" type="password" required minlength="6" autocomplete="${reg ? 'new-password' : 'current-password'}"></label>
      ${reg ? `<p class="muted" style="font-size:13px;margin:0">${t('consent')} <a href="#/privacy">${t('privT')}</a></p>` : ''}
      <button class="btn" type="submit">${reg ? t('register') : t('login')}</button>
    </form>
    ${reg ? '' : `<button class="btn ghost sm" id="forgot" style="align-self:center">${t('forgot')}</button>`}
    <p class="alt">${reg ? t('haveAcc') + ` <a href="#/login">${t('login')}</a>` : t('noAcc') + ` <a href="#/register">${t('register')}</a>`}</p>
  </div>`);
  $('#authF').onsubmit = async e => {
    e.preventDefault(); const f = e.target, btn = $('button[type=submit]', f); btn.disabled = true;
    try {
      if (reg) {
        const r = await api.signUp(f.email.value.trim(), f.pw.value, f.name.value.trim());
        if (!r.session) { btn.disabled = false; mount(`<div class="auth panel"><h2>${t('welcome')}</h2><p>${t('checkMail')}</p><a class="btn" href="#/login">${t('login')}</a></div>`); return }
      } else await api.signIn(f.email.value.trim(), f.pw.value);
      await afterAuth();
    } catch (er) { btn.disabled = false; fail(er) }
  };
  const fg = $('#forgot'); if (fg) fg.onclick = async () => {
    const em = $('#authF').email.value.trim(); if (!em) { $('#authF').email.focus(); return }
    try { await api.reset(em); toast(t('resetSent')) } catch (er) { fail(er) }
  };
}

async function afterAuth() {
  await loadMe(); G.claimed = false; await guardStart(); toast(t('welcome'));
  let next = null; try { next = sessionStorage.getItem('after'); sessionStorage.removeItem('after') } catch (e) {}
  location.hash = next || '#/cabinet'; route();
}

function askRole() {
  openModal(`<h2>${t('roleT')}</h2><p class="muted">${t('roleP')}</p>
    <div class="roles">${ROLES.map(r => `<button data-r="${r.k}">${icon(r.ic, 26)}<span>${esc(L(r))}</span></button>`).join('')}</div>`, c => {
    $$('[data-r]', c).forEach(b => b.onclick = async () => {
      try { await api.updateProfile(S.user.id, { role: b.dataset.r }); S.profile.role = b.dataset.r; S.filter.level = b.dataset.r; closeModal(); toast(t('saved')); route() } catch (e) { fail(e) }
    });
  });
}

async function pageCabinet() {
  if (!S.user) { location.hash = '#/login'; return }
  S.mine = await api.myPurchases(S.user.id);
  S.orders = await api.myOrders(S.user.id);
  const pr = S.profile || {};
  mount(`
  <div class="sec-h"><h1>${t('cabinet')}</h1></div>
  <div class="cab">
    <form class="panel form" id="profF">
      <h3>${t('profile')}</h3>
      <label>${t('name')}<input class="input" name="name" value="${esc(pr.full_name || '')}"></label>
      <label>${t('phone')}<input class="input" name="phone" type="tel" value="${esc(pr.phone || '')}"></label>
      <label>${t('role')}<select class="input" name="role"><option value="">—</option>${ROLES.map(r => `<option value="${r.k}" ${pr.role === r.k ? 'selected' : ''}>${esc(L(r))}</option>`).join('')}</select></label>
      <div class="muted" style="font-size:14px">${esc(S.user.email || '')}</div>
      <button class="btn" type="submit">${t('save')}</button>
    </form>
    <section>
      <h2 style="margin-bottom:16px">${t('myOrders')}</h2>
      <div class="list" style="margin-bottom:34px">${S.orders.map((o, i) => `
        <div class="li" style="animation-delay:${i * 60}ms">
          <div class="onum">№${esc(o.num)}</div>
          <div class="tx"><b>${esc(o.item)}</b><span class="muted" style="font-size:14px">${money(o.total)} · ${new Date(o.created_at).toLocaleDateString()}${o.urgent ? ' · ⚡' : ''}${o.promo_code ? ' · ' + esc(o.promo_code) : ''}</span></div>
          <div class="ac">${ostTag(o.status)}</div>
        </div>`).join('') || `<div class="empty">${t('noOrders')}<br><br><a class="btn sm" href="#/prices">${t('catalog')}</a></div>`}</div>
      <h2 style="margin-bottom:16px">${t('myWorks')}</h2>
      <div class="list">${S.mine.map((m, i) => { const p = m.products || {}; return `
        <div class="li" style="animation-delay:${i * 60}ms">
          <div class="th">${cover(p)}</div>
          <div class="tx"><b>${esc(titleOf(p))}</b><span class="muted" style="font-size:14px">${money(p.price)} · ${new Date(m.created_at).toLocaleDateString()}</span></div>
          <div class="ac">${statusTag(m.status)}${m.status === 'paid' ? `<button class="btn sm" data-open="${esc(m.product_id)}">${t('open')}</button>` : ''}</div>
        </div>` }).join('') || `<div class="empty">${t('noWorks')}<br><br><a class="btn sm" href="#/prices">${t('catalog')}</a></div>`}</div>
    </section>
  </div>`);
  $('#profF').onsubmit = async e => {
    e.preventDefault(); const f = e.target;
    const patch = { full_name: f.name.value.trim(), phone: f.phone.value.trim(), role: f.role.value || null };
    try { await api.updateProfile(S.user.id, patch); Object.assign(S.profile, patch); toast(t('saved')); renderChrome() } catch (er) { fail(er) }
  };
  $$('[data-open]').forEach(b => b.onclick = () => openWork(b.dataset.open));
}

/* ============================ Админ панель ============================ */
async function markReview(file) {
  const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(file) });
  const k = Math.min(1, 1400 / Math.max(img.width, img.height));
  const w = Math.round(img.width * k), h = Math.round(img.height * k);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d');
  g.drawImage(img, 0, 0, w, h);
  const fs = Math.max(14, Math.round(w * 0.035)), pad = Math.round(fs * 0.6);
  const logo = await new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = 'brand/mark.svg' });
  g.font = `700 ${fs}px Inter, sans-serif`; const tw = g.measureText('Tez Kömek').width, ls = logo ? fs * 1.3 : 0;
  const bw = tw + ls + pad * (logo ? 3 : 2), bh = fs * 1.3 + pad, x = w - bw - pad, y = h - bh - pad;
  g.globalAlpha = .82; g.fillStyle = '#fff'; g.beginPath(); g.roundRect ? g.roundRect(x, y, bw, bh, bh / 2) : g.rect(x, y, bw, bh); g.fill();
  g.globalAlpha = 1; if (logo) g.drawImage(logo, x + pad, y + (bh - ls) / 2, ls, ls);
  g.fillStyle = '#0b1f3a'; g.textBaseline = 'middle'; g.fillText('Tez Kömek', x + pad + (logo ? ls + pad : 0), y + bh / 2 + 1);
  return await new Promise(ok => cv.toBlob(ok, 'image/jpeg', .88));
}

async function pageAdmin(tab) {
  if (!S.profile || !S.profile.is_admin) { location.hash = '#/'; return }
  tab = tab || 'orders';
  const [reqs, prods, users, ords] = await Promise.all([api.allPurchases(), loadProducts(true), api.users(), api.allOrders()]);
  const pend = reqs.filter(r => r.status === 'pending').length;
  const fresh = ords.filter(o => o.status === 'new').length;
  const tabs = `<div class="tabs">${[['orders', t('orders') + (fresh ? `<span class="badge">${fresh}</span>` : '')], ['reqs', t('reqs') + (pend ? `<span class="badge">${pend}</span>` : '')], ['works', t('works2')], ['users', t('users')], ['revs', t('revT')], ['act', t('act')]].map(([k, l]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  let body = '';
  let A = null;
  if (tab === 'act') A = await api.activity();
  let R = []; if (tab === 'revs') R = await api.reviews();
  if (tab === 'act') {
    const now = Date.now(), ago = d => d ? new Date(d).toLocaleString() : t('never');
    const pname = id => { const p = prods.find(x => String(x.id) === String(id)); return p ? titleOf(p) : '' };
    const uname = id => { const u = A.users.find(x => x.id === id); return u ? (u.full_name || u.email) : '' };
    const devLabel = (uid, did) => { const d = A.devs.find(x => x.user_id === uid && x.device_id === did); return d ? d.label : '' };
    body = `<div class="scroll"><table class="t"><thead><tr><th>${t('who')}</th><th>${t('online')}</th><th>${t('nowOpen')}</th><th>${t('devices')}</th><th>${t('opens')}</th><th></th></tr></thead><tbody>
    ${A.users.map(u => {
      const s = A.sess.find(x => x.user_id === u.id);
      const on = s && s.device_id !== 'admin-kick' && now - new Date(s.updated_at).getTime() < 150000;
      const dv = A.devs.filter(x => x.user_id === u.id);
      const op = A.evs.filter(x => x.user_id === u.id && x.event === 'open').length;
      return `<tr><td>${esc(u.full_name || '—')}${u.blocked ? ` <span class="tag no">${t('blockedL')}</span>` : ''}<br><span class="muted">${esc(u.email || '')}</span></td>
        <td>${on ? `<span class="dot on"></span> ${t('online')}` : `<span class="dot"></span> <span class="muted">${ago(u.last_seen)}</span>`}</td>
        <td>${on && s.product_id ? esc(pname(s.product_id)) : '—'}</td>
        <td title="${esc(dv.map(d => d.label).join(', '))}">${dv.length}${dv.length > 2 ? ` <span class="tag no">${t('manyDev')}</span>` : ''}<br><span class="muted" style="font-size:12px">${esc(dv.slice(0, 3).map(d => d.label).join(', '))}</span></td>
        <td>${op}</td>
        <td style="white-space:nowrap">${u.is_admin ? '' : `<button class="btn ghost sm" data-kick="${esc(u.id)}">${t('kick')}</button> <button class="btn ${u.blocked ? 'sm' : 'danger sm'}" data-block="${esc(u.id)}" data-v="${u.blocked ? 0 : 1}">${u.blocked ? t('unblock') : t('block')}</button>`}</td></tr>`;
    }).join('')}
    </tbody></table></div>
    <h2 style="margin:34px 0 14px">${t('events')}</h2>
    <div class="list">${A.evs.slice(0, 60).map(e => `<div class="li" style="padding:10px 14px"><span class="ev ${esc(e.event)}"></span><div class="tx" style="display:block"><b>${esc(uname(e.user_id))}</b> ${esc(t('ev_' + e.event))}${e.product_id ? ` <b>«${esc(pname(e.product_id))}»</b>` : ''}<br><span class="muted" style="font-size:13px">${new Date(e.created_at).toLocaleString()} · ${esc(devLabel(e.user_id, e.device_id) || '')}</span></div></div>`).join('') || `<div class="empty">${t('nothing')}</div>`}</div>`;
  } else if (tab === 'revs') {
    body = `<div class="sec-h"><p class="muted" style="margin:0;max-width:60ch">${t('revHint')}</p></div>
    <form class="form" id="rvf" style="max-width:520px;margin-bottom:26px">
      <label>${t('revImg')}<input class="input" name="img" type="file" accept="image/*"></label>
      <label>${t('revName')}<input class="input" name="name" maxlength="60"></label>
      <label>${t('revText')}<textarea class="input" name="text" maxlength="400"></textarea></label>
      <button class="btn sun" type="submit">+ ${t('add')}</button>
    </form>
    <div class="list">${R.map(r => `<div class="li"><div class="th">${r.img_url ? `<img src="${esc(r.img_url)}" alt="">` : ''}</div><div class="tx"><b>${esc(r.name || '—')}</b><span class="muted" style="font-size:14px">${esc(r.text_kk || '')}</span></div>
      <div class="ac"><button class="btn danger sm" data-rdel="${esc(r.id)}">${t('del')}</button></div></div>`).join('') || `<div class="empty">${t('nothing')}</div>`}</div>`;
  } else if (tab === 'orders') {
    body = `<div class="scroll"><table class="t"><thead><tr><th>№</th><th>${t('date')}</th><th>${t('client')}</th><th>${t('work')}</th><th>${t('total')}</th><th>${t('status')}</th></tr></thead><tbody>
    ${ords.map(o => { const pr = o.profiles || {}; const wa = (pr.phone || '').replace(/\D/g, ''); return `<tr><td><b>${esc(o.num)}</b></td><td>${new Date(o.created_at).toLocaleString()}</td>
      <td>${esc(pr.full_name || '—')}<br><span class="muted">${esc(pr.email || '')}</span>${wa ? `<br><a href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">${esc(pr.phone)}</a>` : ''}</td>
      <td>${esc(o.item)}${o.urgent ? ' <span class="tag hot">⚡</span>' : ''}${o.promo_code ? ` <span class="tag sky">${esc(o.promo_code)}</span>` : ''}</td><td><b>${money(o.total)}</b></td>
      <td><select class="input" style="min-width:150px" data-ost="${esc(o.id)}">${['new', 'in_work', 'done', 'cancelled'].map(s => `<option value="${s}" ${o.status === s ? 'selected' : ''}>${esc(t('st_' + s))}</option>`).join('')}</select></td></tr>` }).join('') || `<tr><td colspan="6" class="muted">${t('noOrders')}</td></tr>`}
    </tbody></table></div>`;
  } else if (tab === 'reqs') {
    body = `<div class="scroll"><table class="t"><thead><tr><th>${t('date')}</th><th>${t('who')}</th><th>${t('work')}</th><th>${t('payNote')}</th><th>${t('status')}</th><th></th></tr></thead><tbody>
    ${reqs.map(r => `<tr><td>${new Date(r.created_at).toLocaleString()}</td><td>${esc((r.profiles && (r.profiles.full_name || r.profiles.email)) || '')}<br><span class="muted">${esc(r.profiles && r.profiles.email || '')}${r.profiles && r.profiles.phone ? ' · ' + esc(r.profiles.phone) : ''}</span></td>
      <td>${esc(r.products ? titleOf(r.products) : '')}<br><b>${money(r.products && r.products.price)}</b></td><td>${esc(r.payer_note || '')}</td><td>${statusTag(r.status)}</td>
      <td style="white-space:nowrap">${r.status !== 'paid' ? `<button class="btn sm" data-ok="${esc(r.id)}">${t('approve')}</button>` : ''} ${r.status === 'pending' ? `<button class="btn danger sm" data-no="${esc(r.id)}">${t('reject')}</button>` : ''}</td></tr>`).join('') || `<tr><td colspan="6" class="muted">${t('nothing')}</td></tr>`}
    </tbody></table></div>`;
  } else if (tab === 'works') {
    body = `<div class="sec-h"><p class="muted" style="margin:0;max-width:60ch">${t('worksHint')}</p><button class="btn sun" id="addW">+ ${t('add')}</button></div>
    <div class="list">${prods.map(p => `<div class="li"><div class="th">${cover(p)}</div><div class="tx"><b>${esc(titleOf(p))}</b><span class="muted" style="font-size:14px">${esc(L(kindOf(p.kind)))} · ${money(p.price)}</span></div>
      <div class="ac"><button class="btn ghost sm" data-edit="${esc(p.id)}">${t('edit')}</button><button class="btn danger sm" data-del="${esc(p.id)}">${t('del')}</button></div></div>`).join('') || `<div class="empty">${t('nothing')}</div>`}</div>`;
  } else {
    body = `<div class="scroll"><table class="t"><thead><tr><th>${t('who')}</th><th>${t('role')}</th><th>${t('bought')}</th><th>${t('grant')}</th></tr></thead><tbody>
    ${users.map(u => { const n = reqs.filter(r => r.user_id === u.id && r.status === 'paid').length; return `<tr><td>${esc(u.full_name || '—')}${u.is_admin ? ' <span class="tag sky">admin</span>' : ''}<br><span class="muted">${esc(u.email || '')}${u.phone ? ' · ' + esc(u.phone) : ''}</span></td>
      <td>${esc(roleOf(u.role) ? L(roleOf(u.role)) : '—')}</td><td>${n}</td>
      <td><div style="display:flex;gap:8px"><select class="input" style="min-width:200px" data-gsel="${esc(u.id)}"><option value="">${t('choose')}</option>${prods.map(p => `<option value="${esc(p.id)}">${esc(titleOf(p))}</option>`).join('')}</select><button class="btn sm" data-grant="${esc(u.id)}">${t('grant')}</button></div></td></tr>` }).join('')}
    </tbody></table></div>`;
  }
  mount(`<div class="sec-h"><h1>${t('admin')}</h1></div>${tabs}${body}`);
  $$('[data-tab]').forEach(b => b.onclick = () => { location.hash = '#/admin/' + b.dataset.tab });
  $$('[data-block]').forEach(b => b.onclick = async () => { try { await api.setBlocked(b.dataset.block, b.dataset.v === '1'); if (b.dataset.v === '1') await api.kick(b.dataset.block); toast(t('saved')); pageAdmin('act') } catch (e) { fail(e) } });
  $$('[data-kick]').forEach(b => b.onclick = async () => { try { await api.kick(b.dataset.kick); toast(t('saved')); pageAdmin('act') } catch (e) { fail(e) } });
  $$('[data-ost]').forEach(sel => sel.onchange = async () => { try { await api.setOrderStatus(sel.dataset.ost, sel.value); toast(t('saved')) } catch (e) { fail(e) } });
  $$('[data-ok]').forEach(b => b.onclick = async () => { try { await api.setStatus(b.dataset.ok, 'paid'); toast(t('saved')); pageAdmin('reqs') } catch (e) { fail(e) } });
  $$('[data-no]').forEach(b => b.onclick = async () => { try { await api.setStatus(b.dataset.no, 'rejected'); pageAdmin('reqs') } catch (e) { fail(e) } });
  $$('[data-grant]').forEach(b => b.onclick = async () => {
    const pid = $(`[data-gsel="${CSS.escape(b.dataset.grant)}"]`).value; if (!pid) return;
    try { await api.grant(b.dataset.grant, pid); toast(t('saved')); pageAdmin('users') } catch (e) { fail(e) }
  });
  const aw = $('#addW'); if (aw) aw.onclick = () => editWork(null);
  const rvf = $('#rvf'); if (rvf) rvf.onsubmit = async e => {
    e.preventDefault(); const f = e.target, btn = $('button[type=submit]', f);
    const file = f.img.files[0], name = f.name.value.trim(), text = f.text.value.trim();
    if (!file && !text) return; btn.disabled = true;
    try {
      let img_url = null;
      if (file) img_url = await api.upload('covers', `reviews/${Date.now()}.jpg`, await markReview(file));
      await api.addReview({ img_url, name: name || null, text_kk: text || null });
      S.reviews = null; toast(t('saved')); pageAdmin('revs');
    } catch (er) { btn.disabled = false; fail(er) }
  };
  $$('[data-rdel]').forEach(b => b.onclick = async () => { try { await api.delReview(b.dataset.rdel); S.reviews = null; pageAdmin('revs') } catch (e) { fail(e) } });
  $$('[data-edit]').forEach(b => b.onclick = () => editWork(prods.find(p => String(p.id) === b.dataset.edit)));
  $$('[data-del]').forEach(b => b.onclick = () => openModal(`<h2>${t('confirmDel')}</h2><div class="cta" style="display:flex;gap:10px;margin-top:18px"><button class="btn danger" id="yes">${t('del')}</button><button class="btn ghost" data-close>${t('back')}</button></div>`, c => {
    $('#yes', c).onclick = async () => { try { await api.deleteProduct(b.dataset.del); closeModal(); S.products = null; pageAdmin('works') } catch (e) { fail(e) } };
  }));
}

async function editWork(p) {
  const c = p ? (await api.content(p.id) || {}) : {};
  p = p || { kind: 'presentation', levels: [], price: 0, published: false };
  openModal(`<h2>${p.id ? t('edit') : t('add')}</h2>
  <form class="form" id="wf">
    <label>${t('tKk')}<input class="input" name="title_kk" required value="${esc(p.title_kk || '')}"></label>
    <label>${t('tRu')}<input class="input" name="title_ru" value="${esc(p.title_ru || '')}"></label>
    <div class="row2">
      <label>${t('kind')}<select class="input" name="kind">${KINDS.map(k => `<option value="${k.k}" ${p.kind === k.k ? 'selected' : ''}>${esc(L(k))}</option>`).join('')}</select></label>
      <label>${t('subject')}<select class="input" name="subject"><option value=""></option>${(cfg.SUBJECTS || []).map(s => `<option ${p.subject === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></label>
    </div>
    <div class="row2">
      <label>${t('price')}<input class="input" name="price" type="number" min="0" step="100" required value="${esc(p.price)}"></label>
      <label>${t('pagesL')}<input class="input" name="pages" type="number" min="0" value="${esc(p.pages || '')}"></label>
    </div>
    <div><div style="font-weight:500;font-size:14px;margin-bottom:6px">${t('levels')}</div><div class="checks">${ROLES.map(r => `<label><input type="checkbox" name="lv" value="${r.k}" ${(p.levels || []).includes(r.k) ? 'checked' : ''}> ${esc(L(r))}</label>`).join('')}</div></div>
    <label>${t('dKk')}<textarea class="input" name="desc_kk">${esc(p.desc_kk || '')}</textarea></label>
    <label>${t('dRu')}<textarea class="input" name="desc_ru">${esc(p.desc_ru || '')}</textarea></label>
    <label>${t('cover')}<input class="input" name="cover" type="file" accept="image/*"></label>
    <label>${t('link')}<input class="input" name="link" type="url" placeholder="https://" value="${esc(c.link_url || '')}"></label>
    <label>${t('file')}<input class="input" name="file" type="file" accept=".html,.htm,.pdf,.ppt,.pptx,.doc,.docx,.zip">${c.file_path ? `<span class="muted" style="font-size:13px">${esc(c.file_path)}</span>` : ''}</label>
    <button class="btn" type="submit">${t('save')}</button>
  </form>`, m => {
    $('#wf', m).onsubmit = async e => {
      e.preventDefault(); const f = e.target, btn = $('button[type=submit]', f); btn.disabled = true;
      try {
        const rec = {
          title_kk: f.title_kk.value.trim(), title_ru: f.title_ru.value.trim() || null, kind: f.kind.value, subject: f.subject.value || null,
          price: parseInt(f.price.value, 10) || 0, pages: parseInt(f.pages.value, 10) || null,
          levels: $$('input[name=lv]:checked', f).map(x => x.value), desc_kk: f.desc_kk.value.trim() || null, desc_ru: f.desc_ru.value.trim() || null,
          published: false
        };
        if (p.id) rec.id = p.id;
        const cf = f.cover.files[0];
        if (cf) rec.cover_url = await api.upload('covers', `${Date.now()}-${cf.name.replace(/[^\w.\-]/g, '_')}`, cf);
        const id = await api.saveProduct(rec);
        const wf = f.file.files[0];
        const content = { product_id: id, link_url: f.link.value.trim() || null, file_path: c.file_path || null };
        if (wf) content.file_path = await api.upload('works', `${id}/${Date.now()}-${wf.name.replace(/[^\w.\-]/g, '_')}`, wf);
        await api.saveContent(content);
        S.products = null; closeModal(); toast(t('saved')); pageAdmin('works');
      } catch (er) { btn.disabled = false; fail(er) }
    };
  });
}


const DOCS = {
  about: {
    kk: (n, wa) => `
      <h1>Біз туралы</h1>
      <p class="lead"><b>${n}</b> — мұғалімдерге, оқушыларға, студенттерге және магистранттарға оқу материалдарын дайындауға көмектесетін қызмет.</p>
      <h2>Не істейміз</h2>
      <ul><li>Презентациялар (Canva, PowerPoint, 3D анимациялы)</li><li>Рефераттар — тақырып бойынша құрылымы мен мазмұны</li><li>Мұғалімдерге қысқа мерзімді жоспарлар (ҚМЖ), ашық сабақ пен тәрбие сағатының материалдары</li></ul>
      <h2>Тапсырыс қалай жүреді</h2>
      <ol><li>Сайтқа тіркеліп, бағалар бетінен қажет жұмысты таңдайсыз.</li><li>Тапсырыс нөмірімен бізге WhatsApp арқылы келеді, мерзімі мен талаптарын келісеміз.</li><li>Төлем қолмен, банк аударымы арқылы жасалады. Сайт карта деректерін ешқашан сұрамайды.</li><li>Дайын жұмыс жеке кабинетіңізде ашылады.</li></ol>
      <h2>Байланыс</h2>
      <p>${wa}</p>
      <p class="muted">Сайт банктің немесе төлем жүйесінің ресми сайты емес және олардың атынан әрекет етпейді.</p>`,
    ru: (n, wa) => `
      <h1>О нас</h1>
      <p class="lead"><b>${n}</b> — сервис, который помогает учителям, школьникам, студентам и магистрантам готовить учебные материалы.</p>
      <h2>Что мы делаем</h2>
      <ul><li>Презентации (Canva, PowerPoint, 3D с анимацией)</li><li>Рефераты — структура и содержание по теме</li><li>Для учителей: краткосрочные планы (КСП), материалы к открытым урокам и классным часам</li></ul>
      <h2>Как проходит заказ</h2>
      <ol><li>Вы регистрируетесь на сайте и выбираете работу на странице цен.</li><li>Заказ с номером приходит нам в WhatsApp, мы согласуем сроки и требования.</li><li>Оплата — вручную, банковским переводом. Сайт никогда не запрашивает данные карты.</li><li>Готовая работа открывается в вашем личном кабинете.</li></ol>
      <h2>Контакты</h2>
      <p>${wa}</p>
      <p class="muted">Сайт не является официальным сайтом банка или платёжной системы и не действует от их имени.</p>`
  },
  privacy: {
    kk: (n, wa) => `
      <h1>Құпиялылық саясаты</h1>
      <p class="lead">Бұл бетте ${n} сайты қандай деректер жинайтыны және оларды қалай пайдаланатыны жазылған.</p>
      <h2>Қандай деректер жиналады</h2>
      <ul><li>Тіркелу кезінде: аты-жөніңіз, email, құпиясөз (шифрланған түрде сақталады, біз оны көрмейміз).</li><li>Өзіңіз қалауыңызша: телефон нөмірі және мәртебеңіз (мұғалім, оқушы, студент т.б.).</li><li>Тапсырыстарыңыз: не тапсырыс бергеніңіз, күні, сомасы, күйі.</li></ul>
      <h2>Не жиналмайды</h2>
      <p>Сайт банк картасының деректерін, Kaspi немесе басқа банктің логині мен құпиясөзін, SMS кодтарын <b>ешқашан</b> сұрамайды. Мұндай деректерді біздің атымыздан сұраса — бұл алаяқтық.</p>
      <h2>Деректер не үшін қолданылады</h2>
      <ul><li>Тапсырысты орындау және сізбен байланысу.</li><li>Дайын жұмысты жеке кабинетіңізде көрсету.</li></ul>
      <p>Деректеріңіз үшінші тұлғаларға сатылмайды және берілмейді.</p>
      <h2>Қай жерде сақталады</h2>
      <p>Деректер Supabase бұлттық дерекқорында сақталады; оған тек сайт әкімшісі қол жеткізе алады. Байланыс қорғалған (HTTPS).</p>
      <h2>Деректерді өшіру</h2>
      <p>Аккаунтыңызды және барлық деректеріңізді өшіргіңіз келсе, бізге жазыңыз: ${wa}</p>`,
    ru: (n, wa) => `
      <h1>Политика конфиденциальности</h1>
      <p class="lead">Здесь описано, какие данные собирает сайт ${n} и как они используются.</p>
      <h2>Какие данные собираются</h2>
      <ul><li>При регистрации: имя, email, пароль (хранится в зашифрованном виде, мы его не видим).</li><li>По желанию: номер телефона и статус (учитель, школьник, студент и т.д.).</li><li>Ваши заказы: что заказано, дата, сумма, статус.</li></ul>
      <h2>Что не собирается</h2>
      <p>Сайт <b>никогда</b> не запрашивает данные банковской карты, логин и пароль от Kaspi или другого банка, SMS-коды. Если кто-то просит их от нашего имени — это мошенничество.</p>
      <h2>Зачем используются данные</h2>
      <ul><li>Для выполнения заказа и связи с вами.</li><li>Для показа готовой работы в личном кабинете.</li></ul>
      <p>Данные не продаются и не передаются третьим лицам.</p>
      <h2>Где хранятся</h2>
      <p>Данные хранятся в облачной базе данных Supabase; доступ к ним есть только у администратора сайта. Соединение защищено (HTTPS).</p>
      <h2>Удаление данных</h2>
      <p>Чтобы удалить аккаунт и все данные, напишите нам: ${wa}</p>`
  }
};
function pageDoc(key) {
  const n = esc(cfg.SITE_NAME || 'Tez Kömek');
  const wa = cfg.WHATSAPP ? `WhatsApp: <a href="https://wa.me/${esc(cfg.WHATSAPP)}" target="_blank" rel="noopener">${esc(cfg.WHATSAPP_SHOW || '+' + cfg.WHATSAPP)}</a>` + (cfg.CONTACT_EMAIL ? ` · Email: <a href="mailto:${esc(cfg.CONTACT_EMAIL)}">${esc(cfg.CONTACT_EMAIL)}</a>` : '') : '';
  const d = DOCS[key];
  mount(`<article class="doc">${(d[lang] || d.kk)(n, wa)}</article>`);
}

/* ============================ Маршруттар ============================ */
async function route() {
  if (!location.hash.startsWith('#/view/')) closeViewer();
  renderChrome();
  const h = (location.hash || '#/').slice(1).split('/').filter(Boolean);
  try {
    if (!h.length) await pageHome();
    else if (h[0] === 'prices' || h[0] === 'catalog') await pagePrices();
    else if (h[0] === 'p') await pageItem(decodeURIComponent(h[1] || ''));
    else if (h[0] === 'login') pageLogin('login');
    else if (h[0] === 'register') pageLogin('register');
    else if (h[0] === 'cabinet') await pageCabinet();
    else if (h[0] === 'admin') await pageAdmin(h[1]);
    else if (h[0] === 'about' || h[0] === 'privacy') pageDoc(h[0]);
    else if (h[0] === 'view') { await pageView(decodeURIComponent(h[1] || '')); return }
    else await pageHome();
  } catch (e) { fail(e); mount(`<div class="empty">${t('err')}</div>`) }
  $('#view').focus({ preventScroll: true });
  if (S.user && S.profile && !S.profile.role && $('#modal').hidden) askRole();
}
addEventListener('hashchange', () => { if (!$('#modal').hidden) closeModal(); route() });

(async () => {
  $('#view').innerHTML = '<div class="grid"><div class="skel"></div><div class="skel"></div><div class="skel"></div></div>';
  // Ескерту: бұл callback ішінде Supabase шақыруларын күтуге (await) болмайды — supabase-js бұғатталып қалады.
  if (sb) sb.auth.onAuthStateChange((ev) => setTimeout(async () => {
    if (ev === 'PASSWORD_RECOVERY') {
      openModal(`<h2>${t('setPw')}</h2><form class="form" id="npF"><label>${t('newPw')}<input class="input" name="pw" type="password" minlength="6" required autocomplete="new-password"></label><button class="btn" type="submit">${t('save')}</button></form>`, c => {
        $('#npF', c).onsubmit = async e => { e.preventDefault(); try { await api.setPassword(e.target.pw.value); closeModal(); toast(t('saved')) } catch (er) { fail(er) } };
      });
    }
    if (ev === 'SIGNED_IN' && !S.user) { try { await loadMe(); await guardStart() } catch (e) { console.warn(e) } route() }
  }, 0));
  try { await loadMe(); await guardStart() } catch (e) { fail(e) }
  route();
})();
}
