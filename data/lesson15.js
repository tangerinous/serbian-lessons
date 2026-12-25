window.LESSONS[15] = {
  title: 'Поиск работы и собеседование',
  goals: [
    'Читать объявления о работе: <b>Potreban kuvar, plata po dogovoru</b>',
    'Позвонить работодателю: <b>Zovem zbog oglasa</b>',
    'Рассказать о себе и опыте на собеседовании',
    'Ответить на частые вопросы работодателя'
  ],
  dialog: {
    title: 'Собеседование',
    lines: [
      { who: 'Jovana', sr: 'Dobar dan! Izvolite, sedite.', ru: 'Добрый день! Пожалуйста, садитесь.' },
      { who: 'Ivan', sr: 'Dobar dan! Hvala.', ru: 'Добрый день! Спасибо.' },
      { who: 'Jovana', sr: 'Recite mi nešto o sebi.', ru: 'Расскажите мне немного о себе.' },
      { who: 'Ivan', sr: 'Zovem se Ivan. Ja sam kuvar. Radio sam pet godina u restoranu.', ru: 'Меня зовут Иван. Я повар. Я работал пять лет в ресторане.' },
      { who: 'Jovana', sr: 'Zašto tražite novi posao?', ru: 'Почему вы ищете новую работу?' },
      { who: 'Ivan', sr: 'Preselio sam se u Srbiju.', ru: 'Я переехал в Сербию.' },
      { who: 'Jovana', sr: 'Govorite li srpski?', ru: 'Вы говорите по-сербски?' },
      { who: 'Ivan', sr: 'Govorim malo, ali učim svaki dan.', ru: 'Немного, но учу каждый день.' },
      { who: 'Jovana', sr: 'Kada možete da počnete?', ru: 'Когда вы можете начать?' },
      { who: 'Ivan', sr: 'Mogu da počnem odmah.', ru: 'Могу начать сразу.' },
      { who: 'Jovana', sr: 'Odlično. Počinjete u ponedeljak.', ru: 'Отлично. Вы начинаете в понедельник.' }
    ]
  },
  grammar: [
    {
      title: 'Как читать объявление',
      html: '<div class="card" style="background:#f7f9ff"><b>Potreban kuvar</b><br>Iskustvo poželjno. Puno radno vreme.<br>Plata po dogovoru.<br>Pozovite: 064 123 456</div>' +
        '<table><tr><th>Слово</th><th>Значение</th></tr>' +
        '<tr><td><b>Potreban / Potrebna / Potrebno</b> + кто</td><td>Требуется (м.р. / ж.р. / ср.р.): <i>Potreban konobar, Potrebna sobarica</i></td></tr>' +
        '<tr><td><b>Traži se</b></td><td>Ищут: <i>Traži se radnik</i></td></tr>' +
        '<tr><td><b>Nudimo</b></td><td>Предлагаем: <i>Nudimo stalan posao</i></td></tr>' +
        '<tr><td><b>Iskustvo poželjno</b></td><td>Опыт желателен (не обязателен)</td></tr>' +
        '<tr><td><b>Plata po dogovoru</b></td><td>Зарплата договорная</td></tr>' +
        '<tr><td><b>Puno / skraćeno radno vreme</b></td><td>Полная / неполная занятость</td></tr>' +
        '<tr><td><b>Stalan / privremen / sezonski posao</b></td><td>Постоянная / временная / сезонная работа</td></tr>' +
        '<tr><td><b>Pozovite / Pošaljite CV</b></td><td>Позвоните / отправьте резюме</td></tr></table>'
    },
    {
      title: 'Звонок работодателю',
      html: '<table><tr><th>Что сказать</th><th>Значение</th></tr>' +
        '<tr><td><b>Halo?</b> / <b>Dobar dan.</b></td><td>Алло? / Добрый день.</td></tr>' +
        '<tr><td><b>Zovem zbog oglasa.</b></td><td>Я звоню по объявлению.</td></tr>' +
        '<tr><td><b>Da li je mesto još slobodno?</b></td><td>Место ещё свободно?</td></tr>' +
        '<tr><td><b>Mogu li da razgovaram sa menadžerom?</b></td><td>Могу я поговорить с менеджером?</td></tr>' +
        '<tr><td><b>Kada mogu da dođem na razgovor?</b></td><td>Когда я могу прийти на собеседование?</td></tr>' +
        '<tr><td><b>Možete li da ponovite, molim vas?</b></td><td>Повторите, пожалуйста.</td></tr>' +
        '<tr><td><b>Pozvaću vas kasnije.</b></td><td>Я перезвоню позже.</td></tr></table>' +
        '<p>После <b>zbog</b> слово в форме «как после nemam» (oglas → oglasa), после <b>sa</b> — <b>-om</b> (menadžer → menadžerom).</p>'
    },
    {
      title: 'Расскажите о себе',
      html: '<table><tr><th>Шаблон</th><th>Пример</th></tr>' +
        '<tr><td>Ja sam + профессия</td><td>Ja sam kuvar.</td></tr>' +
        '<tr><td>Radio / radila sam kao + кем + gde</td><td>Radio sam kao kuvar u restoranu.</td></tr>' +
        '<tr><td>Imam + число + godina iskustva</td><td>Imam pet godina iskustva.</td></tr>' +
        '<tr><td>Znam da + глагол</td><td>Znam da kuvam. Znam da vozim.</td></tr>' +
        '<tr><td>Govorim + язык</td><td>Govorim ruski i malo srpski.</td></tr>' +
        '<tr><td>Mogu da počnem + когда</td><td>Mogu da počnem odmah.</td></tr>' +
        '<tr><td>Spreman / spremna sam da radim…</td><td>Spreman sam da radim vikendom.</td></tr></table>' +
        '<div class="note"><b>Годы:</b> <i>jedna godina, dve godine, tri godine, četiri godine, pet godina</i>. Для вас достаточно «pet godina iskustva»: после «godina» слово «iskustvo» меняется на «iskustva».</div>'
    },
    {
      title: 'Вопросы работодателя',
      html: '<ul><li><b>Gde ste radili?</b> — Где вы работали?</li>' +
        '<li><b>Koliko godina iskustva imate?</b> — Сколько лет у вас опыта?</li>' +
        '<li><b>Zašto tražite posao?</b> — Почему вы ищете работу?</li>' +
        '<li><b>Kada možete da počnete?</b> — Когда вы можете начать?</li>' +
        '<li><b>Da li možete da radite vikendom?</b> — Можете работать по выходным?</li>' +
        '<li><b>Da li imate radnu dozvolu?</b> — У вас есть разрешение на работу?</li>' +
        '<li><b>Imate li preporuke?</b> — У вас есть рекомендации?</li></ul>' +
        '<div class="tip">На собеседовании отвечайте полными фразами и обращайтесь на «vi». Если не поняли — спросите: <i>Izvinite, možete li da ponovite?</i></div>'
    }
  ],
  phrases: [
    { sr: 'Zovem zbog oglasa', ru: 'Я звоню по объявлению', pron: 'зовем због огласа' },
    { sr: 'Da li je mesto još slobodno?', ru: 'Место ещё свободно?', pron: 'да ли е место йош слободно' },
    { sr: 'Mogu li da razgovaram sa menadžerom?', ru: 'Могу я поговорить с менеджером?', pron: 'могу ли да разговарам са менаджером' },
    { sr: 'Kada mogu da dođem na razgovor?', ru: 'Когда могу прийти на собеседование?', pron: 'када могу да доджем на разговор' },
    { sr: 'Dolazim na razgovor', ru: 'Я пришёл на собеседование', pron: 'долазим на разговор' },
    { sr: 'Recite mi nešto o sebi', ru: 'Расскажите мне немного о себе', pron: 'реците ми нешто о себи' },
    { sr: 'Radio sam kao kuvar', ru: 'Я работал поваром', pron: 'радио сам као кувар' },
    { sr: 'Imam pet godina iskustva', ru: 'У меня пять лет опыта', pron: 'имам пет година искуства' },
    { sr: 'Znam da kuvam', ru: 'Я умею готовить', pron: 'знам да кувам' },
    { sr: 'Govorim ruski i malo srpski', ru: 'Говорю по-русски и немного по-сербски', pron: 'говорим руски и мало српски' },
    { sr: 'Mogu da počnem odmah', ru: 'Могу начать сразу', pron: 'могу да почнем одмах' },
    { sr: 'Spreman sam da radim vikendom', ru: 'Я готов работать по выходным', pron: 'спреман сам да радим викендом' },
    { sr: 'Imam radnu dozvolu', ru: 'У меня есть разрешение на работу', pron: 'имам радну дозволу' },
    { sr: 'Javićete mi se?', ru: 'Вы мне сообщите?', pron: 'явићете ми се' },
    { sr: 'Hvala na pozivu', ru: 'Спасибо за приглашение', pron: 'хвала на позиву' }
  ],
  vocab: [
    { sr: 'oglas', ru: 'объявление', ex: 'Čitam oglas.', exRu: 'Я читаю объявление.' },
    { sr: 'poslodavac', ru: 'работодатель', ex: 'Poslodavac je tamo.', exRu: 'Работодатель там.' },
    { sr: 'razgovor', ru: 'собеседование; разговор', ex: 'Imam razgovor u deset.', exRu: 'У меня собеседование в десять.' },
    { sr: 'CV / biografija', ru: 'резюме', ex: 'Pošaljite mi CV.', exRu: 'Пришлите мне резюме.' },
    { sr: 'preporuka', ru: 'рекомендация', ex: 'Imam preporuku.', exRu: 'У меня есть рекомендация.' },
    { sr: 'po dogovoru', ru: 'по договорённости', ex: 'Plata je po dogovoru.', exRu: 'Зарплата договорная.' },
    { sr: 'puno radno vreme', ru: 'полный рабочий день', ex: 'Radim puno radno vreme.', exRu: 'Я работаю полный день.' },
    { sr: 'skraćeno radno vreme', ru: 'неполный рабочий день', ex: 'Tražim skraćeno radno vreme.', exRu: 'Я ищу неполный рабочий день.' },
    { sr: 'stalan posao', ru: 'постоянная работа', ex: 'Tražim stalan posao.', exRu: 'Я ищу постоянную работу.' },
    { sr: 'privremen posao', ru: 'временная работа', ex: 'Ovo je privremen posao.', exRu: 'Это временная работа.' },
    { sr: 'sezonski posao', ru: 'сезонная работа', ex: 'Tražim sezonski posao.', exRu: 'Я ищу сезонную работу.' },
    { sr: 'probni rad', ru: 'испытательный срок', ex: 'Probni rad traje dva meseca.', exRu: 'Испытательный срок длится два месяца.' },
    { sr: 'potreban / potrebna / potrebno', ru: 'требуется', ex: 'Potreban je kuvar.', exRu: 'Требуется повар.' },
    { sr: 'traži se', ru: 'ищется, требуется', ex: 'Traži se konobar.', exRu: 'Требуется официант.' },
    { sr: 'nudimo', ru: 'мы предлагаем', ex: 'Nudimo stalan posao.', exRu: 'Предлагаем постоянную работу.' },
    { sr: 'uslovi', ru: 'условия', ex: 'Uslovi su dobri.', exRu: 'Условия хорошие.' },
    { sr: 'obaveze', ru: 'обязанности', ex: 'Koje su obaveze?', exRu: 'Какие обязанности?' },
    { sr: 'radno mesto', ru: 'должность, рабочее место', ex: 'Radno mesto je slobodno.', exRu: 'Должность свободна.' },
    { sr: 'slobodno mesto', ru: 'вакансия, свободное место', ex: 'Ima li slobodnih mesta?', exRu: 'Есть ли свободные места?' },
    { sr: 'mejl', ru: 'электронная почта', ex: 'Pošaljite mejl.', exRu: 'Отправьте письмо.' },
    { sr: 'poslati (pošaljem)', ru: 'отправить', ex: 'Poslaću vam CV.', exRu: 'Я пришлю вам резюме.' },
    { sr: 'zvati (zovem)', ru: 'звать, звонить', ex: 'Zovem vas.', exRu: 'Я вам звоню.' },
    { sr: 'prijaviti se (prijavim se)', ru: 'подать заявку, записаться', ex: 'Prijavio sam se za posao.', exRu: 'Я подал заявку на работу.' },
    { sr: 'javiti se (javim se)', ru: 'выйти на связь, откликнуться', ex: 'Javiću vam se.', exRu: 'Я с вами свяжусь.' },
    { sr: 'razgovarati (razgovaram)', ru: 'разговаривать', ex: 'Mogu li da razgovaram sa šefom?', exRu: 'Могу ли я поговорить с шефом?' },
    { sr: 'sesti (sednem)', ru: 'сесть', ex: 'Izvolite, sedite.', exRu: 'Пожалуйста, садитесь.' },
    { sr: 'spreman / spremna', ru: 'готов / готова', ex: 'Spreman sam da radim.', exRu: 'Я готов работать.' },
    { sr: 'zainteresovan / zainteresovana', ru: 'заинтересован', ex: 'Zainteresovan sam za posao.', exRu: 'Я заинтересован в работе.' },
    { sr: 'vozačka dozvola', ru: 'водительские права', ex: 'Imam vozačku dozvolu.', exRu: 'У меня есть права.' },
    { sr: 'zbog', ru: 'из-за, по поводу', ex: 'Zovem zbog oglasa.', exRu: 'Я звоню по объявлению.' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Что значит объявление <b>Potreban kuvar</b>?',
      options: [
        { t: 'Требуется повар', ok: true, why: 'Верно. «Potreban» — «требуется» (мужской род, как «kuvar»).' },
        { t: 'Я ищу повара', ok: false, why: 'Это было бы «Tražim kuvara». Объявление написано без «я».' },
        { t: 'Повар не нужен', ok: false, why: 'Отрицание выражается словами «ne treba» или «nije potreban».' },
        { t: 'Работает повар', ok: false, why: '«Работает» — <i>radi</i>.' }
      ],
      rule: 'Potreban (м.р.), potrebna (ж.р.), potrebno (ср.р.) = требуется.'
    },
    {
      type: 'choice', q: 'Что значит <b>Plata po dogovoru</b>?',
      options: [
        { t: 'Зарплата договорная', ok: true, why: 'Верно. «Po dogovoru» — «по договорённости».' },
        { t: 'Зарплата выплачивается по договору, который уже подписан', ok: false, why: 'Здесь про размер, который обсуждается, а не про подписанный договор.' },
        { t: 'Зарплата выплачивается раз в месяц', ok: false, why: '«Раз в месяц» — <i>jednom mesečno</i>.' },
        { t: 'Зарплата почасовая', ok: false, why: '«Почасовая» — <i>po satu</i>.' }
      ],
      rule: 'po dogovoru = по договорённости.'
    },
    {
      type: 'choice', q: 'Что значит <b>Puno radno vreme</b>?',
      options: [
        { t: 'Полный рабочий день', ok: true, why: 'Верно. «Puno» — полное.' },
        { t: 'Много рабочего времени (переработки)', ok: false, why: 'Речь о типе занятости, а не о количестве сверхурочных.' },
        { t: 'Неполный рабочий день', ok: false, why: 'Это <i>skraćeno radno vreme</i>.' },
        { t: 'Ночные смены', ok: false, why: 'Ночная смена — <i>noćna smena</i>.' }
      ],
      rule: 'puno radno vreme — полный день; skraćeno — неполный.'
    },
    {
      type: 'choice', q: 'Что значит <b>Zovem zbog oglasa</b>?',
      options: [
        { t: 'Я звоню по объявлению', ok: true, why: 'Верно. «Zbog» — «из-за, по поводу».' },
        { t: 'Я звоню по поводу зарплаты', ok: false, why: 'Зарплата — <i>plata</i>.' },
        { t: 'Я хочу подать объявление', ok: false, why: 'Здесь про звонок по уже опубликованному объявлению.' },
        { t: 'Меня зовут Оглас', ok: false, why: '«Zovem se» — «меня зовут». Здесь нет «se».' }
      ],
      rule: 'zbog + родительный (oglas → oglasa).'
    },
    {
      type: 'choice', q: 'Что значит вопрос <b>Da li je mesto još slobodno?</b>',
      options: [
        { t: 'Место ещё свободно?', ok: true, why: 'Верно. «Slobodno» — свободное, «još» — всё ещё.' },
        { t: 'Вы свободны сегодня?', ok: false, why: 'Здесь речь про «mesto» (место, вакансию).' },
        { t: 'Сколько стоит место?', ok: false, why: 'Цена — <i>koliko košta</i>.' },
        { t: 'Где свободное место?', ok: false, why: '«Где» — <i>gde</i>.' }
      ],
      rule: 'slobodno mesto = вакансия.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Imam pet godina ___.</b> (У меня пять лет опыта.)',
      options: [
        { t: 'iskustva', ok: true, why: 'Верно. После «godina» слово в форме как после «nemam»: iskustvo → iskustva.' },
        { t: 'iskustvo', ok: false, why: 'Начальная форма не подходит после «pet godina».' },
        { t: 'iskustvu', ok: false, why: '<b>iskustvu</b> — «в опыте» (место).' },
        { t: 'iskustvom', ok: false, why: '<b>iskustvom</b> — «с опытом» (<i>sa iskustvom</i>).' }
      ],
      rule: 'число + godina + родительный (iskustva).'
    },
    {
      type: 'choice', q: 'Как сказать «<b>Я работал поваром</b>» (говорит мужчина)?',
      options: [
        { t: 'Radio sam kao kuvar.', ok: true, why: 'Верно. «Radio sam» — прошедшее (м.р.), «kao» — «в качестве, как».' },
        { t: 'Radim kao kuvar.', ok: false, why: 'Это «Я работаю поваром» (сейчас).' },
        { t: 'Radila sam kao kuvar.', ok: false, why: '«Radila sam» — женская форма, а говорит мужчина.' },
        { t: 'Radiću kao kuvar.', ok: false, why: 'Это «Я буду работать поваром» (будущее).' }
      ],
      rule: 'Муж.: radio sam; жен.: radila sam.'
    },
    {
      type: 'choice', q: 'Вас спросили <b>Kada možete da počnete?</b> Как ответить, что готовы начать сразу?',
      options: [
        { t: 'Mogu da počnem odmah.', ok: true, why: 'Верно. «Mogu da počnem» + «odmah» — «Могу начать сразу».' },
        { t: 'Ne mogu da počnem.', ok: false, why: 'Это «Не могу начать».' },
        { t: 'Počeo sam juče.', ok: false, why: 'Это «Я начал вчера» (прошедшее).' },
        { t: 'Počinjem juče.', ok: false, why: '«Juče» (вчера) со словом «počinjem» (начинаю) не сочетается.' }
      ],
      rule: 'Mogu da počnem odmah / u ponedeljak.'
    },
    {
      type: 'tf', q: 'Фраза <b>Iskustvo poželjno</b> в объявлении значит, что опыт желателен, но не обязателен.',
      answer: true,
      why: 'Да. «Poželjno» — «желательно». Если опыт обязателен, пишут «obavezno iskustvo».',
      rule: 'poželjno = желательно.'
    },
    {
      type: 'order', q: 'Составьте фразу: <b>«Я звоню по объявлению»</b>',
      words: ['Zovem', 'zbog', 'oglasa'], extra: ['oglas', 'za'],
      why: '«Zbog» требует формы «oglasa» (-a, как после «nemam»). «Oglas» — начальная форма, «za» — другой предлог («для»).',
      rule: 'zbog + родительный.'
    }
  ]
};
