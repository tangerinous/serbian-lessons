window.LESSONS[11] = {
  title: 'Стройка',
  goals: [
    'Называть основные инструменты, материалы и профессии на стройке',
    'Понимать знаки и приказы: <b>Obavezno…, Zabranjeno…, Ne ulazite</b>',
    'Просить инструмент и помощь: <b>Treba mi…, Pomozite mi</b>',
    'Спрашивать, что делать: <b>Šta da radim?</b>'
  ],
  dialog: {
    title: 'Первый день на стройке',
    lines: [
      { who: 'Dragan', sr: 'Dobar dan! Ja sam Dragan, poslovođa.', ru: 'Добрый день! Я Драган, прораб.' },
      { who: 'Ivan', sr: 'Dobar dan! Ja sam Ivan. Radim ovde od danas.', ru: 'Добрый день! Я Иван. Я здесь работаю с сегодняшнего дня.' },
      { who: 'Dragan', sr: 'Dobro došli. Obavezno nosite kacigu i rukavice.', ru: 'Добро пожаловать. Обязательно носите каску и перчатки.' },
      { who: 'Ivan', sr: 'Imam rukavice, ali nemam kacigu.', ru: 'Перчатки у меня есть, а каски нет.' },
      { who: 'Dragan', sr: 'Evo, uzmite kacigu. Ne ulazite na skelu bez pojasa.', ru: 'Вот, возьмите каску. Не входите на леса без страховочного пояса.' },
      { who: 'Ivan', sr: 'Razumem. Gde je alat?', ru: 'Понял. Где инструмент?' },
      { who: 'Dragan', sr: 'Alat je u magacinu. Pazite, tamo je mokro.', ru: 'Инструмент на складе. Осторожно, там мокро.' }
    ]
  },
  grammar: [
    {
      title: 'Знаки и надписи',
      html: '<table><tr><th>Знак</th><th>Значение</th></tr>' +
        '<tr><td><b>Obavezno</b> + приказ</td><td>Обязательно: <i>Obavezno nosite kacigu.</i></td></tr>' +
        '<tr><td><b>Zabranjen ulaz</b></td><td>Вход запрещён</td></tr>' +
        '<tr><td><b>Zabranjeno pušenje</b></td><td>Курить запрещено</td></tr>' +
        '<tr><td><b>Zabranjeno parkiranje</b></td><td>Парковка запрещена</td></tr>' +
        '<tr><td><b>Opasnost! / Oprez!</b></td><td>Опасность! / Осторожно!</td></tr></table>' +
        '<p>Слово «zabranjen» подстраивается по роду: <i>zabranjen ulaz</i> (м.р.), <i>zabranjeno pušenje</i> (ср.р.).</p>'
    },
    {
      title: 'Запрет: Ne + приказ',
      html: '<p>Чтобы запретить, поставьте <b>ne</b> перед приказом на «вы» (урок 10):</p>' +
        '<table><tr><th>Приказ</th><th>Запрет</th></tr>' +
        '<tr><td>Ulazite</td><td><b>Ne ulazite</b> (не входите)</td></tr>' +
        '<tr><td>Pušite</td><td><b>Ne pušite</b> (не курите)</td></tr>' +
        '<tr><td>Dirajte</td><td><b>Ne dirajte</b> (не трогайте)</td></tr>' +
        '<tr><td>Idite</td><td><b>Ne idite</b> (не ходите)</td></tr></table>' +
        '<p>Короткое предупреждение: <b>Pazite!</b> (Осторожно!), <b>Stanite!</b> (Стой(те)!), <b>Pomoć!</b> (Помогите!)</p>'
    },
    {
      title: 'Без чего: bez + родительный',
      html: '<p><i>Ne ulazite na skelu <b>bez pojasa</b>.</i> <i>Ne radite <b>bez kacige</b>.</i> <i>Ne radite <b>bez zaštite</b>.</i></p>' +
        '<p>Правило то же, что в уроке 10: м.р. / ср.р. + <b>-a</b>, ж.р. <b>-a → -e</b> (kaciga → kacige).</p>'
    },
    {
      title: 'Тяжёлый, лёгкий, размеры',
      html: '<table><tr><th>м.р.</th><th>ж.р.</th><th>ср.р.</th><th></th></tr>' +
        '<tr><td>težak</td><td>teška</td><td>teško</td><td>тяжёлый</td></tr>' +
        '<tr><td>lak</td><td>laka</td><td>lako</td><td>лёгкий</td></tr>' +
        '<tr><td>mokar</td><td>mokra</td><td>mokro</td><td>мокрый</td></tr>' +
        '<tr><td>suv</td><td>suva</td><td>suvo</td><td>сухой</td></tr></table>' +
        '<p><i>Cement je težak. Cigla je teška. Ovo je teško.</i></p>' +
        '<p>Меры: <b>metar</b>, <b>centimetar</b>, <b>kilogram</b>, <b>litar</b>. После 2–4: <i>dva metra</i>; после 5 и больше: <i>pet metara</i>, <i>deset kilograma</i> (как <i>dan → dana, dinar → dinara</i>).</p>'
    }
  ],
  phrases: [
    { sr: 'Obavezno nosite kacigu', ru: 'Обязательно носите каску', pron: 'обавезно носите кацигу' },
    { sr: 'Ne ulazite bez kacige', ru: 'Не входите без каски', pron: 'не улазите без каците' },
    { sr: 'Pazite!', ru: 'Осторожно!', pron: 'пазите' },
    { sr: 'Oprez!', ru: 'Осторожно! (на знаке)', pron: 'опрез' },
    { sr: 'Stanite!', ru: 'Стойте!', pron: 'станите' },
    { sr: 'Zabranjen ulaz', ru: 'Вход запрещён', pron: 'забраньен улаз' },
    { sr: 'Zabranjeno pušenje', ru: 'Курить запрещено', pron: 'забраньено пушенье' },
    { sr: 'Gde je alat?', ru: 'Где инструмент?', pron: 'где е алат' },
    { sr: 'Treba mi čekić', ru: 'Мне нужен молоток', pron: 'треба ми чекич' },
    { sr: 'Mogu li da uzmem lopatu?', ru: 'Могу я взять лопату?', pron: 'могу ли да узмем лопату' },
    { sr: 'Pomozite mi, molim vas', ru: 'Помогите мне, пожалуйста', pron: 'помозите ми молим вас' },
    { sr: 'Pokažite mi, molim vas', ru: 'Покажите мне, пожалуйста', pron: 'покажите ми молим вас' },
    { sr: 'Šta da radim?', ru: 'Что мне делать?', pron: 'шта да радим' },
    { sr: 'Ovo je teško', ru: 'Это тяжело', pron: 'ово е тешко' },
    { sr: 'Gotovo je', ru: 'Готово', pron: 'готово е' }
  ],
  vocab: [
    { sr: 'čekić', ru: 'молоток', ex: 'Treba mi čekić.', exRu: 'Мне нужен молоток.' },
    { sr: 'bušilica', ru: 'дрель', ex: 'Gde je bušilica?', exRu: 'Где дрель?' },
    { sr: 'testera', ru: 'пила', ex: 'Testera je tamo.', exRu: 'Пила там.' },
    { sr: 'kliješta', ru: 'плоскогубцы (мн.ч.)', ex: 'Trebaju mi kliješta.', exRu: 'Мне нужны плоскогубцы.' },
    { sr: 'šrafciger', ru: 'отвёртка', ex: 'Dajte mi šrafciger.', exRu: 'Дайте мне отвёртку.' },
    { sr: 'lopata', ru: 'лопата', ex: 'Ovo je moja lopata.', exRu: 'Это моя лопата.' },
    { sr: 'kolica', ru: 'тачка, тележка (мн.ч.)', ex: 'Gde su kolica?', exRu: 'Где тележка?' },
    { sr: 'merdevine', ru: 'стремянка, лестница (мн.ч.)', ex: 'Merdevine su tamo.', exRu: 'Стремянка там.' },
    { sr: 'skela', ru: 'строительные леса', ex: 'Radim na skeli.', exRu: 'Я работаю на лесах.' },
    { sr: 'čizme', ru: 'сапоги, ботинки (мн.ч.)', ex: 'Imam radne čizme.', exRu: 'У меня есть рабочие ботинки.' },
    { sr: 'zaštitne naočare', ru: 'защитные очки (мн.ч.)', ex: 'Trebaju mi zaštitne naočare.', exRu: 'Мне нужны защитные очки.' },
    { sr: 'pojas', ru: 'пояс (страховочный)', ex: 'Nosite pojas.', exRu: 'Носите пояс.' },
    { sr: 'radno odelo', ru: 'рабочая одежда', ex: 'Imam radno odelo.', exRu: 'У меня есть рабочая одежда.' },
    { sr: 'cement', ru: 'цемент', ex: 'Cement je težak.', exRu: 'Цемент тяжёлый.' },
    { sr: 'beton', ru: 'бетон', ex: 'Beton je gotov.', exRu: 'Бетон готов.' },
    { sr: 'malter', ru: 'строительный раствор', ex: 'Treba nam malter.', exRu: 'Нам нужен раствор.' },
    { sr: 'cigla', ru: 'кирпич', ex: 'Cigla je teška.', exRu: 'Кирпич тяжёлый.' },
    { sr: 'pesak', ru: 'песок', ex: 'Pesak je mokar.', exRu: 'Песок мокрый.' },
    { sr: 'daska', ru: 'доска', ex: 'Treba mi daska.', exRu: 'Мне нужна доска.' },
    { sr: 'boja', ru: 'краска; цвет', ex: 'Treba mi bela boja.', exRu: 'Мне нужна белая краска.' },
    { sr: 'zid', ru: 'стена', ex: 'Zid je nov.', exRu: 'Стена новая.' },
    { sr: 'krov', ru: 'крыша', ex: 'Radim na krovu.', exRu: 'Я работаю на крыше.' },
    { sr: 'bager', ru: 'экскаватор', ex: 'Bager radi.', exRu: 'Экскаватор работает.' },
    { sr: 'mešalica', ru: 'бетономешалка', ex: 'Mešalica ne radi.', exRu: 'Бетономешалка не работает.' },
    { sr: 'zidar', ru: 'каменщик', ex: 'Ja sam zidar.', exRu: 'Я каменщик.' },
    { sr: 'moler', ru: 'маляр', ex: 'On je moler.', exRu: 'Он маляр.' },
    { sr: 'električar', ru: 'электрик', ex: 'Treba nam električar.', exRu: 'Нам нужен электрик.' },
    { sr: 'vodoinstalater', ru: 'сантехник', ex: 'Vodoinstalater je tamo.', exRu: 'Сантехник там.' },
    { sr: 'tesar', ru: 'плотник (на стройке)', ex: 'Tesar radi na krovu.', exRu: 'Плотник работает на крыше.' },
    { sr: 'varilac', ru: 'сварщик', ex: 'Ja sam varilac.', exRu: 'Я сварщик.' },
    { sr: 'majstor', ru: 'мастер, специалист', ex: 'Majstor je ovde.', exRu: 'Мастер здесь.' },
    { sr: 'poslovođa', ru: 'прораб, старший смены', ex: 'Poslovođa je tamo.', exRu: 'Прораб там.' }
  ],
  quiz: [
    {
      type: 'choice', q: 'Что означает знак <b>Zabranjen ulaz</b>?',
      options: [
        { t: 'Вход запрещён', ok: true, why: 'Верно. «Zabranjen» — запрещён, «ulaz» — вход.' },
        { t: 'Вход свободный', ok: false, why: 'Свободный — «slobodan ulaz». «Zabranjen» — противоположное.' },
        { t: 'Выход запрещён', ok: false, why: 'Выход — <i>izlaz</i>, а не «ulaz».' },
        { t: 'Вход только по пропускам', ok: false, why: 'Знак говорит просто о запрете.' }
      ],
      rule: 'Zabranjen / zabranjeno = запрещён / запрещено.'
    },
    {
      type: 'choice', q: 'Прораб говорит: <b>Obavezno nosite kacigu.</b> Что это значит?',
      options: [
        { t: 'Каску носить обязательно', ok: true, why: 'Верно. «Obavezno» = «обязательно».' },
        { t: 'Каску носить нельзя', ok: false, why: 'Запрет выражается словом «zabranjeno» или «ne».' },
        { t: 'Каска не нужна', ok: false, why: 'Тут как раз требуют надеть каску.' },
        { t: 'Принесите каску', ok: false, why: '«Принесите» — <i>donesite</i>. «Nosite» значит «носите».' }
      ],
      rule: 'Obavezno + приказ = обязательно.'
    },
    {
      type: 'choice', q: 'Что значит <b>Ne ulazite!</b>?',
      options: [
        { t: 'Не входите!', ok: true, why: 'Верно. «Ne» + приказ на «вы» = запрет.' },
        { t: 'Входите!', ok: false, why: 'Входите — «Ulazite». Здесь есть «ne».' },
        { t: 'Я не вхожу', ok: false, why: '«Я не вхожу» — «Ne ulazim».' },
        { t: 'Вы не вошли', ok: false, why: 'Это прошедшее время («niste ušli»).' }
      ],
      rule: 'Ne + приказ на «вы» = запрет.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Ne radite bez ___.</b> (Не работайте без каски.)',
      options: [
        { t: 'kacige', ok: true, why: 'Верно. После «bez» женский род: -a → -e.' },
        { t: 'kacigu', ok: false, why: '<b>kacigu</b> — «куда?» или после глагола (<i>nosite kacigu</i>).' },
        { t: 'kaciga', ok: false, why: 'Начальная форма не подходит после «bez».' },
        { t: 'kacigi', ok: false, why: '<b>kacigi</b> — «в / на каске», не после «bez».' }
      ],
      rule: 'bez + родительный: ж.р. -a → -e; м.р./ср.р. +a.'
    },
    {
      type: 'choice', q: 'Выберите слово: <b>Dva ___.</b> (Два метра.)',
      options: [
        { t: 'metra', ok: true, why: 'Верно. После 2, 3, 4 — «metra».' },
        { t: 'metara', ok: false, why: '<b>metara</b> — после 5 и больше (<i>pet metara</i>).' },
        { t: 'metar', ok: false, why: 'Одна из форм без числа. После «dva» нужна изменённая.' },
        { t: 'metri', ok: false, why: 'Окончание -i — другая форма (множ. число без числительного).' }
      ],
      rule: '2–4: -a (dva metra); 5+: -ara (pet metara).'
    },
    {
      type: 'choice', q: 'Что значит <b>Zabranjeno pušenje</b>?',
      options: [
        { t: 'Курить запрещено', ok: true, why: 'Верно. «Pušenje» — курение.' },
        { t: 'Курить разрешено', ok: false, why: 'Разрешено — <i>dozvoljeno</i>.' },
        { t: 'Здесь продаются сигареты', ok: false, why: 'Продажа — <i>prodaja</i>.' },
        { t: 'Курить обязательно', ok: false, why: 'Обязательно — <i>obavezno</i>.' }
      ],
      rule: 'Zabranjeno = запрещено.'
    },
    {
      type: 'tf', q: 'Слово <b>Obavezno</b> на знаке означает «запрещено».',
      answer: false,
      why: 'Нет. «Obavezno» — «обязательно». «Запрещено» — <i>zabranjeno</i>. Эти два слова легко перепутать, поэтому их стоит выучить сразу.',
      rule: 'Obavezno = обязательно; Zabranjeno = запрещено.'
    },
    {
      type: 'choice', q: 'Что значит <b>Šta da radim?</b>',
      options: [
        { t: 'Что мне делать?', ok: true, why: 'Верно. «Šta da radim?» — стандартный вопрос новичка.' },
        { t: 'Что вы делаете?', ok: false, why: 'Это «Šta radite?».' },
        { t: 'Я не знаю, что делать', ok: false, why: 'Здесь вопрос, а не утверждение.' },
        { t: 'Что он делал?', ok: false, why: 'Прошедшее время с «on»: «Šta je radio?».' }
      ],
      rule: 'Šta da radim? = Что мне делать?'
    },
    {
      type: 'choice', q: 'Что значит <b>Pazite!</b>?',
      options: [
        { t: 'Осторожно!', ok: true, why: 'Верно. «Pazite» — приказ на «вы» от глагола «paziti» (быть осторожным).' },
        { t: 'Помогите!', ok: false, why: '«Помогите» — <i>Pomoć!</i> или <i>Pomozite!</i>.' },
        { t: 'Стойте!', ok: false, why: '«Стойте» — <i>Stanite!</i>.' },
        { t: 'Работайте!', ok: false, why: '«Работайте» — <i>Radite!</i>.' }
      ],
      rule: 'Pazite! = Осторожно!'
    },
    {
      type: 'order', q: 'Составьте приказ: <b>«Обязательно носите каску»</b>',
      words: ['Obavezno', 'nosite', 'kacigu'], extra: ['kaciga', 'nosim'],
      why: '«Obavezno» + «nosite» (приказ на «вы») + «kacigu» (после глагола: -a → -u). «Nosim» — «я ношу», «kaciga» — начальная форма.',
      rule: 'Obavezno + приказ на «вы».'
    }
  ]
};
