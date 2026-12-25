window.LESSONS[10] = {
  title: 'Ресторан и кафе',
  goals: [
    'Принять и вежливо сделать заказ: <b>Dajte mi…, Mogu li da dobijem…?</b>',
    'Понимать приказы гостей и начальника: <b>Donesite, Sačekajte, Izvolite</b>',
    'Говорить «с» и «без»: <b>kafa sa mlekom, bez šećera</b>',
    'Принести счёт и принять оплату'
  ],
  dialog: {
    title: 'Заказ в ресторане',
    lines: [
      { who: 'Ana', sr: 'Dobar dan! Izvolite, sto je tamo.', ru: 'Добрый день! Пожалуйста, столик там.' },
      { who: 'Gost', sr: 'Hvala. Donesite mi jelovnik, molim vas.', ru: 'Спасибо. Принесите мне меню, пожалуйста.' },
      { who: 'Ana', sr: 'Izvolite jelovnik. Šta želite?', ru: 'Вот меню. Что желаете?' },
      { who: 'Gost', sr: 'Jednu kafu sa mlekom i vodu, molim.', ru: 'Один кофе с молоком и воду, пожалуйста.' },
      { who: 'Ana', sr: 'Odmah. Želite li nešto za jelo?', ru: 'Сейчас. Хотите что-нибудь поесть?' },
      { who: 'Gost', sr: 'Da, jednu pljeskavicu, bez luka.', ru: 'Да, одну пляскавицу, без лука.' },
      { who: 'Ana', sr: 'Dobro. Još nešto?', ru: 'Хорошо. Ещё что-нибудь?' },
      { who: 'Gost', sr: 'To je sve. Račun, molim.', ru: 'Это всё. Счёт, пожалуйста.' }
    ]
  },
  grammar: [
    {
      title: 'Как вежливо заказать',
      html: '<table><tr><th>Фраза</th><th>Оттенок</th></tr>' +
        '<tr><td><b>Mogu li da dobijem</b> jelovnik?</td><td>самое вежливое</td></tr>' +
        '<tr><td><b>Želim</b> kafu, molim.</td><td>вежливо, универсально</td></tr>' +
        '<tr><td><b>Dajte mi</b> kafu, molim.</td><td>нормально, если добавить <i>molim</i></td></tr>' +
        '<tr><td><b>Za mene</b> kafu, molim.</td><td>«мне, пожалуйста…» (в компании)</td></tr>' +
        '<tr><td>Kafu!</td><td>грубо, так не заказывают</td></tr></table>' +
        '<p>Предмет заказа ставится в форму «куда?» (как после глагола): <i>jednu kafu, jednu pljeskavicu, jedno pivo, jedan sok</i>.</p>' +
        '<p>Официант говорит: <b>Izvolite</b> (пожалуйста, слушаю вас), <b>Šta želite?</b>, <b>Još nešto?</b>, <b>Odmah</b> (сейчас), <b>Prijatno!</b> (приятного аппетита).</p>'
    },
    {
      title: 'Приказы: Donesite, Sačekajte, Izvolite',
      html: '<p>Гости и начальник говорят вам «<b>вы</b>-приказы» на <b>-ite / -ajte</b>:</p>' +
        '<table><tr><th>Вы</th><th>Значение</th><th>Ты</th></tr>' +
        '<tr><td><b>Donesite</b></td><td>принесите</td><td>donesi</td></tr>' +
        '<tr><td><b>Dajte</b></td><td>дайте</td><td>daj</td></tr>' +
        '<tr><td><b>Sačekajte</b></td><td>подождите</td><td>sačekaj</td></tr>' +
        '<tr><td><b>Uzmite</b></td><td>возьмите</td><td>uzmi</td></tr>' +
        '<tr><td><b>Platite</b></td><td>заплатите</td><td>plati</td></tr>' +
        '<tr><td><b>Pogledajte</b></td><td>посмотрите</td><td>pogledaj</td></tr>' +
        '<tr><td><b>Ponovite</b></td><td>повторите</td><td>ponovi</td></tr>' +
        '<tr><td><b>Pokažite</b></td><td>покажите</td><td>pokaži</td></tr></table>' +
        '<div class="tip">Форма «ты» = форма «вы» без <b>-te</b> (<i>donesite → donesi</i>). Клиентам и начальнику говорите «вы» и добавляйте <b>molim vas</b>.</div>'
    },
    {
      title: 'С и без: sa (+ -om) и bez (+ родительный)',
      html: '<table><tr><th></th><th>Правило</th><th>Пример</th></tr>' +
        '<tr><td><b>sa</b> (с)</td><td>слово + <b>-om</b> (м.р. +om, ср.р. -o → -om, ж.р. -a → -om)</td><td>kafa sa <b>mlekom</b>, čaj sa <b>šećerom</b>, sa <b>limunom</b></td></tr>' +
        '<tr><td><b>bez</b> (без)</td><td>как после <i>nemam</i>: м.р./ср.р. +a, ж.р. -a → -e</td><td>bez <b>šećera</b>, bez <b>luka</b>, bez <b>mesa</b>, bez <b>salate</b></td></tr></table>' +
        '<p>Форма на <b>-om</b> служит и для «чем»: <i>Platite karticom</i> (картой), <i>Idem autobusom</i> (на автобусе).</p>'
    },
    {
      title: 'Счёт и оплата',
      html: '<p><b>Račun, molim.</b> (Счёт, пожалуйста.) — <b>Odmah. Izvolite račun.</b></p>' +
        '<p><b>Odvojeno ili zajedno?</b> — раздельно или вместе? <b>Zadržite kusur</b> — оставьте сдачу себе (это чаевые, <i>napojnica</i>). <b>Živeli!</b> — За здоровье!</p>'
    }
  ],
  phrases: [
    { sr: 'Izvolite, šta želite?', ru: 'Пожалуйста, что желаете?', pron: 'изволите шта желите' },
    { sr: 'Jednu kafu sa mlekom, molim', ru: 'Один кофе с молоком, пожалуйста', pron: 'йедну кафу са млеком молим' },
    { sr: 'Bez šećera, molim', ru: 'Без сахара, пожалуйста', pron: 'без шечера молим' },
    { sr: 'Mogu li da dobijem jelovnik?', ru: 'Можно мне меню?', pron: 'могу ли да добийем еловник' },
    { sr: 'Donesite mi račun, molim vas', ru: 'Принесите мне счёт, пожалуйста', pron: 'донесите ми рачун молим вас' },
    { sr: 'Račun, molim', ru: 'Счёт, пожалуйста', pron: 'рачун молим' },
    { sr: 'Odvojeno ili zajedno?', ru: 'Раздельно или вместе?', pron: 'одвойено или зайедно' },
    { sr: 'Još nešto?', ru: 'Ещё что-нибудь?', pron: 'йош нешто' },
    { sr: 'To je sve, hvala', ru: 'Это всё, спасибо', pron: 'то е све хвала' },
    { sr: 'Odmah dolazim', ru: 'Сейчас приду', pron: 'одмах долазим' },
    { sr: 'Sačekajte, molim vas', ru: 'Подождите, пожалуйста', pron: 'сачекайте молим вас' },
    { sr: 'Da li ste alergični na nešto?', ru: 'У вас есть на что-то аллергия?', pron: 'да ли сте алергични на нешто' },
    { sr: 'Prijatno!', ru: 'Приятного аппетита!', pron: 'прийатно' },
    { sr: 'Zadržite kusur', ru: 'Оставьте сдачу себе', pron: 'задржите кусур' }
  ],
  vocab: [
    { sr: 'jelovnik', ru: 'меню', ex: 'Donesite mi jelovnik.', exRu: 'Принесите мне меню.' },
    { sr: 'račun', ru: 'счёт, чек', ex: 'Račun, molim.', exRu: 'Счёт, пожалуйста.' },
    { sr: 'porudžbina', ru: 'заказ', ex: 'Porudžbina je gotova.', exRu: 'Заказ готов.' },
    { sr: 'šank', ru: 'барная стойка', ex: 'Pivo je na šanku.', exRu: 'Пиво на стойке.' },
    { sr: 'doručak', ru: 'завтрак', ex: 'Doručak je u osam.', exRu: 'Завтрак в восемь.' },
    { sr: 'ručak', ru: 'обед', ex: 'Ručak je u podne.', exRu: 'Обед в полдень.' },
    { sr: 'večera', ru: 'ужин', ex: 'Večera je u šest.', exRu: 'Ужин в шесть.' },
    { sr: 'supa', ru: 'суп (бульон)', ex: 'Supa je topla.', exRu: 'Суп горячий.' },
    { sr: 'čorba', ru: 'густой суп', ex: 'Čorba je ukusna.', exRu: 'Густой суп вкусный.' },
    { sr: 'salata', ru: 'салат', ex: 'Jedna salata, molim.', exRu: 'Один салат, пожалуйста.' },
    { sr: 'pljeskavica', ru: 'пляскавица (котлета-гриль)', ex: 'Jedna pljeskavica, molim.', exRu: 'Одну пляскавицу, пожалуйста.' },
    { sr: 'piletina', ru: 'курица', ex: 'Piletina sa pirinčem.', exRu: 'Курица с рисом.' },
    { sr: 'svinjetina', ru: 'свинина', ex: 'Svinjetina je ovde.', exRu: 'Свинина здесь.' },
    { sr: 'govedina', ru: 'говядина', ex: 'Govedina je skupa.', exRu: 'Говядина дорогая.' },
    { sr: 'riba', ru: 'рыба', ex: 'Riba je sveža.', exRu: 'Рыба свежая.' },
    { sr: 'krompir', ru: 'картофель', ex: 'Krompir i meso.', exRu: 'Картофель и мясо.' },
    { sr: 'pirinač', ru: 'рис', ex: 'Pirinač je gotov.', exRu: 'Рис готов.' },
    { sr: 'sok', ru: 'сок', ex: 'Jedan sok, molim.', exRu: 'Один сок, пожалуйста.' },
    { sr: 'gazirana voda', ru: 'газированная вода', ex: 'Gazirana voda, molim.', exRu: 'Газированную воду, пожалуйста.' },
    { sr: 'negazirana voda', ru: 'вода без газа', ex: 'Negazirana voda, molim.', exRu: 'Воду без газа, пожалуйста.' },
    { sr: 'led', ru: 'лёд', ex: 'Bez leda, molim.', exRu: 'Без льда, пожалуйста.' },
    { sr: 'limun', ru: 'лимон', ex: 'Čaj sa limunom.', exRu: 'Чай с лимоном.' },
    { sr: 'predjelo', ru: 'закуска', ex: 'Predjelo je sir.', exRu: 'Закуска — сыр.' },
    { sr: 'glavno jelo', ru: 'основное блюдо', ex: 'Glavno jelo je meso.', exRu: 'Основное блюдо — мясо.' },
    { sr: 'poslastica', ru: 'десерт', ex: 'Poslastica je slatka.', exRu: 'Десерт сладкий.' },
    { sr: 'porcija', ru: 'порция', ex: 'Jedna porcija ćevapa.', exRu: 'Одна порция чевапов.' },
    { sr: 'napojnica', ru: 'чаевые', ex: 'Ovo je napojnica.', exRu: 'Это чаевые.' },
    { sr: 'alergičan / alergična', ru: 'аллергик, с аллергией', ex: 'Ja sam alergičan na orahe.', exRu: 'У меня аллергия на орехи.' },
    { sr: 'ljuto', ru: 'острое', ex: 'Jelo je ljuto.', exRu: 'Блюдо острое.' },
    { sr: 'ukusno', ru: 'вкусно', ex: 'Ukusno je.', exRu: 'Вкусно.' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Что значит <b>Donesite mi račun</b>?',
      options: [
        { t: 'Принесите мне счёт', ok: true, why: 'Верно. «Donesite» — «принесите» (приказ на «вы»), «mi» — «мне».' },
        { t: 'Я принесу вам счёт', ok: false, why: 'Тут просьба гостя, а не обещание официанта.' },
        { t: 'Дайте мне сдачу', ok: false, why: 'Сдача — <i>kusur</i>. «Račun» — счёт.' },
        { t: 'Подождите, пожалуйста', ok: false, why: '«Подождите» — <i>sačekajte</i>.' }
      ],
      rule: 'Приказ на «вы»: -ite / -ajte.'
    },
    {
      type: 'choice', q: 'Какая фраза самая вежливая для просьбы о меню?',
      options: [
        { t: 'Mogu li da dobijem jelovnik?', ok: true, why: 'Верно. «Mogu li da dobijem…?» — самый вежливый вариант.' },
        { t: 'Daj jelovnik!', ok: false, why: '«Daj» — приказ на «ты», без «molim». Для персонала это слишком грубо.' },
        { t: 'Jelovnik!', ok: false, why: 'Одно слово без глагола и без «molim» звучит как требование.' },
        { t: 'Hoću jelovnik.', ok: false, why: '«Hoću» звучит прямолинейно. Лучше «želim» или «mogu li».' }
      ],
      rule: 'Mogu li da dobijem… / Želim… / Dajte mi… + molim.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Kafa sa ___.</b> (Кофе с молоком.)',
      options: [
        { t: 'mlekom', ok: true, why: 'Верно. После «sa» слово получает -om: mleko → mlekom.' },
        { t: 'mleko', ok: false, why: 'Начальная форма не подходит после «sa».' },
        { t: 'mleka', ok: false, why: '<b>mleka</b> — форма после «bez» (<i>bez mleka</i>, «без молока»).' },
        { t: 'mleku', ok: false, why: '<b>mleku</b> — «в молоке» (<i>u mleku</i>).' }
      ],
      rule: 'sa + -om; bez + родительный (+a / -a → -e).'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Čaj sa ___.</b> (Чай с сахаром.)',
      options: [
        { t: 'šećerom', ok: true, why: 'Верно. šećer + om.' },
        { t: 'šećera', ok: false, why: '<b>šećera</b> — после «bez»: <i>bez šećera</i>.' },
        { t: 'šećer', ok: false, why: 'Начальная форма не подходит после «sa».' },
        { t: 'šećeru', ok: false, why: 'Такая форма относится к другому предлогу (<i>u šećeru</i>).' }
      ],
      rule: 'sa + -om; bez + родительный (+a / -a → -e).'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Bez ___, molim.</b> (Без сахара, пожалуйста.)',
      options: [
        { t: 'šećera', ok: true, why: 'Верно. После «bez» мужской род получает -a.' },
        { t: 'šećerom', ok: false, why: '<b>šećerom</b> — после «sa» (<i>sa šećerom</i>, «с сахаром»).' },
        { t: 'šećer', ok: false, why: 'После «bez» слово нужно изменить.' },
        { t: 'šećeru', ok: false, why: 'Такая форма после «bez» не используется.' }
      ],
      rule: 'bez + родительный: м.р./ср.р. +a, ж.р. -a → -e.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Jednu ___, molim.</b> (Одну пляскавицу, пожалуйста.)',
      options: [
        { t: 'pljeskavicu', ok: true, why: 'Верно. Заказываемый предмет женского рода: -a → -u.' },
        { t: 'pljeskavica', ok: false, why: 'Начальная форма. В заказе нужна форма «куда?»: <b>pljeskavicu</b>.' },
        { t: 'pljeskavice', ok: false, why: '<b>pljeskavice</b> — множественное число (несколько).' },
        { t: 'pljeskavici', ok: false, why: '<b>pljeskavici</b> — «в / на пляскавице» (место).' }
      ],
      rule: 'Заказ: ж.р. -a → -u (jednu kafu, jednu salatu).'
    },
    {
      type: 'choice', q: 'Официант просит гостя подождать. Что он скажет?',
      options: [
        { t: 'Sačekajte, molim vas.', ok: true, why: 'Верно. Вежливый приказ на «вы».' },
        { t: 'Sačekaj, molim.', ok: false, why: 'Это приказ на «ты». Гостю говорят «вы».' },
        { t: 'Čekam vas.', ok: false, why: 'Это «Я вас жду», а не просьба подождать.' },
        { t: 'Sačekao sam.', ok: false, why: 'Прошедшее время: «Я подождал».' }
      ],
      rule: 'Приказ на «вы»: -ite / -ajte.'
    },
    {
      type: 'tf', q: 'Слово <b>Prijatno!</b> говорят гостю, когда приносят еду, и оно означает «Приятного аппетита!».',
      answer: true,
      why: 'Да. «Prijatno» — стандартное пожелание за столом.',
      rule: 'Prijatno! = Приятного аппетита!'
    },
    {
      type: 'choice', q: 'Что значит вопрос официанта <b>Odvojeno ili zajedno?</b> при расчёте?',
      options: [
        { t: 'Платите раздельно или вместе?', ok: true, why: 'Верно. «Odvojeno» — раздельно, «zajedno» — вместе.' },
        { t: 'Вам один счёт или два стола?', ok: false, why: 'Про столы речи нет.' },
        { t: 'Вы будете платить наличными или картой?', ok: false, why: 'Это «Gotovinom ili karticom?»' },
        { t: 'Хотите добавить чаевые?', ok: false, why: 'Чаевые — <i>napojnica</i>.' }
      ],
      rule: 'odvojeno — раздельно; zajedno — вместе.'
    },
    {
      type: 'order', q: 'Составьте просьбу: <b>«Кофе с молоком, пожалуйста»</b>',
      words: ['Kafu', 'sa', 'mlekom', 'molim'], extra: ['mleko', 'kafa'],
      why: '«Kafu» (заказ, форма -u) + «sa» + «mlekom» (sa + -om) + «molim». «Kafa» и «mleko» — начальные формы, которые здесь не подходят.',
      rule: 'sa + -om; заказ: ж.р. -a → -u.'
    }
  ]
};
